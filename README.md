# Meditation retreat reservation demo

A clickable concept demo of a retreat reservation page with a "no repeat in a row" rule, in Burmese and English.

- This is a proposal, not an official site of any center.
- All people in it are invented. Whatever a visitor types stays in that visitor's browser.
- Photos belong to the centers and are used for this proposal only. Please don't reuse them.

## Pages

- `/` has a menu to switch between the two centers.
- `/18-mile/` and `/mrauk-u/` show one center only.
- `/18-mile-forest/` is the proposed full website for 18 Mile, with its own sign-up page in `sign-up/`. `data.json` holds only titles and addresses; talks, books, photos and the life story load from the center's own servers. The yogi page reads the center's register live and shows one matching record; no yogi data is stored here.

The pages show "not open yet" unless the address carries the preview parameter, so real yogis can't mistake the trial for a working sign-up. Nothing is sent anywhere yet.

All sign-up pages load the same `app.js`, `townships.js` and `app.css`. After changing any of them, raise the `?v=` number in every `index.html` that loads them so browsers fetch the new copy.

Redesign in progress: `18-mile-forest/new/` is the new home page (own words, photos and logo colors of the center, plus the Dhamma player in `radio.js` and the book reader in `reader.js`; listening and reading places stay in the visitor's browser). `new/books/` holds page pictures of two sample books. Links to pages not redone yet go to `18-mile-forest/`.
