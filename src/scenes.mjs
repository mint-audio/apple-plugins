// Small pictures of what a plugin does, made of text, so that they are sharp, quick and can be read aloud.
import { icon } from "./html.mjs";
import { cover } from "./covers.mjs";
import { row } from "./shelf.mjs";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** How much was read on a day of the example, 0 to 4: more in winter and on weekends. */
const day = n => { const x = Math.sin(n * 78.233) * 43758.5453, chance = x - Math.floor(x), winter = Math.cos(n / 365 * 2 * Math.PI) * .18, weekend = n % 7 > 4 ? .22 : 0; return Math.max(0, Math.min(4, Math.floor((chance + winter + weekend - .22) * 5))); };
const read = Array.from({ length: 365 }, (_, n) => day(n)).filter(Boolean).length;
/** The books that somebody finished in the example, in that order. */
const finished = ["Jane Eyre", "The Time Machine", "Middlemarch", "Gitanjali", "Dracula", "The Awakening", "Walden", "The Odyssey", "Treasure Island", "The Secret Garden", "Persuasion", "The War of the Worlds", "Leaves of Grass", "Wuthering Heights"];
// The looks of the plugin itself: ground, accent, paper, ink and face, as in its plugin.json.
const mono = "ui-monospace,Menlo,Consolas,monospace";
const papers = [
  ["Letterpress", "#f6efe1", "#9c2a1f", "#f8f1e3", "#2a1e17", "var(--book)"], ["Sea fog", "#eef3f4", "#1b6b80", "#f3f7f7", "#1b2c33", "var(--face)"], ["Typewriter", "#f4f4f1", "#1c1c1a", "#f7f7f4", "#1f1f1d", mono],
  ["Bindery", "#0f1f19", "#d9a441", "#14251e", "#e4dcc9", "var(--book)"], ["Inkwell", "#0d1426", "#8fb4ff", "#101829", "#d5dbea", "var(--face)"], ["Lamplight", "#211710", "#ffab5c", "#281c13", "#ecd6b8", "Georgia,serif"],
];

const scenes = {
  details: `<div class="was"><span class="blank" aria-hidden="true">?</span><div><p class="name">Twenty Thousand Leagues Under the Sea</p><p>Jules Verne</p></div></div><span class="to down">${icon.right}</span><div class="is">${cover("leagues")}<div><p class="name">Twenty Thousand Leagues Under the Sea</p><p>Jules Verne, 1870</p><p>Extraordinary Voyages, 6</p><p>Science fiction, Adventure</p><p>A scientist, his servant and a harpooner hunt a sea monster, and find out that it is made of iron.</p></div></div>`,
  dictionary: `<div class="passage"><p>At length <mark>lassitude</mark> succeeded to the tumult I had before endured, and I threw myself on the bed in my clothes.</p><div class="means"><p class="word"><b>lassitude</b> <i>noun</i></p><p>A tiredness of body or mind that leaves no wish to do anything.</p></div></div>`,
  year: `<div class="calendar"><div class="shelved"><p class="sum"><b>${finished.length}</b> books finished,<br><b>${read}</b> days with a book</p><div class="stack" role="img" aria-label="The ${finished.length} books on a shelf, from ${finished[0]} to ${finished.at(-1)}">${row(finished)}</div></div><div class="days" role="img" aria-label="A calendar of the year. Most days have some reading, more of it in winter and on weekends.">${Array.from({ length: 371 }, (_, n) => `<i class="d${n > 364 ? "" : day(n)}"></i>`).join("")}</div><p class="months" aria-hidden="true">${months.map(name => `<span>${name}</span>`).join("")}</p><p class="note">An example</p></div>`,
  papers: `<div class="papers">${papers.map(([name, ground, accent, paper, ink, face]) => `<div style="background:${ground};color:${ink};font-family:${face}"><b><i style="background:${accent}"></i>${name}</b><p style="background:${paper}">It was on a dreary night of November that I beheld the accomplishment of my toils.</p></div>`).join("")}</div>`,
  shelves: `<div class="csv"><p><code>Jane Eyre, Charlotte Brontë, 5, read, 2026/02/14</code><code>Walden, Henry David Thoreau, , to-read,</code><code>Dracula, Bram Stoker, 4, read, 2026/10/31</code></p><span class="to down">${icon.right}</span><dl><dt>Finished</dt><dd>Jane Eyre <span aria-label="5 of 5 stars">★★★★★</span></dd><dd>Dracula <span aria-label="4 of 5 stars">★★★★☆</span></dd><dt>Want to read</dt><dd>Walden</dd></dl></div>`,
};
export const scene = id => `<div class="scene as-${id}">${scenes[id]}</div>`;
