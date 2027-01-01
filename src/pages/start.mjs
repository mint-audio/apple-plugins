import { code, esc, icon } from "../html.mjs";
import { INSTALL, OPEN, DOCS, page } from "../site.mjs";
import { row } from "../shelf.mjs";
import { cover, jacket } from "../covers.mjs";
import { dots, pages } from "../manga.mjs";
import { heard, here, loud, parts, read } from "../passage.mjs";
import { picture } from "../pictures.mjs";
import { plugins } from "../plugins.mjs";

const hero = () => `<main id="main"><section class="hero"><div class="wrap intro"><h1>Every book you have, <br>on one shelf.</h1><div><p>Apple is a library you run yourself: books, audiobooks, comics, manga and magazines, and the place to read and hear them.</p><div class="row"><a class="btn" href="#read">Read a page</a><a class="btn quiet" href="plugins/">See the plugins</a></div></div></div>
<div class="shelf" role="img" aria-label="A shelf with books in many colors. One in the middle stands open and shows Apple: what you are reading, and shelves of covers.">
<div class="stack west">${row(["Gitanjali", "Leaves of Grass", "The Picture of Dorian Gray", "Walden", "The Count of Monte Cristo", "The Yellow Wallpaper", "Wuthering Heights", "The Wonderful Wizard of Oz", "Middlemarch", "The Time Machine", "Jane Eyre", "The Secret Garden", "Around the World in Eighty Days", "Crime and Punishment", "Alice’s Adventures in Wonderland"])}</div>
<div class="tome"><div class="right"><picture><source media="(max-width:700px)" srcset="${phone()}">${picture("", "home", "", { now: true })}</picture></div><div class="flap"><div class="front"><img src="img/apple.svg" alt="" width="200" height="200"></div><div class="back">${picture("", "home", "")}<p class="endpaper"><img src="img/apple.svg" alt="" width="64" height="64">This library<br>belongs to you.</p></div></div></div>
<div class="stack east">${row(["Moby-Dick", "The War of the Worlds", "Little Nemo in Slumberland", "Dracula", "Persuasion", "/The Hound of the Baskervilles", "My Bondage and My Freedom", "The Awakening", "Pride and Prejudice", "The Odyssey", "Treasure Island", "The Yellow Wallpaper", "Wuthering Heights", "The Count of Monte Cristo", "Gitanjali"])}</div>
</div></section>`;
const phone = () => /src="([^"]+)"/.exec(picture("", "phone-home", ""))[1];

const found = [
  { art: "frankenstein", files: ["Books/shelley_frankenstein (1).epub", "Audiobooks/Frankenstein/01.mp3 … 31.mp3"], title: "Frankenstein", by: "Mary Shelley", what: "Read and listen", note: "Text and sound of one book become one entry." },
  { art: "leagues", files: ["Downloads/verne-20000-leagues-FINAL.mobi"], title: "Twenty Thousand Leagues Under the Sea", by: "Jules Verne", what: "Read", note: "Title, author and cover come out of the file." },
  { art: "nemo", files: ["Comics/Little Nemo/Little Nemo 01.cbz", "Comics/Little Nemo/Little Nemo 02.cbz"], title: "Little Nemo in Slumberland", by: "Winsor McCay", what: "2 in the series", note: "A series stands in order." },
  { art: "strand", files: ["Magazines/The Strand/1891-01.pdf"], title: "The Strand Magazine, January 1891", by: "George Newnes", what: "Read", note: "Magazines have a shelf of their own." },
];
const folders = () => `<section class="folders"><div class="wrap"><div class="say"><h2>Point it at the folders you have</h2><p>Apple only reads them. It finds titles, authors, series, covers and chapters by itself, and writes, renames or deletes nothing in there.</p></div>
<ul class="found">${found.map(b => `<li><p class="files">${b.files.map(file => `<code>${esc(file)}</code>`).join("")}</p><span class="to">${icon.right}</span><div class="got">${cover(b.art)}<div><h3>${b.title}</h3><p>${b.by}</p><p class="what">${b.what}</p></div></div><p class="note">${b.note}</p></li>`).join("")}</ul>
<p class="formats"><b>It opens</b> EPUB, MOBI, AZW3, FB2 and TXT, PDF, CBZ, CBR, CB7, CBT and folders of pictures, M4B, M4A, MP3, FLAC, OGG and Opus. It opens no file with copy protection, and doesn’t remove any.</p>
<figure class="screen">${picture("", "admin", "The page for folders in Apple’s Admin portal")}<figcaption>You choose the folders in the Admin portal, and can add more at any time.</figcaption></figure></div></section>`;

const papers = [["day", "Day"], ["sepia", "Sepia"], ["dusk", "Dusk"], ["night", "Night"]];
const reading = () => `<section class="read" id="read" data-paper="day"><div class="wrap"><div class="say"><h2>Here, read a page</h2><p>This is what reading is about: the text, set the way you like it. Change the paper, the type and its size. Apple remembers that for you.</p></div>
<article class="sheet" aria-label="A page of Frankenstein by Mary Shelley"><p class="run"><span>Frankenstein</span><span>Mary Shelley, 1818</span></p><div class="text" tabindex="0" role="region" aria-label="Chapter 5 of Frankenstein. Turn the pages with the arrow keys." lang="en-GB"><h3>Chapter 5</h3>${read.map(text => `<p>${text}</p>`).join("")}<p class="on"><a href="#sound">The book goes on, in sound</a></p></div>
<div class="turn"><button type="button" class="round" data-turn="-1" aria-label="Page back">${icon.left}</button><p role="status"></p><button type="button" class="round" data-turn="1" aria-label="Next page">${icon.right}</button></div></article>
<form class="set" aria-label="How the page looks"><fieldset><legend>Paper</legend>${papers.map(([id, name], n) => `<label class="paper ${id}"><input type="radio" name="paper" value="${id}"${n ? "" : " checked"}><span>${name}</span></label>`).join("")}</fieldset><fieldset><legend>Type</legend>${[["literata", "Literata"], ["figtree", "Figtree"]].map(([id, name], n) => `<label class="type ${id}"><input type="radio" name="type" value="${id}"${n ? "" : " checked"}><span>${name}</span></label>`).join("")}</fieldset><label class="range">Size<input type="range" name="size" min="15" max="30" value="19"></label></form></div></section>`;

const all = parts.reduce((sum, part) => sum + part, 0), until = parts.slice(0, here[0]).reduce((sum, part) => sum + part, 0) + here[1];
const sound = () => `<section class="sound" id="sound"><div class="wrap"><div class="say"><h2>And hear how it goes on</h2><p>If you have a book as text and as sound, Apple keeps them together. Read at home, listen in the car, and go on about where you were, in either.</p></div>
<div class="goes"><p class="last" aria-hidden="true">the miserable monster whom I had created.</p><svg class="wave" viewBox="0 0 ${loud.length * 6} 100" preserveAspectRatio="none" aria-hidden="true">${loud.map((h, n) => `<rect x="${n * 6}" y="${50 - Math.max(3, h * h / 210)}" width="3.4" height="${(Math.max(3, h * h / 210) * 2).toFixed(1)}" rx="1.7"/>`).join("")}</svg></div>
<div class="player"><button type="button" class="play" aria-label="Hear how the page goes on">${icon.play}</button><p class="said">${heard.map(([from, text], n) => `<span data-from="${from}"${n ? "" : ' class="now"'}>${text}</span>`).join(" ")}</p><audio src="sound/frankenstein.mp3" preload="none"></audio></div>
<div class="whole"><p><b>You are here.</b> Chapter 5, after 3 minutes and 37 seconds, of 9 hours and 12 minutes.</p><div class="line" aria-hidden="true">${parts.map((part, n) => `<i style="flex-grow:${part}"${n < here[0] ? ' class="done"' : ""}></i>`).join("")}<b style="left:${(until / all * 100).toFixed(2)}%"></b></div><p class="note">Read by Mark F. Smith for LibriVox.</p></div>
<figure class="screen">${picture("", "listen", "An audiobook in Apple, with its chapters and the player along the bottom")}<figcaption>Chapters, speed and a sleep timer are there too.</figcaption></figure></div></section>`;

const manga = () => `<section class="manga" id="manga"><div class="wrap"><div class="say"><h2>Manga begins on the right</h2><p>So do its double pages, and turning goes the other way around. Tell Apple once which folder holds your manga. Other comics go from left to right, and long strips just scroll.</p></div></div>
<div class="viewer"><div class="leaves" dir="rtl" tabindex="0" role="region" aria-label="The Crow and the Apple, a manga of four pages. It is read from right to left: the left arrow key goes on.">${pages.join("")}</div>
<div class="wrap under"><button type="button" class="round" data-leaf="1" aria-label="Go on, to the left">${icon.left}</button><p role="status">Go on to the left</p><button type="button" class="round" data-leaf="-1" aria-label="Back, to the right">${icon.right}</button><label class="switch"><input type="checkbox" name="order">Show the order</label></div></div>${dots}</section>`;

const along = () => `<section class="along"><div class="wrap two"><div class="say"><h2>Take a few with you</h2><p>All of it works on a phone, in its browser. Keep a book there, and it opens without a connection: on the train, on a plane, at the lake. Your place comes along when you are back.</p></div>
<div class="phones">${row(["Persuasion", "The Time Machine"])}${picture("", "phone-home", "Apple’s home page on a phone", { css: "phone" })}${row(["Alice’s Adventures in Wonderland"])}${picture("", "phone-reader", "A page of a book on a phone", { css: "phone" })}${row(["Dracula"])}${picture("", "phone-listen", "An audiobook on a phone", { css: "phone" })}${row(["/The Yellow Wallpaper"])}</div></div></section>`;

const more = () => `<section class="more"><div class="wrap"><div class="say"><h2>Plugins bring the rest</h2><p>A new Apple has only your own books in it, and works without a single plugin. Each one you add can do one thing more: bring books, explain words, or change how it all looks.</p></div></div>
<div class="front-row"><ul>${plugins.map(p => `<li><a href="plugins/${p.id}/"><span class="object">${jacket(p.id, p.name)}</span><b>${esc(p.name)}</b><span>${esc(p.short)}</span></a></li>`).join("")}</ul></div><div class="wrap"><a class="btn quiet" href="plugins/">All plugins</a></div></section>`;

const facts = [
  ["Your files stay as they are", "Apple reads your folders and never writes in them. What it knows about your books is kept in a file of its own."],
  ["Only people you let in", "You invite them with a link that works once. Somebody who isn’t signed in sees nothing of anybody’s library."],
  ["To each their own", "Places, ratings, highlights and notes belong to the person who made them."],
  ["No account with us", "Apple runs on your computer. We don’t know who uses it, or what they read."],
];
const yours = () => `<section class="yours"><div class="wrap two"><div class="plate"><svg viewBox="0 0 320 420" aria-hidden="true" preserveAspectRatio="none"><path fill="none" stroke="currentColor" stroke-width="6" d="M8 8h304v404H8z"/><path fill="none" stroke="currentColor" stroke-width="1.5" d="M18 18h284v384H18z"/></svg><div class="rays" aria-hidden="true"><img src="img/apple.svg" alt="" width="128" height="128" loading="lazy"></div><label for="owner">This library belongs to</label><input id="owner" type="text" maxlength="24" placeholder="your name" autocomplete="off" spellcheck="false"></div>
<div><h2>Yours, and nobody else’s</h2><dl>${facts.map(([what, how]) => `<div><dt>${what}</dt><dd>${how}</dd></div>`).join("")}</dl></div></div></section>`;

const install = () => `<section class="install" id="install"><div class="wrap two"><h2>${OPEN ? "Put up your shelf" : "Not for everybody yet"}</h2><div>${OPEN ? `<p>Apple runs on Linux, or on Windows with WSL 2. Run this on the computer that should keep your library, with the address where people will open it.</p>${code(INSTALL)}<p class="note"><a href="${DOCS}/deploy.md">More about it</a>, and about updates, is in the guide.</p>` : `<p>You can’t download Apple today. We are still working on it, and its code is in a private repository for now.</p><p>When it opens, this is where the commands will be. Until then you can read the page above to its end, and look at the <a href="plugins/">plugins</a>.</p>`}</div></div></section></main>`;

export const start = gate => page({
  up: "", at: "", field: "#d92638", gate, scripts: ["start.js"], title: "Apple: a library you run yourself",
  about: "Books, audiobooks, comics, manga and magazines on a shelf of your own, and the place to read and hear them. Part of Apothecary.",
  body: [hero, folders, reading, sound, manga, along, more, yours, install].map(make => make()).join("\n"),
});
