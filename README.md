# Meditation retreat reservation demo

A clickable concept demo of a retreat reservation page with a "no repeat in a row" rule, in Burmese and English.

- This is a proposal, not an official site of any center.
- All people in it are invented. Whatever a visitor types stays in that visitor's browser.
- Photos belong to the centers and are used for this proposal only. Please don't reuse them.

## Pages

- `/` opens the new 18 Mile website. Mrauk-U keeps its own link.
- `/18-mile/` and `/mrauk-u/` show one center only.
- `/18-mile-forest/` is the new 18 Mile website: `home.js` (home page), `radio.js` (Dhamma player), `reader.js` (page-turning books), `pages.js` (photo albums and yogi list), with its own sign-up page in `sign-up/`. `data.json` holds titles and addresses; talks, album photos and the life story load from the center's own servers. `books/` holds page pictures of the center's books. Listening and reading places stay in the visitor's browser. The yogi page asks the database for one matching record (made-up yogis for now). `new/` only forwards the earlier link.

`/18-mile/` and `/mrauk-u/` show "not open yet" unless the address carries the preview parameter. The new 18 Mile website is open without it; its sign-up pages say on every screen that they are a trial. That line goes away when `app.settings.trial_today` is set to null. No page is listed on search engines.

All sign-up pages load the same `app.js`, `townships.js` and `app.css`. After changing any of them, raise the `?v=` number in every `index.html` that loads them so browsers fetch the new copy.

`18-mile-forest/database/` holds the SQL behind 18 Mile's sign-up, office and yogi search (Supabase). Run file 1, then file 2 for the calendar and made-up yogis. `18-mile-forest/db.js` holds the address and public key. The other two sign-up pages still keep their sample data in the browser.

The 18 Mile site can be installed like an app. `sw.js` keeps the main page for use without internet and follows the `?v=` numbers in `index.html` by itself; sign-up always needs the internet (`offline.html`). `save.js` keeps talks and books a visitor chose on their device. Talks are saved through the Supabase function `talk` (`database/talk-function.ts`, with `database/3-talk-downloads.sql`), because the center's file server doesn't let other sites save its files. It stops at 4 GB a month for all visitors together.
