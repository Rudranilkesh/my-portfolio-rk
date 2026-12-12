import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { SiGithub } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const snapshotUrl = "https://raw.githubusercontent.com/Rudranilkesh/Rudranilkesh/main/data/contributions.json";
const dayMs = 86_400_000;
const dayFormat = new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Day = { date: string; count: number; level: number };

async function fetchCalendar(signal: AbortSignal) {
  const response = await fetch(snapshotUrl, { signal, cache: "no-cache" });
  if (!response.ok) throw new Error("Contribution calendar unavailable.");
  const snapshot: { total: number; days: Day[] } = await response.json();
  if (!Array.isArray(snapshot.days) || !snapshot.days.length || snapshot.days.length > 380 ||
      snapshot.days.some((day) => !day || !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
        !Number.isFinite(Date.parse(day.date)) || !Number.isSafeInteger(day.count) || day.count < 0 ||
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
  const scroll = useRef<HTMLDivElement>(null);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const [selected, setSelected] = useState(days.length - 1);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = Math.min(selected, days.length - 1);
  const offset = new Date(days[0].date).getUTCDay();
  const columns = Math.ceil((offset + days.length) / 7);
  const months = new Map<number, string>();
  days.forEach(({ date }, i) => {
    const day = new Date(date);
    if (i === 0 || day.getUTCDate() === 1) {
      months.set(Math.floor((i + offset) / 7), monthFormat.format(day));
    }
  });
  const lastColumn = Math.floor((offset + days.length - 1) / 7);
  const label = ({ date, count }: Day) =>
    `${dayFormat.format(new Date(date))} · ${count} ${count === 1 ? "contribution" : "contributions"}`;

  useEffect(() => {
    const node = scroll.current;
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else if (event.key in steps) next = index + steps[event.key];
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(next, days.length - 1));
    setHovered(null);
    cells.current[next]?.focus();
  }

  return (
    <>
      <div className="flow-calendar-scroll" ref={scroll}>
        <div className="flow-calendar-grid" role="group" aria-label="Daily contributions. Use arrow keys to move between days."
          style={{ gridTemplateColumns: `2.3rem repeat(${columns}, minmax(var(--calendar-cell-size, 8px), 1fr))` }}
          onPointerLeave={() => setHovered(null)}>
          {[...months].filter(([column]) => column === 0 || lastColumn - column >= 2).map(([column, month]) => (
            <span key={column} className="flow-calendar-month" style={{ gridColumn: column + 2 }} aria-hidden="true">{month}</span>
          ))}
          {weekDays.map((name, row) => (
            <span key={name} className="flow-calendar-weekday" style={{ gridRow: row + 2 }} aria-hidden="true">
              {row % 2 ? name : ""}
            </span>
          ))}
          {days.map((day, index) => (
            <button type="button" key={day.date} ref={(node) => { cells.current[index] = node; }}
              className="flow-calendar-cell" data-level={day.level} aria-label={label(day)}
              aria-pressed={index === active} tabIndex={index === active ? 0 : -1}
              style={{ gridColumn: Math.floor((index + offset) / 7) + 2, gridRow: (index + offset) % 7 + 2 }}
              onFocus={() => setSelected(index)} onClick={() => setSelected(index)}
              onPointerEnter={() => setHovered(index)} onKeyDown={(event) => move(event, index)}
            />
          ))}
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
    </>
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
      {query.data ? (
        <>
          <p className="flow-calendar-total"><strong>{query.data.total.toLocaleString()}</strong> contributions in the last year</p>
          <Calendar days={query.data.days} />
        </>
      ) : (
        <div className="flow-data-state" role="status">
          <p>{query.isError ? "The contribution calendar is temporarily unavailable." : "Loading contribution calendar…"}</p>
          {query.isError && <button type="button" className="flow-button" onClick={() => void query.refetch()}>Retry</button>}
        </div>
      )}
    </div>
  );
}
