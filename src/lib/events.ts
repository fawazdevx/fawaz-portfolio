/** Opens the portfolio terminal from anywhere on the page. */
export function openTerminal() {
  window.dispatchEvent(new Event("open-terminal"));
}

/** Restarts the build tour from the top of the page. */
export function startTour() {
  window.dispatchEvent(new Event("tour:start"));
}
