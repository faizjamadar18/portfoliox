import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { VisitorCounter } from "@/components/home/VisitorCounter";
import { GitHubActivity } from "@/components/home/GitHubActivity";

function formatPuneTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(date)
    .replace(/\s?([AP])M$/, (_, meridiem: string) => `${meridiem.toLowerCase()}m`);
}

export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => setTime(formatPuneTime(new Date()));
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="mt-14 text-[13px] leading-5 text-muted-foreground/80">
      <div className="flex flex-row items-center justify-between gap-4">
        <Container
          animation="fade"
          delay={0.35}
          className="flex flex-col items-start text-left gap-0.5 shrink-0"
        >
          <p className="tabular-nums">{time ? `${time} Pune, India` : "Pune, India"}</p>
          <VisitorCounter />
        </Container>
        <Container animation="fade" delay={0.5}>
          <GitHubActivity />
        </Container>
      </div>
    </footer>
  );
}
