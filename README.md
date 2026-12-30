# Meditation retreat reservation demo

A clickable concept demo of a retreat reservation page with a "no repeat in a row" rule, in Burmese and English.

- This is a proposal, not an official site of any center.
- All people in it are invented. Whatever a visitor types stays in that visitor's browser.
- Photos belong to the centers and are used for this proposal only. Please don't reuse them.

## Pages

- `/` has a menu to switch between the two centers.
- `/18-mile/` and `/mrauk-u/` show one center only.

The pages show "not open yet" unless the address carries the preview parameter, so real yogis can't mistake the trial for a working sign-up. Nothing is sent anywhere yet.

All three load the same `app.js`, `townships.js` and `app.css`. After changing any of them, raise the `?v=` number in the three `index.html` files so browsers fetch the new copy.
