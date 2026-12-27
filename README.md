# Desktop + mobile build

A showcase page for a finished site: the same page shown twice, once in a desktop frame and once in a phone frame, with both moving as the page scrolls.

Built for the Darbhanga Jindal Stainless Steel &amp; Aluminium Works site. Live: https://doofasad.github.io/dual-frame-preview/

## What is here

```
index.html            the showcase page
assets/app.css        layout, frames, reflection, captions
assets/app.js         frame scaling, scroll sync, device menu
sites/shop/           a copy of the shop site, framed by the showcase
```

`sites/shop/` is a copy of https://monastainlessdarbhanga.vercel.app with two changes: it carries `noindex`, and the Vercel and Clarity analytics scripts are removed so the copy sends nothing. Everything else is the live page, byte for byte, including its photos, its Inter webfont and its English / हिंदी switch.

## How it works

- Each frame holds an iframe at a fixed design width (1440 x 900 desktop, 390 x 844 phone) and scales it down with a CSS transform, so the page inside lays out at its real width.
- Both iframes are same-origin, so the page scroll of the showcase can drive `scrollTop` inside them. Scroll position maps to the scroll distance of the scene, so both frames walk their page together and reach their own bottom at the same moment.
- The frames ignore the pointer, so the wheel always scrolls the showcase and both frames stay in step. Each frame has a link to open the framed page on its own.
- The reflection is `-webkit-box-reflect`; it drops out under `prefers-reduced-motion`.
- The device menu switches between both frames, desktop only, or mobile only.

## Using it for another site

1. Copy the built site into `sites/<name>/`.
2. Point the two `iframe src` values at `sites/<name>/index.html`.
3. Change the captions, the top pills and the footer to that site's real facts.

Keep the framed copy out of search results (`noindex`) so it does not compete with the live site.
