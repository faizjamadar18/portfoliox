import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SiGithub } from "react-icons/si";
import { HiDocumentText } from "react-icons/hi2";
import avatar from "@/assets/avatar.jpg";

import { projects, techStack, socials, resumeUrl } from "@/lib/data";

import { Container } from "@/components/Container";
import { TextFlipper } from "@/components/home/TextFlipper";
import { Section } from "@/components/home/Section";
import { ProjectCard } from "@/components/home/ProjectCard";
import { NowPlaying } from "@/components/home/NowPlaying";
import { Experience } from "@/components/home/Experience";
import { Footer } from "@/components/home/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

const techContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const techItemVariants = {
  hidden: { y: 10, opacity: 0, filter: "blur(4px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

function Index() {
  return (
    <main className="relative min-h-dvh bg-background text-foreground antialiased font-medium">
      <div className="w-full flex flex-col items-center justify-center relative py-20">
        <section className="max-w-xl mx-auto px-4 lg:px-0 size-full">
          {/* Header */}
          <div className="w-full relative">
            <div className="relative flex items-start justify-between">
              <div className="flex items-start gap-4">
                <Container animation="blur" className="flex gap-4">
                  <div className="size-20 shrink-0">
                    <img
                      src={avatar}
                      alt="Faiz Jamadar"
                      width={80}
                      height={80}
                      className="size-full object-cover brightness-140 border border-border rounded-lg grayscale"
                    />
                  </div>
                </Container>
                <div className="flex flex-col pt-1">
                  <Container animation="blur" delay={0.1}>
                    <h1 className="text-3xl font-semibold leading-snug inline-flex items-center gap-2 text-foreground">
                      Faiz Jamadar
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 256 256"
                        className="size-5 shrink-0"
                        aria-label="Verified"
                      >
                        <g transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
                          <path
                            d="M 30.091 10.131 L 30.091 10.131 c 5.28 -13.046 23.695 -13.207 29.202 -0.255 l 0 0 l 0 0 c 12.959 -5.491 26.093 7.416 20.829 20.469 l 0 0 l 0 0 c 13.046 5.28 13.207 23.695 0.255 29.202 l 0 0 l 0 0 c 5.491 12.959 -7.416 26.093 -20.469 20.829 l 0 0 l 0 0 c -5.28 13.046 -23.695 13.207 -29.202 0.255 l 0 0 l 0 0 C 17.748 86.122 4.613 73.215 9.878 60.162 l 0 0 l 0 0 C -3.169 54.881 -3.33 36.467 9.623 30.96 l 0 0 l 0 0 C 4.131 18.001 17.038 4.866 30.091 10.131 L 30.091 10.131 z"
                            fill="rgb(0,150,241)"
                          />
                          <polygon
                            points="39.66,63.79 23.36,47.76 28.97,42.05 39.3,52.21 59.6,29.58 65.56,34.93"
                            fill="rgb(255,255,255)"
                          />
                        </g>
                      </svg>
                    </h1>
                  </Container>
                  <Container animation="blur" delay={0.2}>
                    <TextFlipper />
                  </Container>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="w-full relative mt-8">
              <Container animation="fade" delay={0.4}>
                <div className="flex flex-col items-start justify-center w-full space-y-4">
                  <p className="text-base md:text-base text-muted-foreground text-justify leading-relaxed">
                    I'm a <span className="text-foreground">software developer</span> building
                    products that bring <span className="text-foreground">engineering</span> and{" "}
                    <span className="text-foreground">AI</span> together. I focus on{" "}
                    <span className="text-foreground">shipping software people actually use</span>.
                  </p>
                  <p className="text-base md:text-base text-muted-foreground text-justify leading-relaxed">
                    Most of my work revolves around{" "}
                    <span className="text-foreground">agent workflows</span> —{" "}
                    <span className="text-foreground">harnesses</span>,{" "}
                    <span className="text-foreground">context</span>,{" "}
                    <span className="text-foreground">tool orchestration</span>, and{" "}
                    <span className="text-foreground">runtime execution</span>.
                  </p>
                  <p className="text-base md:text-base text-muted-foreground text-justify leading-relaxed">
                    Open to <span className="text-foreground">full-time roles</span>,{" "}
                    <span className="text-foreground">internships</span>, and{" "}
                    <span className="text-foreground">collaborations</span>.
                  </p>
                </div>
              </Container>

              {/* Now playing */}
              <Container animation="fade" delay={0.45}>
                <NowPlaying />
              </Container>

              {/* Action Buttons */}
              <Container animation="fade" delay={0.5}>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <a href="https://github.com/faizjamadar18" target="_blank" rel="noreferrer">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 transition ease-out cursor-pointer select-none bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle h-7 rounded-sm gap-1.5 px-2.5"
                    >
                      <SiGithub className="size-3.5" /> GitHub
                    </button>
                  </a>
                  <a href={resumeUrl} target="_blank" rel="noreferrer">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 transition ease-out cursor-pointer select-none bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle h-7 rounded-sm gap-1.5 px-2.5"
                    >
                      <HiDocumentText className="size-3.5" /> Resume
                    </button>
                  </a>
                </div>
              </Container>
            </div>
          </div>

          {/* Experience */}
          <Experience />

          {/* Projects */}
          <Section title="Projects" delay={0.1}>
            <div className="flex flex-col gap-4 w-full">
              {projects.slice(0, 3).map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
            <Container
              animation="blur"
              delay={0.35}
              className="mt-6 flex items-center justify-center w-full"
            >
              <Link
                to="/projects"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                View Projects
              </Link>
            </Container>
          </Section>

          {/* Building With */}
          <Section title="Building With" delay={0.1}>
            <div className="flex flex-col gap-4 w-full">
              <motion.div
                variants={techContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2.5"
              >
                {techStack
                  .filter((t) => !t.hidden)
                  .map((t) => (
                    <motion.div key={t.name} variants={techItemVariants}>
                      <div className="font-semibold select-none squircle bg-muted dark:bg-muted/60 shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff2] hover:bg-muted/80 h-7.5 justify-center px-3 rounded-md flex items-center text-[13px] text-foreground/80 hover:text-foreground transition-colors cursor-pointer">
                        {t.Icon ? (
                          <t.Icon
                            className="size-3.5 mr-1.5 object-contain shrink-0"
                            style={{ color: t.color }}
                          />
                        ) : (
                          <span className="size-3.5 mr-1.5 inline-flex items-center justify-center text-[10px] font-bold">
                            {t.letter}
                          </span>
                        )}
                        {t.name}
                      </div>
                    </motion.div>
                  ))}
              </motion.div>
            </div>
          </Section>

          {/* Get In Touch */}
          <Section title="Get In Touch" delay={0.2}>
            <div className="flex flex-wrap gap-2">
              {socials.map((s, i) => (
                <Container key={s.label} animation="blur" delay={0.2 + 0.05 * i}>
                  <a target="_blank" rel="noopener noreferrer" aria-label={s.label} href={s.href}>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 transition ease-out cursor-pointer select-none bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle rounded-sm h-7.5 px-2.5 gap-1.5"
                    >
                      <s.Icon className="size-4" />
                      {s.label}
                    </button>
                  </a>
                </Container>
              ))}
            </div>
          </Section>

          <Footer />
        </section>
      </div>
    </main>
  );
}
