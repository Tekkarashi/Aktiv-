/**
 * A timer for demo "live" updates. It waits until the page has loaded and settled before the
 * first tick (so prices never animate while the page is still arriving), and skips ticks while
 * the tab is hidden. Returns a cleanup function.
 */
export function liveTimer(fn: () => void, ms: number, settle = 2500) {
  let interval: ReturnType<typeof setInterval> | undefined;
  let start: ReturnType<typeof setTimeout> | undefined;
  const begin = () => {
    start = setTimeout(() => {
      interval = setInterval(() => { if (!document.hidden) fn(); }, ms);
    }, settle);
  };
  if (document.readyState === "complete") begin();
  else window.addEventListener("load", begin, { once: true });
  return () => {
    window.removeEventListener("load", begin);
    clearTimeout(start);
    clearInterval(interval);
  };
}
