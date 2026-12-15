# TRY! N5 — interactive textbook

Interactive pages for the textbook *TRY! 日本語能力試験 N5* (used with the publisher's permission).

- `index.html` + `style.css` + `core.js` (furigana, romaji, audio, storage) + `app.js` (renderer)
- `data/toc.js` — chapter list (`ready:true` = built); `data/chN.js` — chapter content
- `img/chN/*.png` — pictures cut from the scans; `audio/tNN.mp3` — CD tracks
- Japanese text: `漢字（かな）` gives furigana; spaces between phrases as in the book (romaji depends on them)
- Chapter 1 uses `parts/quiz1/quiz2/say`; chapters 2+ use `blocks` (dialogue / grammar / review) and practice kinds `pick`, `order`, `ox`, `free`
- Built: all 9 chapters (book pp. 14–119). New chapter: add `data/chN.js`, load it in `index.html`, set `ready:true`.
- Review listening items: `imgs` (picture options, `tall:1` for big ones), `pic` (one picture above numbered buttons), no `track` = a reading question; `explain` shows after answering.
- Table cells starting with `*` are highlighted. After changing CSS/JS, bump `?v=N` in `index.html` so browsers reload.
- `menu.js` — hides/opens the left panel (drawer at 860px and below); slim top bar with Furi / Romaji / EN that slides away while scrolling down. Switching keeps the line being read in place.
- `sync.js` — shared progress in Firestore, only with a personal link `?u=<code>` (document `students/<code>__tryn5`, map `d`: `s:` finished sections, `k:` learned items, `a:` answers, `day:` activity). The same file is used in the `japanese` repo.
