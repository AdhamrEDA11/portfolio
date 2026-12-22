# README-CODEX — Adham Reda's portfolio site

This is the full source of Adham Reda's personal portfolio, the site that runs at
https://adham-reda77.vercel.app. It is a one-page site with a separate long-form
case study page per project, in English and Arabic, light and dark.

Everything here is the committed source at the repository's `main` branch. No build
output, no dependencies, no git history, no environment values.

---

## 1. Stack and versions

| Piece | Version | Notes |
|---|---|---|
| Next.js | 14.2.35 | App Router (`src/app`), static prerendering |
| React / React DOM | 18.3.1 | |
| TypeScript | 5.5.4 | strict-ish defaults in `tsconfig.json` |
| Tailwind CSS | 3.4.7 | config in `tailwind.config.ts`, theme colours in `src/app/globals.css` |
| framer-motion | 11.3.24 | section entrance and scroll motion |
| lucide-react | 0.417.0 | icons |
| @formspree/react | ^3.0.0 | contact form submission |
| postcss / autoprefixer | 10.4.19 / 10.4.19 | |
| eslint + eslint-config-next | 8.57.0 / 14.2.5 | |

No database, no API routes, no server runtime, no environment variables. The contact
form posts to a public Formspree form id held in `src/lib/data.ts`; nothing else talks
to a network service at build or run time.

## 2. Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, must finish clean
npm start        # serve the production build
npm run lint
```

Node 18.17+ (Next 14 requirement). A cold `npm install && npm run build` is enough;
there is nothing to configure first.

Deployment: the repo is connected to Vercel and deploys `main` automatically. Do not
commit `node_modules`, `.next`, `out`, or `.vercel` — `.gitignore` covers them.

## 3. Folder map

```
src/app/
  layout.tsx                  metadata, fonts, providers, site shell
  page.tsx                    the home page: composes every section in order
  globals.css                 Tailwind layers, colour tokens, motion keyframes
  projects/[slug]/page.tsx    case study page, generated from the projects array
  projects/[slug]/CaseStudy*.tsx  client pieces of that page
  robots.ts, sitemap.ts       generated from the same data
  not-found.tsx
src/components/               one file per section or widget (Hero, Projects,
                              ProjectCard, ProjectGallery, Skills, Experience…,
                              Navbar, Footer, Contact, ThemeToggle, BackToTop)
src/lib/
  data.ts                     ALL English content: profile, projects, skills,
                              workflow, experience, education, certifications,
                              hero stats, freelance platforms, nav links
  data-ar.ts                  the Arabic mirror of every one of those
  language-context.tsx        EN/AR switch and RTL direction
  theme-context.tsx           light/dark switch
public/
  images/                     every screenshot and graphic the site shows
  Adham_Reda_CV.pdf           the CV the resume button downloads
  favicon.svg
cv/Adham_Reda_CV.html         the source of that PDF
images/00-cover.png           the cover used at the top of README.md
README.md                     the human-facing repository README
LICENSE                       MIT (code). Written documents and images are his.
```

## 4. Where the content lives

- **Projects**: `projects` in `src/lib/data.ts` (and `projectsAr` in `data-ar.ts`).
  Each entry carries the card copy, tools, dataset scale, key result, card image,
  gallery, insights, workflow and the case study sections. Adding a project means
  adding one object to both arrays plus its images under `public/images/<slug>/`.
- **Everything else** on the page (skills, workflow steps, experience, education,
  certifications, hero stats, freelance platforms, nav) is a named export in the same
  two files, in the same order.
- **Project cards**: `src/components/ProjectCard.tsx` renders the image column, the
  tilt/wipe reveal, the tags and the data-scale block. `Projects.tsx` lays them out
  and alternates the image side.
- **Case study pages**: `src/app/projects/[slug]/page.tsx` looks the slug up in the
  projects array; nothing is hard-coded per project there.

## 5. What changed in the last day (22 December 2026) and why

All of this was the addition of one project, the UK Rail Intelligence dashboard, and
then work on how its card looks in the projects listing.

1. `c5a6fb5` — added the UK Rail Intelligence project: one entry in both data files,
   its case study copy, and its gallery images under `public/images/rail-gallery/`.
2. `e46c0b5` — replaced that gallery with fresh captures of the live Power BI report
   and added the optional `galleryAspect` field so the project page can show them at
   2:1 without affecting other projects.
3. `8847984` — added the optional `cardImages` field: a project can hand the listing
   card its own image set, separate from the page gallery. Used by the rail project
   only.
4. `85f7903` — added Fiverr and Upwork to the freelance platforms row (`platforms`
   and `platformsAr`, plus two SVGs in `public/images/freelance/`).
5. `2146ebd`, `1f64166`, `bc3d3f8` — an experiment that made every card's image fill
   its column and forced a common card height. It was **reverted in `e33d020`**; the
   card treatment is back to the shared 16/10 box for every project, and card heights
   are set by each card's own text. Do not reintroduce it.
6. `05598a6` — briefly framed the rail card on the whole Power BI window (ribbon,
   page list, icon rail). Superseded the same morning.
7. `9633baa` — the current rail card images: the report page alone, framed at exactly
   16:10 (1064x665), so it fills the card's box edge to edge with no letterboxing and
   no application chrome.
8. `fcef3c4` — the rail card now opens on the Executive Overview page instead of the
   cover illustration, so the first impression is a dashboard.

## 6. House rules — do not break these

1. **No email address anywhere on the site.** `profile.email` exists in `data.ts` but
   is not rendered by any component. Never print it on a page, in the footer, in
   metadata, in JSON-LD, in an alt text or in a screenshot caption. Commit authorship
   uses a GitHub noreply address for the same reason.
2. **The hero photograph is a real photograph of him.** `public/images/profile-photo.png`
   is his own photo. Never describe it, caption it or label it as AI-generated, never
   regenerate it, and never swap it for a generated portrait.
3. **Project cards stay visually uniform.** Every card uses the same image box:
   `aspect-[16/10]` on the stage in `ProjectCard.tsx`, images `object-contain` so a
   dashboard is never stretched or cropped by the box. Card height comes from the
   card's own text; do not pin a shared height, do not change one card's aspect, and
   do not add per-project focal points or crops without being asked.
4. **Nothing invented in project copy.** Every number, tool, date and result in the
   data files comes from that project's own dashboard or repository. Do not add
   metrics, clients, awards, testimonials or outcomes that are not in the source data.
   If a figure is missing, leave it out rather than estimate it.
5. **English and Arabic stay in step.** Every change to `data.ts` needs the matching
   change in `data-ar.ts`, and RTL layout must keep working. Nothing on the public
   site is written in Arabic only.
6. **No private report files.** Dashboards are shown as images (and, in the repo of
   each project, as a PDF). Never add a `.pbix` or a link to a private workspace.

## 7. Known wrinkles worth knowing before you touch anything

- The canonical URL is set in three places and they must stay in step:
  `siteUrl` in `src/app/layout.tsx`, `siteUrl` in `src/app/sitemap.ts`, and the
  `sitemap` line in `src/app/robots.ts`. All three point at
  `https://adham-reda77.vercel.app`, the domain the site is served from today. If a
  custom domain is ever pointed at the site, change all three together.
- The contact form is a Formspree form id in `profile.formspreeFormId`; the section
  also offers LinkedIn and WhatsApp directly.
- `public/images/rail-gallery/` holds two sets: the page captures used by the project
  page gallery (`home.png`, `executive-overview.png`, … at 2:1) and the card set
  (`card-*.png` at exactly 16:10) used only by the listing card through `cardImages`.
- `card-home.png` is deliberately last in the rail card's `cardImages` order.
- The rail project's own repository (pipeline, notebooks, report) lives at
  https://github.com/AdhamrEDA11/uk-rail-intelligence-analytics and is not part of
  this archive.
