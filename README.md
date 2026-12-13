# TRY! N5 — interactive textbook

Interactive pages for the textbook *TRY! 日本語能力試験 N5* (used with the publisher's permission).

- `index.html` + `style.css` + `core.js` (furigana, romaji, audio, storage) + `app.js` (renderer)
- `data/toc.js` — chapter list (`ready:true` = built); `data/chN.js` — chapter content
- `img/chN/*.png` — pictures cut from the scans; `audio/tNN.mp3` — CD tracks
- Japanese text: `漢字（かな）` gives furigana; spaces between phrases as in the book (romaji depends on them)
- Chapter 1 uses `parts/quiz1/quiz2/say`; chapters 2+ use `blocks` (dialogue / grammar / review) and practice kinds `pick`, `order`, `ox`, `free`
- Built: chapters 1–3 (book pp. 14–50). Next chapters: add `data/chN.js`, load it in `index.html`, set `ready:true`.
