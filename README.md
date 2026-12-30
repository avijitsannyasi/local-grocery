# Rural Grocery

A mobile grocery app with delivery in minutes: the customer's shop and the shop owner's panel, in English and Bengali.

## Show it

Open `index.html` in Chrome or Edge. On a laptop you see the customer's phone and the shop's phone side by side.
It works without internet; the fonts and photos are in this folder.

- Customer: 98765 43210 (has past orders), or any other mobile number to sign up as someone new
- Shop panel: 98300 11111
- The login code appears on screen as a pretend SMS. Press "Use code".
- "Start the demo again" on `index.html` clears everything back to the sample data.

## How it is built

It is made for phones. On a wider screen it stays one phone-width column.

The delivery minutes come from each village's setting (Shop panel, More, Delivery areas). Outside opening hours (6 am to 11 pm)
the shop offers the next delivery slot instead, so present it during the day or change the hours in Shop settings.

Photos: Pexels, free to use without credit, and 12 from Wikimedia Commons that must stay credited (`customer/credits.html`).

Plain HTML, CSS and JavaScript. No build step and no server.

| File | What it holds |
|---|---|
| `assets/js/data.js` | Starting catalogue, villages, trucks, sample customers |
| `assets/js/store.js` | All data and shop rules: cart, stock, orders, chat, reports |
| `assets/js/ui.js`, `shared.js` | Page frame, product cards, dialogs, chat, receipt |
| `assets/js/customer.js`, `admin.js` | One function per page |
| `assets/js/i18n.js` | Bengali text |
| `assets/css/app.css` | The design |

To add a product for good, add a line in `data.js` and a square photo in `assets/images/products/`, then reset the demo.
Products added in the shop panel are kept only in that browser.

## Before real customers use it

This is a working demo, not a live service. All data stays in one browser, so two different phones do not see each other's orders,
and the login and prices are not protected. Going live needs a server with a database, real SMS codes and an owner login checked on the server.
The functions on `DB` in `store.js` list what that server has to do.
