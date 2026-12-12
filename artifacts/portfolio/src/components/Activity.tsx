import { useEffect, useRef, useState } from "react";
import ContributionCalendar from "./ContributionCalendar";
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

  return (
    <section id="activity" ref={section}>
      <ContributionCalendar enabled={nearby} />
    </section>
  );
}
