// Small pictures of what a plugin does, made of text, so that they are sharp, quick and can be read aloud.
import { icon } from "./html.mjs";
import { cover } from "./covers.mjs";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** How much was read on a day of the example, 0 to 4: more in winter and on weekends. */
const day = n => { const x = Math.sin(n * 78.233) * 43758.5453, chance = x - Math.floor(x), winter = Math.cos(n / 365 * 2 * Math.PI) * .18, weekend = n % 7 > 4 ? .22 : 0; return Math.max(0, Math.min(4, Math.floor((chance + winter + weekend - .22) * 5))); };
const read = Array.from({ length: 365 }, (_, n) => day(n)).filter(Boolean).length;
const papers = [["Day", "#fbf4f2", "#21161a", "var(--book)"], ["Sepia", "#efdfc4", "#3b2a17", "var(--book)"], ["Typewriter", "#f2f2ee", "#1b1b1b", "ui-monospace,Menlo,Consolas,monospace"], ["Forest", "#16261d", "#dcebd9", "var(--book)"], ["Deep sea", "#0c2237", "#d3e6f7", "var(--face)"], ["Night", "#120c0d", "#cdbdbb", "var(--book)"]];

const scenes = {
  details: `<div class="was"><span class="blank" aria-hidden="true">?</span><div><p class="name">Twenty Thousand Leagues Under the Sea</p><p>Jules Verne</p></div></div><span class="to down">${icon.right}</span><div class="is">${cover("leagues")}<div><p class="name">Twenty Thousand Leagues Under the Sea</p><p>Jules Verne, 1870</p><p>Extraordinary Voyages, 6</p><p>Science fiction, Adventure</p><p>A scientist, his servant and a harpooner hunt a sea monster, and find out that it is made of iron.</p></div></div>`,
  dictionary: `<div class="passage"><p>At length <mark>lassitude</mark> succeeded to the tumult I had before endured, and I threw myself on the bed in my clothes.</p><div class="means"><p class="word"><b>lassitude</b> <i>noun</i></p><p>A tiredness of body or mind that leaves no wish to do anything.</p></div></div>`,
  year: `<div class="calendar"><p class="sum"><b>31</b> books finished, <b>${read}</b> days with a book</p><div class="days" role="img" aria-label="A calendar of an example year. Most days have some reading, more of it in winter and on weekends.">${Array.from({ length: 371 }, (_, n) => `<i class="d${n > 364 ? "" : day(n)}"></i>`).join("")}</div><p class="months" aria-hidden="true">${months.map(name => `<span>${name}</span>`).join("")}</p><p class="note">An example</p></div>`,
  papers: `<div class="papers">${papers.map(([name, paper, ink, face]) => `<div style="background:${paper};color:${ink};font-family:${face}"><b>${name}</b><p>It was on a dreary night of November that I beheld the accomplishment of my toils.</p></div>`).join("")}</div>`,
  shelves: `<div class="csv"><p><code>Jane Eyre, Charlotte Brontë, 5, read, 2026-02-14</code><code>Walden, Henry David Thoreau, , to-read,</code><code>Dracula, Bram Stoker, 4, read, 2026-10-31</code></p><span class="to down">${icon.right}</span><dl><dt>Finished</dt><dd>Jane Eyre <span aria-label="5 of 5 stars">★★★★★</span></dd><dd>Dracula <span aria-label="4 of 5 stars">★★★★☆</span></dd><dt>Want to read</dt><dd>Walden</dd></dl></div>`,
};
export const scene = id => `<div class="scene as-${id}">${scenes[id]}</div>`;
