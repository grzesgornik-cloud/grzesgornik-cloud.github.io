# Greg Gornik · portfolio

Greg Gornik's engineering portfolio. Built with [Astro](https://astro.build), hosted free on GitHub Pages.

## Adding or updating a project

### Option 1: in the browser (no code)

1. Go to **app.pagescms.org** and sign in with GitHub.
2. Open this repository → **Projects** → **Add an entry** (or open an existing one).
3. Fill in the form. **Stage** drives the progress bar; pick *Complete* when it's done.
4. Upload photos in **Cover photo**, **Gallery**, or drop them straight into the **Write-up**.
5. Tick **Draft** if it isn't ready to go public yet. Press **Save**.

The site rebuilds and is live about two minutes later.

### Option 2: upload files

1. Put the photos in `src/assets/projects/<project-name>/`.
2. Copy `src/content/projects/tsac-2026.md`, rename it (the file name becomes the web address), and edit it.
   Photo paths look like `/projects/<project-name>/photo.jpg`.
3. Commit to `main`.

Contact details and the About section live in `src/data/profile.json` (also editable under **Profile and contact** in Pages CMS). To replace the CV, upload a new PDF to `public/cv/` with the same file name.

The home page draws up the first project in the list (lowest **order**) that has a cover photo and key numbers: its numbers become the numbered notes beside the picture. The balloon positions are set in `src/components/Markup.astro` and are tuned for the chassis render.

The tube calculator at the end of the 2027 chassis page reads its results from `src/data/tube-sweep.json`. Replace the numbers there to update it; its wording is in `src/components/TubeFinder.astro`.

## Warning system

| What | How you hear about it |
|---|---|
| A change fails to build (missing field, bad photo path) | Live site keeps the last good version. An issue labelled `site-health` is opened, which emails you. |
| A broken internal link, missing image or missing CV | Same as above: checked on every build before anything goes live. |
| Site down, page missing, CV not downloading, 404 page broken, external link dead | Checked every 6 hours and after each deploy. One issue is opened (and updated), then closed automatically when things recover. |
| Site down between checks (optional, 5-minute checks) | Add a free monitor at uptimerobot.com for the site URL, keyword "Gornik". |

Make sure **Settings → Notifications → Email** is on in GitHub and you're watching this repository (you are by default).
GitHub pauses scheduled checks after 60 days without commits. Any edit restarts them.

## Search engines

The site is deliberately kept out of search results: every page has `<meta name="robots" content="noindex">` (in `src/layouts/Base.astro`) and `public/robots.txt` keeps crawlers away from the CV. Anyone with the link can still visit. To be findable on Google, delete that meta line and the `Disallow` line.

## Domain

The site lives at **https://greg-gornik.ie**.

- Registered with register.ie (HostPapa), renews every November. DNS is on Cloudflare (free plan): four `A` records for `@` to GitHub's `185.199.108-111.153` and a `CNAME` for `www` to `grzesgornik-cloud.github.io`, all set to **DNS only** (grey cloud).
- GitHub: Settings → Pages → Custom domain = `greg-gornik.ie`, Enforce HTTPS on.
- The old `grzesgornik-cloud.github.io` address redirects to the domain; the health check starts there so it tests the redirect, the domain and HTTPS in one go.

## Running it locally

```sh
npm install
npm run dev        # http://localhost:4321, drafts visible
npm run build      # production build into dist/
node scripts/check-site.mjs dist
```

## Design rules

The site is drawn like an engineering drawing: drafting film, drawing ink, and one red pen for mark-ups.

- Colours: paper `#EEF0EB`, ink `#1B2330`, and one accent, red pen `#C22A2A`. Red only marks things: the current stage, the callouts, the thing you're pointing at.
- One corner radius: `2px` (`--radius`).
- Spacing scale only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px (`--s1`–`--s10`).
- Type: Barlow Semi Condensed (DIN-style lettering) for headings, numbers and labels; Source Serif 4 for reading text. Sentence case everywhere, no all-caps labels.
- Contact details and project specs sit in a title block, like the corner of a drawing.
- Icons: Tabler outline SVGs in `src/icons/`.
- Motion: the callouts on the home page draw in once, the project photo carries across pages, the lightbox fades in. All of it switches off with "reduce motion".
