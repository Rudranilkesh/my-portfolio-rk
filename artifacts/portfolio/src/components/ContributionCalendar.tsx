import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { SiGithub } from "react-icons/si";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const snapshotUrl = "https://raw.githubusercontent.com/Rudranilkesh/Rudranilkesh/main/data/contributions.json";
const dayMs = 86_400_000;
const dayFormat = new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Day = { date: string; count: number; level: number };

async function fetchCalendar(signal: AbortSignal) {
  const response = await fetch(snapshotUrl, { signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]), cache: "no-cache" });
  if (!response.ok) throw new Error("Contribution calendar unavailable.");
  const snapshot: { total: number; days: Day[] } = await response.json();
  if (!Array.isArray(snapshot.days) || snapshot.days.length > 380 ||
      snapshot.days.some((day) => !day || typeof day.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
        !Number.isFinite(Date.parse(day.date)) || new Date(day.date).toISOString().slice(0, 10) !== day.date || !Number.isSafeInteger(day.count) || day.count < 0 ||
        !Number.isInteger(day.level) || day.level < 0 || day.level > 4) ||
      snapshot.days.reduce((sum, day) => sum + day.count, 0) !== snapshot.total) {
    throw new Error("Invalid contribution calendar.");
  }
  const days = [...snapshot.days].sort((a, b) => a.date.localeCompare(b.date));
  if (days.some((day, i) => i > 0 && Date.parse(day.date) - Date.parse(days[i - 1].date) !== dayMs)) {
    throw new Error("Incomplete contribution calendar.");
  }
  return { total: snapshot.total, days };
}

function Calendar({ days }: { days: Day[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const pendingFocus = useRef<number | null>(null);
  const [capacity, setCapacity] = useState(10);
  const [selected, setSelected] = useState(days.length - 1);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = Math.min(selected, days.length - 1);
  const offset = new Date(days[0].date).getUTCDay();
  const columns = Math.ceil((offset + days.length) / 7);
  // Count pages back from the latest week so today always has the full context.
  const weeks = Math.min(columns, capacity);
  const activeWeek = Math.floor((offset + active) / 7);
  const end = columns - Math.floor((columns - 1 - activeWeek) / weeks) * weeks;
  const start = Math.max(0, end - weeks);
  const firstDay = Math.max(0, start * 7 - offset);
  const visible = days.slice(firstDay, end * 7 - offset);
  const months = new Map<number, string>();
  visible.forEach(({ date }, i) => {
    const day = new Date(date);
    if (i === 0 || day.getUTCDate() === 1) {
      const col = Math.floor((i + firstDay + offset) / 7) - start;
      if (col === 1) months.delete(0);
      if (col < weeks - 1) months.set(col, monthFormat.format(day));
    }
  });
  const label = ({ date, count }: Day) =>
    `${dayFormat.format(new Date(date))} · ${count} ${count === 1 ? "contribution" : "contributions"}`;

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setCapacity(Math.max(4, Math.floor((width - 48) / (width < 760 ? 26 : 17))));
    });
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (pendingFocus.current !== null) {
      cells.current[pendingFocus.current]?.focus();
      pendingFocus.current = null;
    }
  }, [active]);

  function choose(index: number) {
    setHovered(null);
    setSelected(index);
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else if (event.key in steps) next = index + steps[event.key];
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(next, days.length - 1));
    if (next === index) return;
    pendingFocus.current = next;
    choose(next);
  }

  return (
    <div ref={viewport}>
      {weeks < columns && (
        <div className="calendar-pages">
          <button aria-label="Earlier weeks" disabled={!start} onClick={() => choose(firstDay - 1)}><ChevronLeft size={18}/></button>
          <span aria-live="polite">{visible[0].date} – {visible[visible.length - 1].date}</span>
          <button aria-label="Later weeks" disabled={end === columns}
            onClick={() => choose(Math.min(days.length - 1, (end + weeks) * 7 - offset - 1))}><ChevronRight size={18}/></button>
        </div>
      )}
      <div className="flow-calendar-scroll">
        <div className="flow-calendar-grid" role="group" aria-label="Daily contributions. Use arrow keys to move between days."
          style={{ gridTemplateColumns: `2.3rem repeat(${weeks}, minmax(0, 1fr))` }}
          onPointerLeave={() => setHovered(null)}>
          {[...months].map(([column, month]) => (
            <span key={column} className="flow-calendar-month" style={{ gridColumn: column + 2 }} aria-hidden="true">{month}</span>
          ))}
          {weekDays.map((name, row) => (
            <span key={name} className="flow-calendar-weekday" style={{ gridRow: row + 2 }} aria-hidden="true">
              {row % 2 ? name : ""}
            </span>
          ))}
          {visible.map((day, i) => {
            const index = firstDay + i;
            return (
              <button type="button" key={day.date} ref={(node) => { cells.current[index] = node; }}
                className="flow-calendar-cell" data-level={day.level} aria-label={label(day)}
                aria-pressed={index === active} tabIndex={index === active ? 0 : -1}
                style={{ gridColumn: Math.floor((index + offset) / 7) - start + 2, gridRow: (index + offset) % 7 + 2 }}
                onFocus={() => choose(index)} onClick={() => choose(index)}
                onPointerEnter={() => setHovered(index)} onKeyDown={(event) => move(event, index)}
              />
            );
          })}
        </div>
      </div>
      <div className="flow-calendar-footer">
        <p>{label(days[hovered ?? active] ?? days[active])}</p>
        <div className="flow-calendar-legend" aria-label="Contribution intensity from less to more">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => <i key={level} data-level={level} aria-hidden="true" />)}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

export default function ContributionCalendar({ enabled }: { enabled: boolean }) {
  const query = useQuery({
    queryKey: ["github-contribution-calendar"],
    enabled,
    queryFn: ({ signal }) => fetchCalendar(signal),
    staleTime: 15 * 60_000,
    refetchInterval: 15 * 60_000,
    retry: false,
  });

  return (
    <div className="flow-contribution-panel">
      <div className="calendar-heading">
        <h2>GitHub <em>contributions</em></h2>
        <a className="flow-calendar-source" href="https://github.com/Rudranilkesh#contribution-activity" target="_blank" rel="noopener noreferrer">
          <SiGithub aria-hidden="true" /> View on GitHub <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="calendar-body" aria-busy={query.isFetching}>
        {query.data && query.data.days.length > 0 ? (
          <>
            <p className="flow-calendar-total"><strong>{query.data.total.toLocaleString()}</strong> contributions in the last year</p>
            <Calendar days={query.data.days} />
          </>
        ) : (
          <div className="flow-data-state" role="status" data-error={query.isError}>
            {query.isPending ? (
              <>
                <span className="sr-only">Loading contribution calendar…</span>
                <div aria-hidden="true" className="calendar-skeleton" />
              </>
            ) : (
              <>
                <p>{query.isError ? "The contribution calendar is temporarily unavailable." : "No GitHub activity to show yet."}</p>
                <button type="button" disabled={query.isFetching} onClick={() => void query.refetch()}>
                  {query.isFetching ? "Refreshing…" : query.isError ? "Retry" : "Refresh"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
