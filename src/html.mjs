export const esc = text => String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const code = text => `<div class="code"><pre tabindex="0"><code>${esc(text)}</code></pre><button type="button">Copy</button></div>`;

const stroke = path => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
export const icon = {
  play: `<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8a1 1 0 0 0-1.5.9Z"/></svg>`,
  left: stroke("M19 12H5m6-6-6 6 6 6"),
  right: stroke("M5 12h14m-6-6 6 6-6 6"),
};
