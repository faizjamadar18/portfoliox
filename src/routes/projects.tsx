import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

import { projects } from "@/lib/data";
import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/home/ProjectCard";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [{ title: "Projects — Faiz Jamadar" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main className="relative min-h-dvh bg-background text-foreground antialiased font-medium">
      <section className="max-w-xl mx-auto px-4 lg:px-0 size-full flex flex-col gap-8 py-20">
        <div className="w-full flex flex-col gap-1">
          <motion.h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {"Projects".split(" ").map((word, index) => (
              <motion.span
                key={index}
                initial={{ filter: "blur(10px)", opacity: 0, y: 10 }}
                animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="inline-block whitespace-nowrap"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
          <motion.p className="text-base text-muted-foreground leading-relaxed">
            Here’s some of the work
          </motion.p>
        </div>

        <Container className="w-full flex flex-col">
          <div className="flex flex-col items-center justify-center w-full space-y-4">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
