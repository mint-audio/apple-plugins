// The page to read, the sound after it, and the manga. Without this all of it is there too, one below the other.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const glide = () => calm.matches ? "auto" : "smooth";

{
  const section = document.querySelector(".read"), text = section.querySelector(".text"), says = section.querySelector(".turn p"), form = section.querySelector(".set");
  const [back, next] = section.querySelectorAll("[data-turn]");
  let page = 0;
  // A page is as wide as the text and the gap after it.
  const step = () => text.clientWidth + parseFloat(getComputedStyle(text).columnGap);
  const count = () => Math.max(1, Math.round((text.scrollWidth + parseFloat(getComputedStyle(text).columnGap)) / step()));
  const show = (to, how = glide()) => {
    page = Math.max(0, Math.min(count() - 1, to));
    text.scrollTo({ left: page * step(), behavior: how });
    says.textContent = `Page ${page + 1} of ${count()}`;
    back.disabled = page === 0;
    next.disabled = page === count() - 1;
  };
  /** Keeps the place when the pages change: the same part of the text stays in view. */
  const again = () => { const where = page / count(); requestAnimationFrame(() => show(Math.round(where * count()), "auto")); };
  section.addEventListener("click", event => { const button = event.target.closest("[data-turn]"); if (button) show(page + +button.dataset.turn); });
  text.addEventListener("keydown", event => {
    const turn = { ArrowRight: 1, PageDown: 1, " ": 1, ArrowLeft: -1, PageUp: -1 }[event.key];
    if (turn && event.target === text) { event.preventDefault(); show(page + turn); }
  });
  let from = null;
  text.addEventListener("pointerdown", event => { from = event.pointerType === "mouse" ? null : event.clientX; });
  text.addEventListener("pointerup", event => { if (from !== null && Math.abs(event.clientX - from) > 40) show(page + (event.clientX < from ? 1 : -1)); from = null; });
  // A link on a later page that gets the focus would scroll the text by itself.
  text.addEventListener("focusin", event => { if (event.target.closest(".on")) show(count() - 1, "auto"); });
  const set = () => {
    const { paper, type, size } = Object.fromEntries(new FormData(form));
    section.dataset.paper = paper;
    section.dataset.type = type;
    section.style.setProperty("--size", `${size}px`);
    again();
  };
  form.addEventListener("input", set);
  form.addEventListener("submit", event => event.preventDefault());
  section.classList.add("paged");
  set();
  new ResizeObserver(again).observe(text);
  document.fonts.ready.then(again);
}

{
  const section = document.querySelector(".sound"), audio = section.querySelector("audio"), button = section.querySelector(".play"), lines = [...section.querySelectorAll(".said span")], bars = section.querySelectorAll(".wave rect");
  const label = button.getAttribute("aria-label");
  const draw = () => {
    const now = lines.findLastIndex(line => +line.dataset.from <= audio.currentTime + .05), done = audio.currentTime / (audio.duration || 46.3);
    lines.forEach((line, n) => line.classList.toggle("now", n === now));
    bars.forEach((bar, n) => bar.classList.toggle("done", n / bars.length < done));
  };
  let frame = 0;
  const run = () => { draw(); frame = audio.paused ? 0 : requestAnimationFrame(run); };
  button.addEventListener("click", () => { if (audio.paused) audio.play().catch(() => { section.classList.add("mute"); }); else audio.pause(); });
  audio.addEventListener("play", () => { section.classList.add("plays"); button.setAttribute("aria-label", "Stop"); cancelAnimationFrame(frame); run(); });
  audio.addEventListener("pause", () => { section.classList.remove("plays"); button.setAttribute("aria-label", label); });
  audio.addEventListener("ended", () => { audio.currentTime = 0; draw(); });
}

{
  const section = document.querySelector(".manga"), leaves = section.querySelector(".leaves"), says = section.querySelector(".under p"), all = leaves.children.length;
  const [next, back] = section.querySelectorAll("[data-leaf]");
  const wide = () => leaves.firstElementChild.getBoundingClientRect().width;
  // How far it is scrolled is below zero here, because it begins on the right.
  const at = () => Math.round(-leaves.scrollLeft / wide()), seen = () => Math.max(1, Math.round(leaves.clientWidth / wide()));
  const show = () => {
    const first = at() + 1, last = Math.min(all, at() + seen());
    says.textContent = first === last ? `Page ${first} of ${all}` : `Pages ${first} and ${last} of ${all}`;
    next.disabled = last === all;
    back.disabled = first === 1;
  };
  const go = by => leaves.scrollBy({ left: -by * seen() * wide(), behavior: glide() });
  section.addEventListener("click", event => { const button = event.target.closest("[data-leaf]"); if (button) go(+button.dataset.leaf); });
  leaves.addEventListener("keydown", event => { const by = { ArrowLeft: 1, ArrowRight: -1 }[event.key]; if (by) { event.preventDefault(); go(by); } });
  leaves.addEventListener("scroll", show, { passive: true });
  section.querySelector("[name=order]").addEventListener("change", event => section.classList.toggle("ordered", event.target.checked));
  new ResizeObserver(show).observe(leaves);
}
