# Storefront Enhancements

Small features added to an existing store theme without changing the platform.

**Okan Karakoç** · [LinkedIn](https://www.linkedin.com/in/okankarakoc/) · [All projects](https://github.com/okankrkc/commerce-toolkit)

**[Open the live demo](https://okankrkc.github.io/storefront-enhancements/demo/)**

![Info drawer with loyalty points](screenshots/info-drawer.png)

## Why it exists

Delivery, care and loyalty information was hidden in tabs at the bottom of the product page. On long pages the add-to-cart button scrolled out of sight. The store platform could not be changed, so everything had to be added on top of the theme.

## What I built

- **Info buttons and side drawer** for delivery, loyalty points, care and certificates, with a WhatsApp shortcut
- **Sticky add-to-cart bar** on desktop
- **One add-on rule** that limits a small extra to one per product page
- **Snow effect** for the season, which turns itself off on a set date

![Add-on limit after one sticker was added](screenshots/one-addon.png)

![Sticky add-to-cart bar](screenshots/sticky-bar.png)

## What changed along the way

I asked whether the buttons would slow the page. The script was then split: only the buttons load at once, and the drawer is built on the first click. The add-on rule also failed at first, because the platform reported every add-on with the same product number. It now counts the items in the cart instead.

## Limits and next steps

- **Tied to one theme.** The selectors match a specific store platform and need changes elsewhere.
- **Known issue.** This version can show the full price in the sticky bar when a product is discounted. It was fixed later in the live store.
- **The limit is only on the page.** The rule should also exist on the server.

## Türkçe hikâye

Teslimat, yıkama ve puan bilgileri sayfanın altında gizliydi, aşağı inince sepete ekle butonu kayboluyordu. Platformu değiştiremediğimiz için özellikler temanın üzerine eklendi. "Bu butonlar sayfayı yavaşlatır mı?" sorusu üzerine panel yalnızca ilk tıklamada yüklenecek hale geldi.

## Technical notes

Files are in `src/`. The demo imitates the store's cart. Serve the repository root and open `demo/`.

Built in December 2026.

## About this repository

- Brand names, credentials and business data have been removed. Products, prices and people are fictional, and product photos are replaced with drawings.
- Interface text and code comments are in Turkish, as in the original.
- I defined the need, the rules and the priorities, reviewed each version and made the decisions. Code and visuals were developed with Claude (AI).
- No license is granted yet. Please contact me before reusing the code.
