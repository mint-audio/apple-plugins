// The books on the shelves: all in the public domain, each as thick as it is long.
// `words` are thousands, `last` is a last name of more than one word, `look` is how its spine is made, `tall` is how high it stands (0 to 1).
import { esc } from "./html.mjs";

export const books = [
  { title: "Middlemarch", by: "George Eliot", year: 1871, words: 316, tall: .86, look: "bands", back: "#1f4d3a", ink: "#f3e3b3" },
  { title: "The Time Machine", by: "H. G. Wells", year: 1895, words: 32, tall: .7, look: "plain", back: "#f4a024", ink: "#1b1405" },
  { title: "Jane Eyre", by: "Charlotte Brontë", year: 1847, words: 187, tall: .78, look: "label", back: "#3a2a66", ink: "#fff", tag: "#f0c9d6", tagInk: "#3a2a66" },
  { title: "The Secret Garden", by: "Frances Hodgson Burnett", year: 1911, words: 80, tall: .92, look: "split", back: "#3f9d5a", ink: "#08210f", tag: "#f6f1e7", tagInk: "#173f24" },
  { title: "Around the World in Eighty Days", by: "Jules Verne", year: 1872, words: 63, tall: .84, look: "plain", back: "#f6efe2", ink: "#b3202f" },
  { title: "Crime and Punishment", by: "Fyodor Dostoevsky", year: 1866, words: 203, tall: .96, look: "block", back: "#14161c", ink: "#f5f2ec", tag: "#ff9a3c" },
  { title: "Alice’s Adventures in Wonderland", by: "Lewis Carroll", year: 1865, words: 27, tall: .8, look: "plain", back: "#5db7e8", ink: "#0b2233" },
  { title: "Wuthering Heights", by: "Emily Brontë", year: 1847, words: 116, tall: .74, look: "bands", back: "#5a3b70", ink: "#f4e7ff" },
  { title: "Treasure Island", by: "Robert Louis Stevenson", year: 1883, words: 67, tall: .9, look: "label", back: "#c98a2b", ink: "#1d1202", tag: "#1d1202", tagInk: "#ffe2a6" },
  { title: "The War of the Worlds", by: "H. G. Wells", year: 1898, words: 60, tall: .7, look: "block", back: "#0f6f6a", ink: "#e9fffb", tag: "#ffe14d" },
  { title: "Moby-Dick", by: "Herman Melville", year: 1851, words: 209, tall: 1, look: "split", back: "#153a73", ink: "#fff", tag: "#f6f1e7", tagInk: "#153a73" },
  { title: "Little Nemo in Slumberland", by: "Winsor McCay", year: 1905, words: 14, tall: 1.12, look: "plain", back: "#f7c6d4", ink: "#3c1030" },
  { title: "Dracula", by: "Bram Stoker", year: 1897, words: 160, tall: .88, look: "block", back: "#17100f", ink: "#fff3ee", tag: "#ff5a4d" },
  { title: "Persuasion", by: "Jane Austen", year: 1817, words: 83, tall: .76, look: "bands", back: "#8fc6b4", ink: "#0c2b22" },
  { title: "The Hound of the Baskervilles", by: "Arthur Conan Doyle", year: 1902, words: 59, tall: .9, look: "label", back: "#4a5a1f", ink: "#fff", tag: "#f2e9c8", tagInk: "#333f12" },
  { title: "The Yellow Wallpaper", by: "Charlotte Perkins Gilman", year: 1892, words: 6, tall: .72, look: "plain", back: "#ffd53e", ink: "#2b2102" },
  { title: "The Souls of Black Folk", by: "W. E. B. Du Bois", last: "Du Bois", year: 1903, words: 71, tall: .84, look: "split", back: "#2b2b33", ink: "#fff", tag: "#8a3ffc", tagInk: "#fff" },
  { title: "The Count of Monte Cristo", by: "Alexandre Dumas", year: 1844, words: 464, tall: .94, look: "bands", back: "#1d57c9", ink: "#fff4d1" },
  { title: "The Wonderful Wizard of Oz", by: "L. Frank Baum", year: 1900, words: 39, tall: .82, look: "plain", back: "#2fa86b", ink: "#04220f" },
  { title: "A Room with a View", by: "E. M. Forster", year: 1908, words: 67, tall: .74, look: "label", back: "#f08f6a", ink: "#2b0f05", tag: "#fff5ee", tagInk: "#7a2e12" },
  { title: "Walden", by: "Henry David Thoreau", year: 1854, words: 114, tall: .8, look: "block", back: "#e9e2d0", ink: "#1f2a1a", tag: "#4e8b46" },
  { title: "Gitanjali", by: "Rabindranath Tagore", year: 1912, words: 17, tall: .68, look: "plain", back: "#d8467e", ink: "#fff" },
  { title: "Pride and Prejudice", by: "Jane Austen", year: 1813, words: 122, tall: .88, look: "split", back: "#f2b8c6", ink: "#47101f", tag: "#47101f", tagInk: "#ffe3ea" },
  { title: "Leaves of Grass", by: "Walt Whitman", year: 1855, words: 123, tall: .98, look: "bands", back: "#0d5c50", ink: "#d9f7c9" },
  { title: "The Picture of Dorian Gray", by: "Oscar Wilde", year: 1890, words: 79, tall: .78, look: "label", back: "#7a4bd1", ink: "#fff", tag: "#17102b", tagInk: "#f6d267" },
  { title: "The Odyssey", by: "Homer", year: null, words: 118, tall: .92, look: "block", back: "#2277c4", ink: "#fff", tag: "#f6f1e7" },
];

/** Drawn for a shelf on which the tallest usual book has 400 units; `--k` in site.css says how large a unit is. */
function spine(b, css = "") {
  const wide = Math.round(18 + Math.sqrt(b.words) * 2.9), all = b.tall * 400, split = b.look === "split", high = split ? all * .7 - 30 : all - (b.look === "plain" ? 30 : 64);
  const size = Math.min(26, Math.max(13, wide * .5)), small = Math.min(14, size * .8);
  const title = b.title.length * size * .53;
  // The whole name if there is room, or the last one, as on real spines.
  const by = [b.by, b.last ?? b.by.split(" ").at(-1)].find(name => split ? name.length * small * .56 < all * .3 - 24 : title + name.length * small * .56 + 16 < high) ?? "";
  const fit = Math.min(size, high / b.title.length / .53);
  const more = `${b.tag ? `;--g:${b.tag}` : ""}${b.tagInk ? `;--j:${b.tagInk}` : ""}`;
  return `<span class="spine ${b.look}${css}" style="--w:${wide};--t:${Math.round(b.tall * 400)};--f:${fit.toFixed(1)};--s:${small.toFixed(1)};--b:${b.back};--i:${b.ink}${more}"><b>${esc(b.title)}</b>${by ? `<i>${esc(by)}</i>` : ""}</span>`;
}

const named = title => books.find(book => book.title === title);
/** Books side by side, by their titles. One that begins with "/" leans against the one before it. */
export const row = titles => titles.map(title => title[0] === "/" ? spine(named(title.slice(1)), " leans") : spine(named(title))).join("");
