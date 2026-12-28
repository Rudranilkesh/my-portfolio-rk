import { useEffect, useRef, useState } from "react";
import PulseHeart from "./ui/PulseHeart";

type LikeState = { liked: boolean; count: number };
const storageKey = "portfolio-like-visitor";
function visitorIdentity() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (
      saved &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        saved,
      )
    )
      return saved;
    const id = crypto.randomUUID();
    localStorage.setItem(storageKey, id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}
async function readResponse(response: Response): Promise<LikeState> {
  if (response.status === 429) throw new Error("rate-limit");
  if (!response.ok) throw new Error("Like counter unavailable");
  const value = await response.json();
  if (
    !Number.isSafeInteger(value.count) ||
    value.count < 0 ||
    typeof value.liked !== "boolean"
  )
    throw new Error("Invalid like response");
  return value;
}

export default function HeroLikeCounter() {
  const [state, setState] = useState<LikeState>({ liked: false, count: 0 });
  const [status, setStatus] = useState<
    "loading" | "ready" | "saving" | "error" | "save-error"
  >("loading");
  const [message, setMessage] = useState("");
  const identity = useRef("");
  const pending = useRef(false);
  const mounted = useRef(false);
  const load = async (signal?: AbortSignal) => {
    setStatus("loading");
    try {
      const timeout = AbortSignal.timeout(65_000);
      const result = await readResponse(
        await fetch(`/api/likes?visitorId=${identity.current}`, {
          signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        }),
      );
      if (mounted.current && !signal?.aborted) {
        setState(result);
        setStatus("ready");
        setMessage("");
      }
    } catch {
      if (mounted.current && !signal?.aborted) {
        setStatus("error");
        setMessage("Couldn’t load likes.");
      }
    }
  };
  useEffect(() => {
    mounted.current = true;
    identity.current = visitorIdentity();
    const controller = new AbortController();
    void load(controller.signal);
    return () => {
      mounted.current = false;
      controller.abort();
    };
  }, []);
  const save = async (liked: boolean) => {
    if (pending.current) return;
    pending.current = true;
    const previous = state;
    setState({ liked, count: Math.max(0, state.count + (liked ? 1 : -1)) });
    setStatus("saving");
    try {
      const result = await readResponse(
        await fetch("/api/likes", {
          method: "POST",
          signal: AbortSignal.timeout(65_000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId: identity.current, liked }),
        }),
      );
      if (mounted.current) {
        setState(result);
        setStatus("ready");
        setMessage(liked ? "Thanks for the love!" : "Like removed.");
      }
    } catch (error) {
      if (mounted.current) {
        setState(previous);
        setStatus("save-error");
        setMessage(error instanceof Error && error.message === "rate-limit"
          ? "Too many attempts. Try again in a minute." : "Couldn’t save. Please try again.");
      }
    } finally {
      pending.current = false;
    }
  };
  return (
    <div className="flow-heart-symbol font-mono">
      <PulseHeart
        liked={state.liked}
        count={state.count}
        onChange={(liked) => void save(liked)}
        showCount={status !== "loading" && status !== "error"}
        disabled={status !== "ready" && status !== "save-error"}
        size={22}
        corner={2}
        likedColor="var(--rose)"
        idleColor="hsl(var(--muted-foreground))"
        pillColor="transparent"
        textColor="hsl(var(--foreground))"
        label="Like this portfolio"
        className="hero-pulse-heart"
      />
      {status === "loading" && <span className="counter-skeleton" aria-hidden="true" />}
      <span className={status === "save-error" ? "status-error" : "sr-only"} role="status">
        {status === "loading"
          ? "CONNECTING…"
          : status === "saving"
            ? "SAVING…"
            : message ||
              (state.liked ? "YOU LIKED THIS" : "LEAVE A LITTLE LOVE")}
      </span>
      {status === "error" && (
        <button
          type="button"
          onClick={() => void load()}
          aria-label="Retry loading likes"
          title="Likes unavailable. Retry"
        >
          Retry likes
        </button>
      )}
    </div>
  );
}
