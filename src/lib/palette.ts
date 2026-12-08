/**
 * Page background and text colours for code that can't read the CSS variables:
 * the browser theme-color, social preview images, and the tab and home-screen icons.
 * Keep in sync with --bg / --fg / --muted / --border / --accent in the .dark and
 * :root blocks of globals.css.
 */
export const palette = {
  dark: { bg: "#0f1012", fg: "#ececec", muted: "#a1a1a6", border: "#26272b", accent: "#bef264" },
  light: { bg: "#f7f6f2", fg: "#1a1a1a", muted: "#5f6066", border: "#e4e2dc", accent: "#3f6212" },
} as const;
