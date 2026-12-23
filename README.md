# Future Ready Leaders Landing Page

**A landing page for Codju's AI course for school principals.** Two live sessions, a new group every month. Principals can read about the course, watch the invite video and ask for a seat.

**[See the page](https://future-ready-leaders.vercel.app)** (still a draft, so it is hidden from Google on purpose)

![Future Ready Leaders page with the course title and invite video](screenshots/home.jpg)

## Run it

```bash
cd site && python3 build.py && python3 -m http.server 8791
```

Then open http://localhost:8791.

## How it is put together

| Path | What it is |
|---|---|
| `site/index.html` | Built page. Don't edit by hand: run `python3 build.py`. |
| `site/partials/NN-*.html` | One file per section, joined in name order. |
| `site/shell/` | Head, nav, footer, help desk and registration modal. |
| `site/css/00-base.css` | The camp page's stylesheet (shared design system). |
| `site/css/05-system.css` | Mobile-first layer: tokens (spacing, type, ink, radii), section heads, rail and action utilities. Section CSS files after it are written phone-first with `min-width` queries. |
| `site/js/00-config.js` | **Edit cohort months, dates, seats taken, fee, seat cap and brochure link here.** Fills every `data-frl` spot on the page. |
| `site/js/01-base.js` | Camp page behaviour (nav, tabs, FAQ, reveal, counters), payment code removed. |
| `site/js/90-register.js` | Registration form, help desk, brochure buttons. |
| `site/css/96-premium.css` | Finish layer, loads last: spec buttons, lavender bands, the book band (tilt + amber ribbon), certificate, closing card, spec layouts (tools 5 + 4, chips, FAQ). |
| `site/js/92-sticky.js` | Phone-only sticky Reserve bar (shows after the hero, hides at the final CTA, footer and form). |
| `site/assets/` | Logo, founder photo, Rohit sir's invite video (`frl-invite.mp4`, 27 MB) and poster. |
| `archive/` | Sections cut from the page, kept for reference. |
| `dist/vercel.json` | Vercel config (noindex header). `dist/` is the deploy copy of `site/`. |

## Still a draft

- **Registration does not take payment yet.** "Reserve My Seat" collects the details and hands them to WhatsApp. Wire it to Razorpay before launch.
- Placeholders in `[brackets]` and in `00-config.js` need confirming: dates, fee, seat cap, session length, principals trained, book details, testimonials, partner logos, brochure PDF.
- Tool logos, Rohit sir's profile photo and the certificate image are hot-linked from summercamp.codju.com. Copy them into `site/assets/` before deploying elsewhere.

## Deploy

Live at https://future-ready-leaders.vercel.app (noindex). Run `python3 build.py` in `site/`, copy `index.html`, `css/`, `js/`, `assets/` to `dist/`, then from `dist/`: `npx vercel@latest deploy --prod --yes --name future-ready-leaders`.

---

Made by [Bhavishya Singla](https://bhavishyasingla.com). I build things with AI and show you how. [GitHub](https://github.com/bhavishyasingla1) · [LinkedIn](https://www.linkedin.com/in/bhavishyasingla1/)
