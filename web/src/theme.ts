export type LumenTheme = "light" | "dark" | "system";

/**
 * Sets the colour theme for the page. "system" (the default) follows the OS
 * appearance; "light" or "dark" force one. Stored on <html data-theme>.
 */
export function setTheme(theme: LumenTheme, root: HTMLElement = document.documentElement): void {
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

/** The theme currently applied: the forced one, or what the OS reports. */
export function resolvedTheme(root: HTMLElement = document.documentElement): "light" | "dark" {
  const forced = root.getAttribute("data-theme");
  if (forced === "light" || forced === "dark") return forced;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
