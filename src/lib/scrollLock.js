let scrollY = 0;
let locks = 0;

export function lockScroll() {
  if (locks === 0) {
    scrollY = window.scrollY;
    document.documentElement.classList.add("modal-open");
    document.body.style.position = "fixed";
    document.body.style.insetInline = "0";
    document.body.style.top = `-${scrollY}px`;
  }
  locks += 1;
}

export function restoreScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  const html = document.documentElement;
  html.classList.remove("modal-open");
  document.body.style.position = "";
  document.body.style.insetInline = "";
  document.body.style.top = "";
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, scrollY);
  html.style.scrollBehavior = "";
}
