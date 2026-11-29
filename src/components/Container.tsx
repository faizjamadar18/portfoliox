import type { ComponentProps } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const animations = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  "slide-up": {
    initial: { y: 10, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  },
  "slide-down": {
    initial: { y: -10, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  },
  "slide-left": {
    initial: { x: 10, opacity: 0 },
    animate: { x: 0, opacity: 1 },
  },
  "slide-right": {
    initial: { x: -10, opacity: 0 },
    animate: { x: 0, opacity: 1 },
  },
  scale: {
    initial: { scale: 0.95, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
  },
  blur: {
    initial: { y: 10, opacity: 0, filter: "blur(5px)" },
    animate: { y: 0, opacity: 1, filter: "blur(0px)" },
  },
  none: {
    initial: {},
    animate: {},
  },
} as const;

export type ContainerAnimation = keyof typeof animations;

export function Container({
  children,
  className,
  animation = "fade",
  delay = 0,
  duration = 0.35,
  once = true,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  animation?: ContainerAnimation;
  delay?: number;
  duration?: number;
  once?: boolean;
} & Omit<
  ComponentProps<typeof motion.div>,
  "initial" | "whileInView" | "viewport" | "transition"
>) {
  return (
    <motion.div
      className={cn(className)}
      initial={animations[animation].initial}
      whileInView={animations[animation].animate}
      viewport={{ once }}
      transition={{ delay, duration, ease: "easeInOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
