// Everything on the site works without this: it only adds the copy buttons and the search.
document.documentElement.classList.add("js");
document.addEventListener("click", async event => {
  const button = event.target.closest(".code button");
  if (!button) return;
  const code = button.parentElement.querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(code);
    button.textContent = "Selected, now copy it";
  }
  setTimeout(() => { button.textContent = "Copy"; }, 2500);
});
const find = document.querySelector("#find");
find?.addEventListener("input", () => {
  const wanted = find.value.trim().toLowerCase().split(/\s+/);
  let shown = 0;
  for (const item of document.querySelectorAll(".list li")) {
    const text = `${item.textContent} ${item.dataset.words}`.toLowerCase();
    item.hidden = !wanted.every(word => text.includes(word));
    shown += !item.hidden;
  }
  document.querySelector("#none").hidden = shown > 0;
});
