# Your Portfolio — Setup & Publishing Guide

A complete, no-build personal portfolio. It's plain HTML, CSS, and JavaScript:
there is **nothing to install and no build step**. You edit text files and
upload a folder. That's it.

---

## What's in this folder

```
portfolio/
├── index.html                      ← your homepage (edit this first)
├── styles.css                      ← all the colors and styling
├── main.js                         ← small scripts (you won't need to touch this)
├── README.md                       ← this file
├── assets/                         ← your images, videos, and CV go here
│   └── READ_ME_assets.txt
└── projects/
    ├── ecmo-automation.html        ← project page 1
    └── wearable-ecmo.html          ← project page 2
```

**Mental model:** the `.html` files are your *words*. `styles.css` is the *look*.
You'll spend almost all your time in the `.html` files.

---

## Step 1 — Preview it on your computer (30 seconds)

Just **double-click `index.html`**. It opens in your browser and looks exactly
like the live site will. No server needed.

(Optional, slightly nicer: if you have Python installed, open a terminal in this
folder and run `python3 -m http.server`, then visit `http://localhost:8000`.)

---

## Step 2 — Make it yours

Open `index.html` in any text editor (VS Code is free and great). Search for the
word **`EDIT`** — every place you should change something is marked with an
`<!-- EDIT: ... -->` comment. Work top to bottom:

1. Replace "Your Name" / "YourName" everywhere.
2. Rewrite the hero headline and intro paragraph.
3. Update the status strip, capabilities, publications, about, and contact links.
4. Do the same in the two files inside `projects/`.

Then add your files to `assets/` (see `assets/READ_ME_assets.txt`):
- Save your CV as `assets/cv.pdf` so the "Download CV" buttons work.
- Add photos / diagrams and swap them into the project pages (the pages show you how).

**To change colors:** open `styles.css`, edit the values at the very top under
`:root` (the lines starting with `--`). Change `--vital` to recolor every accent.

**To add a third project later:** copy `projects/ecmo-automation.html`, rename it
(e.g. `projects/new-project.html`), edit the content, then add a new card to the
"Selected Work" section of `index.html` (copy an existing `<a class="card">` block
and point its `href` at your new file).

---

## Step 3 — Publish it (pick ONE option)

All three options below are free and give you HTTPS automatically. If you're not
sure, **Option A (Netlify Drop) is the fastest** — no account setup, no Git.

### Option A — Netlify Drop (easiest, ~2 minutes)
1. Go to **https://app.netlify.com/drop**
2. Drag your entire `portfolio` folder onto the page.
3. Done — you get a live URL like `random-name.netlify.app`.
4. To update later: drag the folder again, or make a free account to manage it.

### Option B — GitHub Pages (best if you want your code visible to employers)
1. Create a free account at **https://github.com**.
2. Make a new **public** repository. To get a clean URL, name it
   `yourusername.github.io` (replace with your real username).
3. Upload the contents of this `portfolio` folder to the repo
   (GitHub's "uploading an existing file" button works — drag the files in).
   ⚠️ Upload the files *inside* `portfolio`, so that `index.html` sits at the
   top level of the repo, not nested in a `portfolio/` subfolder.
4. Go to the repo's **Settings → Pages**, set Source to `main` branch / root,
   and Save.
5. Wait ~1 minute. Your site is live at `https://yourusername.github.io`.
6. To update: edit/upload files in the repo; the site refreshes automatically.

### Option C — Cloudflare Pages (fastest delivery worldwide)
1. Create a free account at **https://pages.cloudflare.com**.
2. Either connect a GitHub repo (as in Option B) or use their direct upload.
3. When asked for build settings, choose **"No build / static site"** — there's
   no build command and no output directory to set; just serve the files.
4. Deploy. You get a `your-project.pages.dev` URL.

---

## Step 4 — Add your own domain (recommended, optional)

A real domain like `firstname-lastname.com` is far more professional than a
`.netlify.app` URL, and it's what people will cite and search for.

1. Buy a domain (Namecheap, Cloudflare, Porkbun — about $10–15/year).
   For engineers, `.dev` or `.com` both read well.
2. In your host's dashboard (Netlify / GitHub / Cloudflare), find **Domains**
   and add your domain.
3. Follow their instructions to point your domain's DNS at the host (usually
   one `CNAME` or a couple of `A` records — they tell you the exact values).
4. HTTPS is set up automatically once DNS takes effect (can take a few hours).

---

## A few good habits

- **Keep it honest.** The placeholder copy is a starting point — replace the
  bracketed `[...]` spots with your real numbers and details. Don't ship invented
  results; specific, true facts are what convince R&D teams.
- **Lead each project with media.** A 30–60 second video of hardware running beats
  any paragraph. Embed from YouTube (set "Unlisted") to keep the site fast.
- **Compress images** before uploading (https://squoosh.app is free) so pages load fast.
- **Check it on your phone.** The layout already adapts; just confirm your text fits.

That's everything. Edit, drag to Netlify, done.
