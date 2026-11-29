import React from "react";
import { Container } from "@/components/Container";

export function Section({
  title,
  children,
  delay = 0.1,
  className = "w-full relative mt-12",
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <section className={className}>
      <Container animation="fade" delay={delay}>
        <h2 className="text-xl text-left font-medium text-foreground">{title}</h2>
      </Container>
      <div className="w-full mt-4">{children}</div>
    </section>
  );
}
