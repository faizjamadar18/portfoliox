import { useEffect, useState } from "react";

export function VisitorCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await fetch("/api/visitors");
        const data = (await res.json()) as { count?: unknown };
        if (active) {
          const parsed = Number(data.count);
          setCount(Number.isFinite(parsed) && parsed > 0 ? parsed : 0);
        }
      } catch (err) {
        console.error("Failed to fetch visitors", err);
        if (active) setCount(0);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <p className="tabular-nums text-muted-foreground/80">
      Visitors <span className="font-medium text-foreground/90">{count ? `#${count}` : ""}</span>
    </p>
  );
}
