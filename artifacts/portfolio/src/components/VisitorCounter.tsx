import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    // Render's free service can take about a minute to wake up.
    const timeout = setTimeout(() => controller.abort(), 65_000);
    setStatus("loading");
    const read = async (hit: boolean) => {
      const response = await fetch(`/api/visitors${hit ? "/hit" : ""}`, {
        method: hit ? "POST" : "GET",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Counter unavailable");
      const data = await response.json();
      if (!Number.isSafeInteger(data.count) || data.count < 0)
        throw new Error("Invalid counter response");
      return data.count as number;
    };
    void (async () => {
      try {
        let value: number;
        try {
          value = await read(attempt === 0);
        } catch (error) {
          if (controller.signal.aborted || attempt > 0) throw error;
          value = await read(false);
        }
        if (active) {
          setCount(value);
          setStatus("ready");
        }
      } catch {
        if (active) setStatus("error");
      } finally {
        clearTimeout(timeout);
      }
    })();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);
  const value = count === null ? "—" : count.toLocaleString();
  const label =
    status === "ready"
      ? `${value} page views`
      : status === "loading"
        ? "Loading page views"
        : "Views unavailable";
  return (
    <div className="flow-view-symbol">
      {status === "error" ? (
        <button
          type="button"
          onClick={() => setAttempt(attempt + 1)}
          aria-label="Retry loading page views"
          title="Views unavailable. Retry"
        >
          <Eye aria-hidden="true" /> Retry views
        </button>
      ) : (
        <span role="status" title={label}>
          <Eye aria-hidden="true" />
          <span aria-hidden="true" className={status === "loading" ? "counter-skeleton" : undefined}>{value}</span>
          <span className="sr-only">{label}</span>
        </span>
      )}
    </div>
  );
}
