// Theme definitions for Bubble Verse Pop.
// Each theme drives a handful of CSS custom properties that the bubble
// gradient, the page background and the accent text all read from. Adding a
// new theme is as simple as dropping another entry in this array.

export interface Theme {
  id: string;
  name: string;
  emoji: string;
  /** page background (used as inline `background`) */
  bg: string;
  /** four rgba stops for the bubble gradient, light -> dark */
  bubble: [string, string, string, string];
  /** accent gradient for headings + stat numbers (two hsl/hex colors) */
  accentFrom: string;
  accentTo: string;
  /** particle burst color when a bubble pops */
  particle: string;
  /** panel surface tint */
  surface: string;
}

export const themes: Theme[] = [
  {
    id: "ocean",
    name: "Ocean",
    emoji: "🌊",
    bg: "linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #eef2ff 100%)",
    bubble: [
      "rgba(147, 197, 253, 0.85)",
      "rgba(59, 130, 246, 0.65)",
      "rgba(37, 99, 235, 0.45)",
      "rgba(29, 78, 216, 0.35)",
    ],
    accentFrom: "#2563eb",
    accentTo: "#4f46e5",
    particle: "#3b82f6",
    surface: "rgba(255,255,255,0.7)",
  },
  {
    id: "sunset",
    name: "Sunset",
    emoji: "🌅",
    bg: "linear-gradient(135deg, #fff7ed 0%, #fff1f2 50%, #fef2f2 100%)",
    bubble: [
      "rgba(253, 186, 116, 0.85)",
      "rgba(249, 115, 22, 0.65)",
      "rgba(239, 68, 68, 0.45)",
      "rgba(190, 24, 93, 0.35)",
    ],
    accentFrom: "#ea580c",
    accentTo: "#db2777",
    particle: "#f97316",
    surface: "rgba(255,255,255,0.7)",
  },
  {
    id: "forest",
    name: "Forest",
    emoji: "🌿",
    bg: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #ecfdf5 100%)",
    bubble: [
      "rgba(134, 239, 172, 0.85)",
      "rgba(34, 197, 94, 0.65)",
      "rgba(16, 185, 129, 0.45)",
      "rgba(5, 150, 105, 0.35)",
    ],
    accentFrom: "#16a34a",
    accentTo: "#0d9488",
    particle: "#22c55e",
    surface: "rgba(255,255,255,0.7)",
  },
  {
    id: "candy",
    name: "Candy",
    emoji: "🍬",
    bg: "linear-gradient(135deg, #fdf4ff 0%, #ffffff 50%, #fdf2f8 100%)",
    bubble: [
      "rgba(240, 171, 252, 0.85)",
      "rgba(217, 70, 239, 0.65)",
      "rgba(236, 72, 153, 0.45)",
      "rgba(219, 39, 119, 0.35)",
    ],
    accentFrom: "#c026d3",
    accentTo: "#db2777",
    particle: "#e879f9",
    surface: "rgba(255,255,255,0.7)",
  },
  {
    id: "neon",
    name: "Neon",
    emoji: "⚡",
    bg: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
    bubble: [
      "rgba(94, 234, 212, 0.85)",
      "rgba(45, 212, 191, 0.7)",
      "rgba(59, 130, 246, 0.55)",
      "rgba(168, 85, 247, 0.5)",
    ],
    accentFrom: "#5eead4",
    accentTo: "#a855f7",
    particle: "#5eead4",
    surface: "rgba(255,255,255,0.08)",
  },
  {
    id: "mono",
    name: "Mono",
    emoji: "⚪",
    bg: "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)",
    bubble: [
      "rgba(203, 213, 225, 0.9)",
      "rgba(148, 163, 184, 0.7)",
      "rgba(100, 116, 139, 0.5)",
      "rgba(71, 85, 105, 0.4)",
    ],
    accentFrom: "#475569",
    accentTo: "#0f172a",
    particle: "#94a3b8",
    surface: "rgba(255,255,255,0.7)",
  },
];

export const defaultThemeId = "ocean";

export function getTheme(id: string): Theme {
  return themes.find((t) => t.id === id) ?? themes[0];
}

/** Themes whose background is dark and need light text. */
export const darkThemes = new Set(["neon"]);
