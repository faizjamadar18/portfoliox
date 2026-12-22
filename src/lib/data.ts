import { AudioLines, Cable, Cpu, FileText, Mail, ScanEye, Terminal, Workflow } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiFramer,
  SiGreensock,
  SiReactquery,
  SiNodedotjs,
  SiPython,
  SiFastapi,
  SiFlask,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiPrisma,
  SiGooglegemini,
  SiDocker,
  SiKubernetes,
  SiVercel,
  SiCloudflare,
  SiGooglecloud,
  SiStripe,
  SiGithub,
  SiX,
  SiYoutube,
  SiReact,
  SiSocketdotio,
  SiScikitlearn,
  SiStreamlit,
  SiClerk,
  SiLangchain,
  SiJsonwebtokens,
  SiWebrtc,
  SiRedis,
  SiExpress,
  SiPytorch,
  SiNumpy,
  SiPandas,
  SiNpm,
  SiTailwindcss,
  SiVitest,
} from "react-icons/si";
import { FaAws, FaLinkedin, FaWindows } from "react-icons/fa";
import { FaCalendarCheck } from "react-icons/fa6";
import type { IconType } from "react-icons";

import { ClaudeMark } from "@/components/icons/ClaudeMark";
import { CodexMark } from "@/components/icons/CodexMark";

import voicedesk from "@/assets/voicedesk.webp";
import xpense from "@/assets/Xpense.png";
import faizbook from "@/assets/faizbook.png";
import connectify from "@/assets/connectify.png";
import attendx from "@/assets/Attendx.png";
import quello from "@/assets/Quello.png";
import modelsuite from "@/assets/modelsuite.png";
import waitfeed from "@/assets/waitfeed.webp";
import gather from "@/assets/gather.png";

import qdrantIcon from "@/assets/icons/qdrant.svg";
import convexIcon from "@/assets/icons/convex.svg";
import chromadbIcon from "@/assets/icons/chromadb.png";
import imagekitIcon from "@/assets/icons/imagekit.png";

export type ExperienceItemType = {
  role: string;
  company: string;
  dates: string;
  desc?: string;
  letter?: string;
  logo?: string;
};

export const experience: ExperienceItemType[] = [
  {
    role: "Software Developer Intern",
    company: "ModelSuite.ai",
    dates: "May 2026 - Aug 2026",
    logo: modelsuite,
    desc: "Founding Engineer contributing to Organisational workflow across product infra, backend architecture, and data pipelines, while building automation systems for multi-device social media campaign engagement and community interaction",
  },
];

export type Project = {
  id: string;
  name: string;
  desc: string;
  img: string;
  longDesc?: string;
  tags: string[];
  github?: string;
  live?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "voicedesk",
    name: "VoiceDesk",
    desc: "An on-device Windows voice assistant for context-aware dictation and autonomous multi-step workflows.",
    img: voicedesk,
    longDesc:
      "A hotkey-driven Windows voice assistant for adaptive dictation and autonomous workflows across apps, files, and screen—all on-device.",
    tags: ["Windows", "Voice AI", "Local LLM", "Agent Workflows", "Screen Vision"],
    github: "https://github.com/faizjamadar18/VoiceDesk",
    live: "https://voicedeskk.vercel.app",
  },
  {
    id: "waitfeed",
    name: "WaitFeed",
    desc: "Turn your coding-agent wait time into a real-time tech feed right inside your terminal Interfaces",
    img: waitfeed,
    longDesc:
      "urn your coding-agent wait time into a real-time tech feed right inside your terminal Interfaces",
    tags: ["TypeScript", "Node.js", "CLI", "npm"],
    github: "https://github.com/faizjamadar18/waitfeed",
    live: "https://waitfeed.tech",
  },
  {
    id: "quello",
    name: "Quello",
    desc: "Bring every tool you use into one workspace. Ask in plain language, and every answer links to its source.",
    img: quello,
    longDesc:
      "Bring every tool you use into one workspace. Ask in plain language, and every answer links to its source.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Python", "MongoDB", "Qdrant", "Cloudflare R2"],
    github: "https://github.com/faizjamadar18/Quello",
    live: "https://quello.dev",
  },
  {
    id: "attendx",
    name: "AttendX",
    desc: "An AI-powered attendance platform that automates student tracking using computer vision and voice recognition.",
    img: attendx,
    longDesc:
      "An AI-powered attendance platform that automates student tracking using computer vision and voice recognition.",
    tags: ["Python", "Scikit-learn", "Supabase"],
    github: "https://github.com/faizjamadar18/AttendX",
    live: "https://attendx-landing.vercel.app",
  },
  {
    id: "xpense",
    name: "XpenseFlow",
    desc: "An intelligent finance platform that simplifies expense tracking, budgeting, and spending analysis with AI.",
    img: xpense,
    longDesc:
      "An intelligent finance platform that simplifies expense tracking, budgeting, and spending analysis with AI.",
    tags: ["Next.js", "Supabase", "Prisma", "Gemini"],
    github: "https://github.com/faizjamadar18/Xpense-flow",
    live: "https://xpenseflow.vercel.app",
    video: "https://www.youtube.com/watch?v=JfZncqAAA4E",
  },

  {
    id: "faizbook",
    name: "Faizbook",
    desc: "A full-featured social media platform for creating content, building communities, and sharing experiences.",
    img: faizbook,
    longDesc:
      "A full-featured social media platform for creating content, building communities, and sharing experiences.",
    tags: ["Next.js", "Convex", "Gemini API", "ImageKit.io"],
    github: "https://github.com/faizjamadar18/AI-content-creator-by-Faiz",
    live: "https://faizbookx.vercel.app",
    video: "https://www.youtube.com/watch?v=otJTqngjOIE",
  },
  {
    id: "connectify",
    name: "Connectify",
    desc: "A real-time communication platform for messaging, video calls, and seamless media sharing.",
    img: connectify,
    longDesc:
      "A real-time communication platform for messaging, video calls, and seamless media sharing.",
    tags: ["React", "Node.js", "MongoDB", "Socket.IO", "WebRTC", "JWT"],
    github: "https://github.com/faizjamadar18/Connectify",
    live: "https://connectifyx.vercel.app",
    video: "https://www.youtube.com/watch?v=sB_HajZ6AN0",
  },
  {
    id: "gather",
    name: "Gather",
    desc: "A full-stack event discovery and ticket booking platform with partial cancellations and atomic seat reservations.",
    img: gather,
    longDesc:
      "A MERN event discovery and ticket booking platform supporting partial group cancellations, organizer listings, and atomic seat reservations.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vitest"],
    github: "https://github.com/faizjamadar18/gather",
    live: "https://gatherxyz.vercel.app/",
  },
];

export type Tech = {
  name: string;
  Icon?: IconType;
  /** Asset URL for official marks that aren't in react-icons (imported from src/assets/icons). */
  src?: string;
  color?: string;
  letter?: string;
  letterBg?: string;
  /**
   * Keep this entry so project tags can still resolve their icon, but omit it
   * from the Building With list shown on the home page.
   */
  hidden?: boolean;
};

/**
 * Grouped by category, and ordered by industry adoption (most-used first)
 * inside each group. Categories run: languages → frontend → backend →
 * databases → tooling & AI, so related chips sit next to each other.
 */
export const techStack: Tech[] = [
  // Languages
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },

  // Frontend
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Motion", Icon: SiFramer, color: "#ffffff" },

  // Backend & APIs
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express", Icon: SiExpress, color: "#ffffff" },
  { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { name: "WebSockets", Icon: Cable as unknown as IconType, color: "#ffffff" },

  // Databases & data layer
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Redis", Icon: SiRedis, color: "#FF4438" },
  { name: "Supabase", Icon: SiSupabase, color: "#3FCF8E" },
  { name: "Prisma", Icon: SiPrisma, color: "#ffffff" },

  // Cloud, DevOps & AI
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "GCP", Icon: SiGooglecloud, color: "#4285F4" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  { name: "Claude Code", Icon: ClaudeMark, color: "#D97757" },
  { name: "Codex", Icon: CodexMark, color: "#ffffff" },

  // Kept only so project tags can resolve their icons — not shown in the list.
  { name: "Flask", Icon: SiFlask, color: "#ffffff", hidden: true },
  { name: "Gemini", Icon: SiGooglegemini, color: "#8E75B2", hidden: true },
  { name: "Vercel", Icon: SiVercel, color: "#ffffff", hidden: true },
  { name: "SQL", letter: "SQL", letterBg: "#6B7280", hidden: true },
  { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C", hidden: true },
  { name: "LangChain", Icon: SiLangchain, color: "#1C3C3C", hidden: true },
  { name: "NumPy", Icon: SiNumpy, color: "#013243", hidden: true },
  { name: "Pandas", Icon: SiPandas, color: "#150458", hidden: true },
  { name: "RAG", letter: "R", letterBg: "#6B7280", hidden: true },
  { name: "Scikit-learn", Icon: SiScikitlearn, color: "#F7931E", hidden: true },
  { name: "Socket.IO", Icon: SiSocketdotio, color: "#ffffff", hidden: true },
  { name: "WebRTC", Icon: SiWebrtc, color: "#333333", hidden: true },
];

/**
 * Official marks for project tags that have no entry in techStack.
 * Every color is the brand's official one (fetched from Simple Icons metadata
 * or the brand site): Qdrant #DC244C, Cloudflare #F38020, Convex #EE342F,
 * ImageKit brand blue.
 */
const tagIcons: Record<string, Tech> = {
  qdrant: { name: "Qdrant", src: qdrantIcon, color: "#DC244C" },
  "cloudflare r2": { name: "Cloudflare R2", Icon: SiCloudflare, color: "#F38020" },
  chromadb: { name: "ChromaDB", src: chromadbIcon },
  convex: { name: "Convex", src: convexIcon, color: "#EE342F" },
  "imagekit.io": { name: "ImageKit.io", src: imagekitIcon, color: "#0450D5" },
  jwt: { name: "JWT", Icon: SiJsonwebtokens, color: "#000000" },
  cli: { name: "CLI", Icon: Terminal as unknown as IconType, color: "#ffffff" },
  npm: { name: "npm", Icon: SiNpm, color: "#CB3837" },
  "tailwind css": { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  vitest: { name: "Vitest", Icon: SiVitest, color: "#6E9F18" },
  windows: { name: "Windows", Icon: FaWindows, color: "#0078D4" },
  "voice ai": { name: "Voice AI", Icon: AudioLines as unknown as IconType, color: "#ffffff" },
  "local llm": { name: "Local LLM", Icon: Cpu as unknown as IconType, color: "#ffffff" },
  "agent workflows": {
    name: "Agent Workflows",
    Icon: Workflow as unknown as IconType,
    color: "#ffffff",
  },
  "screen vision": {
    name: "Screen Vision",
    Icon: ScanEye as unknown as IconType,
    color: "#ffffff",
  },
};

/** Match a project tag to its tech entry: override map first, then techStack (exact/prefix). */
export function getTagVisual(tag: string): Tech | null {
  const override = tagIcons[tag.toLowerCase()];
  if (override) return override;
  const t = tag.toLowerCase();
  const match = techStack.find((x) => {
    const n = x.name.toLowerCase();
    return n === t || t.startsWith(n) || n.startsWith(t);
  });
  // Letter-only entries (SQL, RAG) have no official logo — no icon is rendered.
  if (!match || (!match.Icon && !match.src)) return null;
  return match;
}

/**
 * Darken-proof a brand color for the dark theme: colors dark enough to vanish
 * on the near-black chips (JWT black, LangChain near-black) render in a light
 * neutral instead — the same geometry, still "official".
 */
export function iconColorForDark(color: string): string {
  const hex = color.replace("#", "");
  if (hex.length !== 6) return color;
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.22 ? "#ECECEC" : color;
}

/** Static file served from `public/` — drop the PDF at `public/resume.pdf`. */
export const resumeUrl = "/resume.pdf";

export const socials: { label: string; href: string; Icon: IconType }[] = [
  { label: "GitHub", href: "https://github.com/faizjamadar18", Icon: SiGithub },
  {
    label: "Resume",
    href: resumeUrl,
    Icon: FileText as unknown as IconType,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/faiz-jamadar-2859732a4",
    Icon: FaLinkedin,
  },
  { label: "Email", href: "mailto:faizjamadar18@gmail.com", Icon: Mail as unknown as IconType },
  { label: "Twitter", href: "https://x.com/faizjamadar18", Icon: SiX },
  // Scheduling link (Cal.com), kept last so it reads as the row's closing CTA.
  { label: "Talk", href: "https://cal.com/faiz-jamadar/15min", Icon: FaCalendarCheck },
];

export const roles = ["Product Engineer", "Full Stack Developer", "Open Source Builder"];

export const songs = [
  {
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    url: "https://open.spotify.com/track/7MXVkk9YMqq6vqLSZcgveL",
    cover: "https://i.scdn.co/image/ab67616d00001e024718e2b124f79258be7bc452",
    color: "#ff5b5b", // Red
  },
  {
    title: "Die With A Smile",
    artist: "Lady Gaga, Bruno",
    url: "https://open.spotify.com/track/27WebcZ0fwAcdBxcx98b89",
    cover: "https://i.scdn.co/image/ab67616d0000b27382ea2e9e1858aa012c57cd45",
    color: "#4b90e2", // Blueish from the cover
  },
  {
    title: "Espresso",
    artist: "Sabrina Carpenter",
    url: "https://open.spotify.com/track/2qSkIjg1L9g41n1m04886b",
    cover: "https://i.scdn.co/image/ab67616d00001e02659cd4673230913b3918e0d5",
    color: "#c28862", // Brown/Beige
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    url: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b",
    cover: "https://i.scdn.co/image/ab67616d00001e028863bc11d2aa12b54f5aeb36",
    color: "#4b694fff", // Yellowish
  },
];
