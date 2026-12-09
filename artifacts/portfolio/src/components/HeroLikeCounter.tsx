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
    "loading" | "ready" | "saving" | "error"
  >("loading");
  const [message, setMessage] = useState("");
  const identity = useRef("");
  const pending = useRef(false);
  const mounted = useRef(false);
  const load = async (signal?: AbortSignal) => {
    setStatus("loading");
    try {
      const result = await readResponse(
        await fetch(`/api/likes?visitorId=${identity.current}`, { signal }),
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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId: identity.current, liked }),
        }),
      );
      if (mounted.current) {
        setState(result);
        setStatus("ready");
        setMessage(liked ? "Thanks for the love!" : "Like removed.");
      }
    } catch {
      if (mounted.current) {
        setState(previous);
        setStatus("ready");
        setMessage("Couldn’t save. Please try again.");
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
        showCount={status === "ready" || status === "saving"}
        disabled={status !== "ready"}
        size={22}
        corner={2}
        likedColor="#ff4d6d"
        idleColor="hsl(var(--muted-foreground))"
        pillColor="hsl(var(--card))"
        textColor="hsl(var(--foreground))"
        label="Like this portfolio"
        className="hero-pulse-heart"
      />
      <span className="sr-only" role="status">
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
          ↻
        </button>
      )}
    </div>
  );
}
