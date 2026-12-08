# Ogden Nature Center: Website Redesign (WEB 2890 Client Website)

Concept redesign of ogdennaturecenter.org for a student project. This is not the official Ogden Nature Center website. Built with Bootstrap 5, customized with Sass, and bundled with Vite.

Built on the WEB 2890 Vite project starter.

```bash
npm install      # once, after cloning
npm start        # dev server at http://localhost:8080
npm run build    # compiles src/ into dist/ (also: npm run deploy)
npm run lint     # ESLint (flat config in eslint.config.mjs)
npm run format   # Prettier
```

All code lives in `src/`; never edit `dist/`. Netlify settings are in `netlify.toml` (build `npm run build`, publish `dist`).

## Folder structure
```
src/
  index.html, visit.html, programs.html, get-involved.html, about.html
  stylesheets/_variables.scss   Bootstrap variable overrides (colors, fonts, buttons)
  stylesheets/main.scss         Bootstrap import + all custom components
  javascripts/main.js           fonts, Bootstrap collapse, form validation
  public/images/                photos (served at /images/...)
```

## Changes to the starter
- **ESLint:** the starter's `eslint ^10` can't install next to `@rollup/plugin-eslint` (it only supports ESLint 8 or 9), so `npm install` failed. Pinned ESLint to 9, added `eslint.config.mjs` (ESLint 9 uses flat config), and updated the `lint` script.
- **Bootstrap:** upgraded from 5.1 to 5.3. Also added the Fontsource fonts.
- **Vite config:** silences Bootstrap's Sass deprecation warnings, so the build output is readable.

## Pages
Home · Visit · Programs & Events · Get Involved · About & Contact

## Customization highlights (for the final report)
- **Sass variable overrides** in `src/scss/_variables.scss`:
  - Palette: forest/bark/sage, plus a sunset accent taken from the raptor ambassadors
  - Fonts: Fraunces and Work Sans variable fonts, self-hosted with Fontsource (no Google Fonts request)
  - Leaf-shaped buttons with one rounded corner
  - Input borders at 3:1 contrast
  - Sunset focus ring
- **Custom components** in `src/scss/styles.scss`:
  - CSS-drawn leaf logo mark with a "sun"
  - Arched photo frames made with `border-radius` shapes
  - Animated SVG rolling-hills divider, paused for `prefers-reduced-motion`
  - Quick-info tiles that overlap the hero
  - Event rows with date badges
  - Membership pricing cards with a featured tier
  - Numbered direction steps and a history timeline, both built with CSS counters
- **Bootstrap components:** navbar collapse, accordion FAQ, and validated forms with `aria-invalid`, inline errors and a status message
- **Media queries:** `media-breakpoint-down(md)`, `media-breakpoint-between(md, lg)` and `media-breakpoint-up(xl)`
- **Accessibility:**
  - Skip link and labeled landmarks
  - `aria-current` on the active nav link
  - Hours in a captioned table
  - Phone numbers wrapped in `tel:` links
  - Results: 0 axe violations (WCAG 2.1 AA plus best practices) on all 5 pages, html-validate clean, no horizontal scroll at 390px

## Proposal → code
How each item in the client proposal shows up in this repo.

| Proposal item | Where it is |
|---|---|
| Five task-based pages replace six menus (visit, learn, get involved, about) | `src/*.html`; five-link navbar in every page header |
| Deeper pages stay, linked from the five | Animal profiles (About), field trip topics, camp registration and calendar (Programs), volunteer positions (Get Involved), injured-bird guide (Visit) |
| Home: hero with two calls to action, quick-info tiles, things to do, Birding 101, signature events, membership call to action | `src/index.html` |
| Visit: hours table, admission, numbered directions, accessibility, rules, injured wildlife | `src/visit.html` (`#injured-wildlife` section) |
| Programs & Events: cards with age labels, community programs, FAQ accordion, events list | `src/programs.html` |
| Get Involved: membership tiers, validated volunteer form, donation call to action | `src/get-involved.html` |
| About & Contact: history timeline, animal ambassadors, contact info, accessible form | `src/about.html` |
| Bootstrap 5 customized with Sass, self-hosted variable fonts, leaf buttons | `src/stylesheets/_variables.scss`, `src/stylesheets/main.scss`, `src/javascripts/main.js` |
| CSS leaf logo, arched photos, animated hills that stop for reduced motion | `.brand-mark`, `.photo-arch`, `.hills` and the `prefers-reduced-motion` block in `main.scss` |
| Mobile menu, FAQ accordion, validated forms with accessible errors and status messages | Bootstrap collapse plus the validation loop in `main.js` |
| WCAG 2.1 AA, checked with axe | Skip link, labeled landmarks, 4.5:1 or higher contrast, visible focus; 0 axe violations on all five pages |

## Timeline (from the proposal)
| # | Task | Week | Hours |
|---|---|---|---|
| 1 | Review the current site and two or three comparable nature center sites; define goals and audiences | 1 | 1.5 |
| 2 | Content inventory, sitemap and five-item navigation | 1 | 1 |
| 3 | Mood board and style tile (colors, type, buttons, photo treatment) | 1 | 1.5 |
| 4 | Wireframes for Home and Visit (mobile and desktop) | 1 | 2 |
| 5 | Set up GitHub repo, Vite, Bootstrap, Sass variables and fonts | 2 | 1 |
| 6 | Gather, optimize and rename photos | 2 | 1 |
| 7 | Build global header, hours bar, footer and hills dividers | 2 | 2 |
| 8 | Build Home page sections | 2 | 3.5 |
| 9 | Build Visit page (hours table, directions, accessibility, rules) | 2 | 2 |
| 10 | Build Programs & Events page (cards, accordion, events list) | 3 | 2 |
| 11 | Build Get Involved and About & Contact pages with form validation | 3 | 3 |
| 12 | Responsive pass at sm, md, lg and xl breakpoints | 3 | 1.5 |
| 13 | Accessibility pass: keyboard, contrast, alt text, axe and WAVE | 3 | 1.5 |
| 14 | Deploy to Netlify; collect feedback from three reviewers and the instructor | 3 | 1 |
| | **Total** | | **24.5** |

Style tile and desktop mockups: Figma file "WEB 2890 - Ogden Nature Center Mockup".

## Before you submit
- **Photos.** Replace the `public/images/*.jpg` placeholders with your own photos or ones the Nature Center permits you to use. Keep the file names, and keep each image under 200 KB (the hero can be larger). Then write real alt text; search for `TODO`.
- **Remaining TODOs:** only the image alt text is left. Write it once your real photos are in.
- **Facts (checked Dec 2026 against the Nature Center's site and its membership page):**
  - Hours: Mon–Fri 9–5, Sat 9–4
  - Admission: $8 adults, $5 seniors and kids
  - Memberships: Individual $50, Household $75
  - Prices change, so confirm them again before you publish.
