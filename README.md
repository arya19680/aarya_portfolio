# Aarya Chinchmalatpure — Portfolio

A dark, motion-driven portfolio built with **Next.js 14 (App Router)**, **Tailwind CSS**, and
**Framer Motion** — inspired by the layout/interaction pattern of hamishw.com (full-viewport
project sections, scroll-reveal animations, mono-type detailing), restyled around a data/analytics
visual identity (teal + amber accents, a hand-drawn "trend line" as the signature motif, `Fig. 01`
style project numbering).

---

## 1. Prerequisites

You need **Node.js 18.17 or later** installed. Check with:

```bash
node -v
```

If you don't have it, install it from [nodejs.org](https://nodejs.org) or via `nvm`.

---

## 2. Run it locally

Unzip the project, then from inside the folder:

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. The page hot-reloads as you edit files.

---

## 3. Project structure

```
portfolio/
├── app/
│   ├── layout.js          # Root layout — fonts, <html>/<body>, metadata
│   ├── page.js            # Homepage — assembles Hero + Projects + About
│   ├── globals.css        # Tailwind base + a few global rules
│   └── contact/
│       └── page.js        # /contact page
├── components/
│   ├── Header.js           # Fixed top nav
│   ├── Hero.js              # Landing hero with name + tagline
│   ├── Sparkline.js         # Signature animated trend-line SVG
│   ├── Projects.js          # Loops over data/projects.js
│   ├── ProjectSection.js    # One full-viewport project block
│   ├── About.js             # Bio, photo, skills, experience, certifications
│   └── Footer.js
├── data/
│   ├── site.js              # ← YOUR CONTENT: name, bio, links, skills, experience
│   └── projects.js          # ← YOUR CONTENT: all project case studies
├── public/                  # Static assets (put your photo here)
├── tailwind.config.js       # Color palette + font tokens
└── package.json
```

**You will almost never need to touch `app/` or `components/`.** Everything you'll want to
change day-to-day lives in `data/site.js` and `data/projects.js`.

---

## 4. How to add your remaining content

### Add your photo
1. Drop your image into `public/`, e.g. `public/profile.jpg`.
2. Open `data/site.js` and change:
   ```js
   photo: null,
   ```
   to:
   ```js
   photo: "/profile.jpg",
   ```

### Add project links (repo / live demo)
Open `data/projects.js`. For any project, fill in:
```js
link: "https://github.com/arya19680/employee-attrition-analysis",
linkLabel: "View on GitHub",
```
Leave `link: ""` and the section will show "Repo / live link coming soon" instead of a broken button.

### Add your 4th (real) project
In `data/projects.js`, replace the `project-four` placeholder object with your real project —
just follow the same shape (`slug`, `index`, `title`, `summary`, `description`, `stack`, `kpi`, `tags`, `link`).
To add a 5th, 6th, etc., copy the object again — the page automatically renders every entry in the array,
no other code changes needed.

### Add certificates
Open `data/site.js` → `certifications` array, and paste the certificate URL into each `link` field.
(If you want the certificate name to actually link out, tell me and I'll wire up the click-through on the About section — right now they're listed as text only.)

### Add extracurriculars / more sections
If you send over that content, the cleanest approach is a new array in `data/site.js` (e.g. `extracurriculars`)
plus a small block in `components/About.js` to render it — happy to wire this in once you share the details.

---

## 5. Customizing design

- **Colors** — `tailwind.config.js` → `theme.extend.colors`. Everything (`accent`, `accent2`, `ink`, `surface`, etc.) flows from there.
- **Fonts** — `app/layout.js`. Currently: **Space Grotesk** (headings), **Inter** (body), **IBM Plex Mono** (labels/stats).
- **Copy** — Every sentence on the site comes from `data/site.js`. Nothing is hardcoded in components.

---

## 6. Deploying (free, ~2 minutes)

**Recommended: Vercel** (made by the Next.js team, zero config)

1. Push this folder to a new GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Click **Deploy** — no settings need to change.
4. You'll get a live URL like `aarya-portfolio.vercel.app` (you can attach a custom domain later for free).

**Alternative: Netlify** works the same way — import the repo, build command `next build`, and use the Next.js runtime plugin (Netlify auto-detects this).

---

## 7. Notes on what was placeholder-filled

Since your resume didn't include a personal-interest line (Hamish's site has one — "I like BJJ, video games..."),
I added a plausible, professional one about exploring Kaggle datasets and learning Airflow/dbt, based on your resume's
own mention of "eager to learn modern data engineering practices." **Feel free to edit or delete that line** in
`data/site.js` (`bioParagraphs[1]`) — I didn't want to invent hobbies you don't actually have.

The **Digital Hemoglobin Meter** project description was written from your one-line explanation — double check the
wording in `data/projects.js` matches how you'd actually describe the technical approach (e.g. what image-processing
technique you used) and adjust as needed.
