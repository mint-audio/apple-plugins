# Apple's site and plugins

The site of Apple, the library you run yourself, and the place where servers get Apple's own plugins from: **https://mint-audio.github.io/apple-plugins/**

On the computer that runs Apple:

```sh
apple source add https://mint-audio.github.io/apple-plugins/
apple plugins install free-books
```

Or in Apple's Admin portal, under Plugins.

Apple is part of Apothecary. It has nothing to do with Apple Inc.

## Build it

It needs only Node.js 22:

```sh
node build.mjs SIGNED    # SIGNED is the folder that `apple source build` filled
node scripts/serve.mjs   # shows dist/ at http://127.0.0.1:8090/apple-plugins/
```

Everything is in `dist/` then: the pages, and beside them `apple-source.json` with its signature and packages. The build stops if the signature or a package isn't right, or if a permission has no sentence. It says which pictures are missing, and which plugins are on the site but not in the signed list, or the other way around.

Without a signed folder at hand, `node scripts/signed.mjs FOLDER` makes one with stand-ins. Never publish that.

## Publish it

What is in `dist/` is the whole site. Put it on the branch `gh-pages`, as it is, with its `.nojekyll`. Upload packages before the two `apple-source` files if you copy it anywhere else by hand.

## Change it

| | |
| --- | --- |
| `src/site.mjs` | the frame of every page, the addresses, and `OPEN` |
| `src/plugins.mjs` | what the site says about each plugin. Versions, sizes and permissions come from the signed list |
| `src/pages/` | the pages |
| `src/covers.mjs`, `src/manga.mjs`, `src/scenes.mjs`, `src/shelf.mjs` | what is drawn: covers, the manga, small scenes, the books on the shelf |
| `src/passage.mjs` | the page to read, and the lines of its recording |
| `src/credits.mjs` | where things are from. Whatever is added to the site is added there too |
| `site.css`, `site.js`, `start.js`, `developers.js` | the looks, and what moves |

**When Apple's repository opens,** set `OPEN` in `src/site.mjs` to `true`, and check `INSTALL` there. Then the site shows how to install Apple, and links to its guides. Until then it says that Apple can't be downloaded yet.

**Pictures of the app** go into `img/` as `home`, `book`, `reader`, `manga`, `listen`, `discover`, `admin` (1440 × 900) and `phone-home`, `phone-reader`, `phone-listen` (390 × 844 or twice that), each `.webp`. One that is missing is drawn by the build. Show only books in the public domain or under open licenses, and made-up people. Afterwards `node scripts/share.mjs` makes the picture that other sites show beside a link.

**The page for developers** opens with a password. What it shows is in `developers.json`, locked; without that file the page isn't built. To make it:

```sh
echo '{"password":"…","address":"https://…","key":"…"}' | node gate.mjs developers.json
```

The key is the one in that source's `apple-source.json`; the page shows it in the short form that Apple shows. The password is never on the site, and has to have 20 characters or more.

## Check it

```sh
node --test               # links, signatures, permissions, the gate
node scripts/walk.mjs     # uses the site in a real browser, at two sizes
node scripts/look.mjs OUT # pictures of every page, to look at
```

The last two need a checkout of Apple beside this one, in `../apple`, for its browser.

## Licenses

The site is under the [MIT license](LICENSE). The fonts Literata and Figtree are under the [SIL Open Font License](fonts/). The text and the recording of Frankenstein are in the public domain; [`src/credits.mjs`](src/credits.mjs) says where they are from.
