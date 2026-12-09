import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import SectionIntro from "./ui/SectionIntro";
import CommitSun from "./CommitSun";
import ContributionCalendar from "./ContributionCalendar";
import { socials } from "@/data/portfolio";

const github = socials.find(({ label }) => label === "GitHub")!;
const username = github.href.split("/").at(-1);
const publicCommits = `author:${username} is:public`;
const day = 86_400_000;

async function fetchCommits(signal: AbortSignal) {
  const now = new Date();
  const start = new Date(now.getTime() - 6 * day).toISOString().slice(0, 10);
  const end = now.toISOString().slice(0, 10);
  const params = new URLSearchParams({
    q: `${publicCommits} author-date:${start}..${end}`,
    per_page: "1",
  });
  const response = await fetch(`https://api.github.com/search/commits?${params}`, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) throw new Error("GitHub commit search is unavailable.");
  const data: { total_count: number; incomplete_results: boolean } =
    await response.json();
  if (data.incomplete_results || !Number.isSafeInteger(data.total_count)) {
    throw new Error("GitHub returned incomplete commit data.");
  }
  return data.total_count;
}

export default function Activity() {
  const section = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (window.location.hash === "#activity") {
      element.scrollIntoView({ behavior: "instant" });
      setNearby(true);
      return;
    }
    if (!("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const query = useQuery({
    queryKey: ["public-commits", username],
    enabled: nearby,
    staleTime: 600_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: ({ signal }) => fetchCommits(signal),
  });
  const count = query.data;

  return (
    <section id="activity" ref={section} className="flow-section flow-shell">
      <SectionIntro number="04" label="GITHUB ACTIVITY" title="Learning in public." accent="One project at a time.">
        <p>Explore a year of GitHub contributions. My public commits from the past seven days power the sun.</p>
      </SectionIntro>
      <div className="flow-activity-panel">
        <div className="flow-activity-heading">
          <h3>Always a work in progress<span aria-hidden="true">_</span></h3>
          <a className="flow-button" href={github.href} target="_blank" rel="noopener noreferrer">
            GitHub profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="flow-commit-dashboard">
          <div className="flow-commit-solar">
            <CommitSun heat={Math.min((count ?? 0) / 10, 1)} />
            <div className="flow-commit-readout">
              <p className="flow-eyebrow">Commit sun</p>
              <strong>{count ?? "—"}</strong>
              <p>Public commits · 7 days</p>
            </div>
          </div>
          <ContributionCalendar enabled={nearby} />
        </div>
      </div>
    </section>
  );
}
