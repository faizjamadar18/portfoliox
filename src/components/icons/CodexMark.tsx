import type { SVGProps } from "react";
import type { IconType } from "react-icons";

/**
 * Codex mark: a terminal prompt (`>_`).
 *
 * OpenAI does not ship a separate Codex logo — every official Codex surface
 * uses the OpenAI flower, which is also the ChatGPT mark. This keeps the chip
 * visually distinct from ChatGPT while still reading as "coding agent in the
 * terminal".
 */
export const CodexMark = ((props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.1}
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M4.5 7.5 9 12l-4.5 4.5" />
    <path d="M12.5 16.5h7" />
  </svg>
)) as unknown as IconType;
