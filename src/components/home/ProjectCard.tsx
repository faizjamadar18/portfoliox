import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SiGithub, SiYoutube } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import { Container } from "@/components/Container";
import { Project, getTagVisual, iconColorForDark } from "@/lib/data";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      window.dispatchEvent(new Event("scroll-lock"));
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.dispatchEvent(new Event("scroll-unlock"));
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.dispatchEvent(new Event("scroll-unlock"));
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 h-full w-full z-100 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen ? (
          <div className="fixed inset-0 grid place-items-center z-101 pointer-events-none">
            <motion.div
              ref={modalRef}
              layoutId={`card-${project.id}-${id}`}
              className="w-full max-w-11/12 md:max-w-md h-fit max-h-[90%] flex flex-col bg-background rounded-xl overflow-hidden ring-1 ring-white/10 ring-inset shadow-xl pointer-events-auto"
            >
              <motion.div
                layoutId={`image-${project.id}-${id}`}
                className="w-full aspect-video shrink-0 relative overflow-hidden bg-neutral-900"
              >
                <img
                  src={project.img}
                  alt={project.name}
                  draggable={false}
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>

              <div className="flex flex-col p-4 overflow-y-auto">
                <div className="flex justify-between gap-2">
                  <div className="flex flex-col w-full gap-4">
                    <motion.h3
                      layoutId={`title-${project.id}-${id}`}
                      className="text-2xl text-foreground font-semibold leading-none"
                    >
                      {project.name}
                    </motion.h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {project.tags.map((tag) => {
                        const tech = getTagVisual(tag);
                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-sm bg-muted dark:bg-muted/60 text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff2] squircle"
                          >
                            {tech?.src ? (
                              <img
                                src={tech.src}
                                alt=""
                                aria-hidden="true"
                                draggable={false}
                                className="size-3.5 shrink-0 object-contain"
                              />
                            ) : tech?.Icon ? (
                              <tech.Icon
                                className="size-3.5 shrink-0 object-contain"
                                style={
                                  tech.color ? { color: iconColorForDark(tech.color) } : undefined
                                }
                              />
                            ) : null}
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {(project.github || project.live || project.video) && (
                    <div className="flex items-start gap-2 shrink-0">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={stopPropagation}
                        >
                          <button
                            type="button"
                            aria-label="GitHub"
                            className="inline-flex items-center justify-center size-8 rounded-md bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle transition active:scale-95 cursor-pointer"
                          >
                            <SiGithub className="size-4" />
                          </button>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          onClick={stopPropagation}
                        >
                          <button
                            type="button"
                            aria-label="Live Demo"
                            className="inline-flex items-center justify-center size-8 rounded-md bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle transition active:scale-95 cursor-pointer"
                          >
                            <FiExternalLink className="size-4" />
                          </button>
                        </a>
                      )}
                      {project.video && (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          onClick={stopPropagation}
                        >
                          <button
                            type="button"
                            aria-label="YouTube Video"
                            className="inline-flex items-center justify-center size-8 rounded-md bg-muted dark:bg-muted/60 text-foreground hover:text-foreground shadow-[inset_0_0_0_1px_#ffffff14,inset_0_1px_#fff3] hover:bg-muted squircle transition active:scale-95 cursor-pointer"
                          >
                            <SiYoutube className="size-4" />
                          </button>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <motion.div
                  layoutId={`description-${project.id}-${id}`}
                  className="text-muted-foreground text-sm mt-4 leading-relaxed"
                >
                  {project.longDesc || project.desc}
                </motion.div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <Container className="w-full" animation="blur" delay={0.1 + 0.05 * index}>
        <motion.div
          layoutId={`card-${project.id}-${id}`}
          onClick={() => setIsOpen(true)}
          className="group flex flex-row md:flex-row items-center justify-between gap-3 lg:gap-4 w-full cursor-pointer transition-colors duration-300"
        >
          <motion.div
            layoutId={`image-${project.id}-${id}`}
            className="h-14 w-auto lg:h-auto lg:w-32 aspect-video shrink-0 relative overflow-hidden rounded-sm border border-foreground/10 bg-neutral-100 dark:bg-neutral-900"
          >
            <img
              src={project.img}
              alt={project.name}
              loading="lazy"
              draggable={false}
              className="w-full h-full object-cover object-top transition-transform duration-500"
            />
          </motion.div>
          <div className="flex flex-col lg:gap-1 w-full min-w-0">
            <motion.h4
              layoutId={`title-${project.id}-${id}`}
              className="text-base leading-snug lg:leading-normal font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-black dark:group-hover:text-white transition-colors"
            >
              {project.name}
            </motion.h4>
            <motion.p
              layoutId={`description-${project.id}-${id}`}
              className="text-sm text-muted-foreground line-clamp-2 lg:leading-snug"
            >
              {project.desc}
            </motion.p>
          </div>
        </motion.div>
      </Container>
    </>
  );
}
