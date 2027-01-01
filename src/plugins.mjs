// What the site says about each plugin. Versions, sizes and permissions come from the signed list.
// `picture` is one of the app's pictures, `scene` one that src/scenes.mjs draws.
export const plugins = [
  {
    id: "free-books", name: "Free books", picture: "discover", for: "books",
    short: "More than 70,000 books that belong to everybody.",
    text: "The whole of Project Gutenberg, on shelves in Discover and in the search beside your own. It also shows what is new at Standard Ebooks, and leads you there.",
    gets: [
      ["Shelves to walk along", "Classics, crime, adventure, poetry, books for children, and what is new."],
      ["In the languages you read", "English at first. Set others, or all of them."],
      ["Each keeps its source and license", "You find both at the very bottom of the book’s page."],
    ],
  },
  {
    id: "free-audiobooks", name: "Free audiobooks", picture: "listen", for: "audiobooks sound",
    short: "Books read aloud by volunteers, chapter by chapter.",
    text: "The volunteers of LibriVox have read more than 20,000 books and given the recordings to everybody. Find one, and it plays with chapters, speed and a sleep timer.",
    gets: [
      ["With every chapter", "In order and with its name, so you find your way back."],
      ["Next to the text", "If you have the book as text too, both become one entry."],
      ["Small files or better sound", "You choose in its settings, and the languages too."],
    ],
  },
  {
    id: "free-comics", name: "Free comics and manga", picture: "manga", for: "comics manga japanese pepper carrot black jack little nemo hokusai",
    short: "Pepper&Carrot, Give My Regards to Black Jack, Little Nemo, and Hokusai’s sketches.",
    text: "Comics that everybody may read and pass on: a young witch and her cat, a young doctor in thirteen volumes of manga, Little Nemo’s dreams, and what Hokusai saw.",
    gets: [
      ["Manga, from right to left", "Shuho Sato gave Give My Regards to Black Jack free in 2012. All thirteen volumes are here, in English and in Japanese."],
      ["In your language", "Pepper&Carrot has been translated into many. What hasn’t comes in English."],
      ["Credit where it is due", "Each comes from where its makers or keepers offer it, and says who drew it and under which license."],
    ],
  },
  {
    id: "book-details", name: "Book details", scene: "details", for: "covers descriptions series genres open library metadata",
    short: "Fills in covers, descriptions, series and genres that your files don’t have.",
    text: "Many files know their title and their author, and little more. This looks up the rest in Open Library and fills the gaps.",
    gets: [
      ["Only when it is sure", "Title and author have to fit, or the ISBN. Otherwise the gap stays a gap."],
      ["Yours always wins", "What you wrote yourself stays as you wrote it."],
      ["The file stays as it is", "Apple keeps the details beside it, not in it."],
    ],
  },
  {
    id: "dictionary", name: "Dictionary", scene: "dictionary", for: "words language look up wiktionary meaning",
    short: "Select a word while you read, and see what it means.",
    text: "Old books are full of words that nobody uses any more. Select one, choose “Look up”, and go on reading.",
    gets: [
      ["Words of very many languages", "Wiktionary knows them. Its explanations are in English."],
      ["It finds the word behind the word", "For “houses” you also see what a house is."],
      ["It sees only what you select", "The word goes to Wiktionary, and nothing else of the book."],
    ],
  },
  {
    id: "reading-year", name: "Your reading year", scene: "year", for: "statistics calendar shelf hours days",
    short: "Your days, your hours, and every book you finished as a spine on a shelf.",
    text: "A page of your own that fills up as you read: the days, the hours, and a spine for every book you finished. It always shows the last twelve months.",
    gets: [
      ["A card on Home", "It says how many books you finished, and how many days in a row you have read. It opens the whole page."],
      ["For your eyes only", "Everybody sees their own year and no one else’s."],
      ["It stays at home", "All of it is counted on your server."],
    ],
  },
  {
    id: "paper-and-ink", name: "Paper and ink", scene: "papers", for: "themes colors night dark letterpress typewriter",
    short: "Six more looks for Apple and its readers: three by day, three by night.",
    text: "Some like it warm, some like it dark, and some want it as plain as a typewritten page. Here are six more looks, and everybody picks their own.",
    gets: [
      ["For the whole app, and for the page", "Each has colors for Apple, and a paper and an ink for the readers."],
      ["Always easy to read", "Apple takes no look whose text is too pale for its ground."],
      ["No program at all", "It is only a list of colors, so nothing in it runs."],
    ],
  },
  {
    id: "bring-your-shelves", name: "Bring your shelves", scene: "shelves", for: "import move lists goodreads storygraph csv",
    short: "Moves your shelves, ratings and reviews here from Goodreads or StoryGraph.",
    text: "You may have kept a list of your books on Goodreads or StoryGraph for years. Both let you take it along as a file. Give it to Apple, and your shelves are here.",
    gets: [
      ["More than three shelves", "Want to read, reading and finished, with ratings, reviews and dates. Shelves and tags of your own become collections."],
      ["It tells you what is missing", "Books that aren’t in your library are listed by name."],
      ["Nothing goes back", "It reads the file, and changes nothing at the other end."],
    ],
  },
  {
    id: "orchard", name: "Orchard", scene: "orchard", for: "trees garden apples highlights seasons weather game example developers",
    short: "Every book you finish grows into a tree, and what you highlight hangs on it as apples.",
    text: "Finish a book, and its tree is planted. Every day on which you read waters your trees, until they are in bloom in the colors of their covers. Outside it rains now and then, and the seasons change.",
    gets: [
      ["No two trees are alike", "Each grows from its book: its shape, its colors, and a thicker trunk if the book is a heavy one. Tap it, and it leads you back to the book."],
      ["A few things to find", "Plant a sentence, carve words into a tree, shake down an apple, or gather the books in bloom in a collection."],
      ["For those who write plugins", "It uses everything that a plugin for Apple can do, with a list that ticks itself when a part has really worked."],
    ],
  },
];
