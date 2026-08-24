# ARKENMARK — Digital Marketing Agency Website

A 3-page marketing agency website built with plain **HTML, CSS and JavaScript**
(no frameworks, no build tools) so it's easy to open, edit, and eventually
connect to a backend.

The visual theme (black background, metallic gold accents, condensed caps
type, arrow motifs) is built directly from the ARKENMARK logo poster —
see `images/logo-gold.png`, a gold-recolored version of the client's logo
used across the navbar, hero and footer. `images/logo.png` (the original
silver/chrome version) and `images/arkenmark-logo.jpeg` (the full poster)
are kept in the folder for reference but aren't used on the live pages.

## 1. File structure

```
agency-site/
├── index.html        Home page (hero, services overview, process, testimonials)
├── services.html      Full service breakdown + pricing plans
├── contact.html        Client intake form
├── css/
│   └── style.css       ALL styling — colors, fonts, spacing, layout
├── js/
│   └── script.js       Mobile menu, scroll animations, contact form logic
└── README.md            You're reading it
```

## 2. How to edit things

**Change colors / fonts everywhere at once**
Open `css/style.css` and look at the top — Section 2, "DESIGN TOKENS".
Every color and font in the whole site is a variable there
(e.g. `--color-blue`, `--font-display`). Change the value once, it updates
on every page.

**Change text (headlines, service names, prices, etc.)**
Open the relevant `.html` file directly — the visible text is right there.
Every section in the HTML files has a comment like:
```html
<!-- =====================================================================
     SERVICES OVERVIEW ... EDIT: to add/remove a service, copy one card
===================================================================== -->
```
Follow those comments — they tell you exactly what's safe to duplicate or change.

**Add a new service card**
In `index.html` or `services.html`, copy one whole `.service-card` (or
`.service-detail`) block, paste it, then change the text inside.

**Add a new page (e.g. "About Us")**
1. Duplicate `services.html` and rename it, e.g. `about.html`.
2. Keep the `<header class="navbar">` and `<footer class="footer">` blocks
   exactly as they are (copy-paste) so navigation stays consistent.
3. Replace everything between the header and footer with your new content.
4. Add a link to it in the `<ul class="nav-links">` on **every** page.

## 3. The contact form — current status

The form on `contact.html` works in the browser (validates fields, shows a
success message) but does **not** send data anywhere yet — no email, no
database. That's expected at this stage.

Open `js/script.js` and search for:
```
>>> CONNECTING THIS FORM TO A BACKEND (read this when ready) <<<
```
That comment block explains three ways to make it fully functional:
- **Formspree** — no backend code at all, easiest for a quick launch
- **EmailJS** — sends email straight from the browser
- **Your own backend** (Node.js/Express, PHP, etc.) — full control, needed
  if you want to save leads to a database, build an admin dashboard, etc.

This is intentionally left as your "next step" so you can build/teach the
backend separately, as you mentioned.

## 4. Testing locally

You can just double-click `index.html` to open it in a browser. For the
smoothest experience (so relative links behave exactly like they will
online), run a tiny local server instead:

```bash
# From inside the agency-site folder:
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

## 5. Deploying with your own domain

Once the client approves the design, here's the simplest path to a live
site on a custom domain:

1. **Buy a domain** (e.g. from GoDaddy, Namecheap, or a local registrar).
2. **Pick a static host** — good free/cheap options for this kind of site:
   - Netlify (drag-and-drop the `agency-site` folder — easiest)
   - Vercel
   - GitHub Pages
   - Any regular shared hosting (upload via FTP/cPanel)
3. **Connect the domain** — the host gives you DNS records (usually a
   couple of `A` or `CNAME` records) to add in your domain registrar's
   DNS settings. This step is basically the same regardless of host.
4. **Once you add a backend** (contact form, email sending, database),
   you'll host that separately (e.g. Render, Railway, a VPS) or as
   serverless functions on Netlify/Vercel — happy to walk through that
   when you get there.

## 6. Suggested next steps (in order)

1. Swap placeholder text/images/prices for the real client's details.
2. Replace the `[ ... mockup ]` placeholder boxes in `services.html` with
   real images (drop image files into an `images/` folder and swap the
   `<div class="service-visual">` for an `<img>` tag).
3. Wire up the contact form to a backend (see Section 3 above).
4. Set up a real support email + auto-reply once the backend is ready.
5. Deploy with a domain (see Section 5 above).
"# ArkenMark" 
"# ArkenMark" 
