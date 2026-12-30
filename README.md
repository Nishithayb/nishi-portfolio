# Nishitha Y — Portfolio

React + Tailwind CSS v4, built with Vite. Animations use Motion.

## Run it

Install Node.js (version 22.12 or newer), then in this folder:

```bash
npm install
npm run dev
```

Open the address shown in the terminal.

## Publish it

```bash
npm run build
```

Upload the `dist` folder to Netlify, Vercel or any static host.
For GitHub Pages under `username.github.io/repo-name/`, add `base: '/repo-name/'` to `vite.config.js` first.

## Edit it

| What | Where |
| --- | --- |
| Projects, certificates, experience, skills, email | `src/data/portfolio.js` |
| Colors and font | `src/index.css` (`@theme`) |
| Shared button and card styles | `src/styles.js` |
| Photo and resume | `public/` (keep the same file names) |
| Each section of the page | `src/components/` |

When you update the resume, replace both the PDF and the preview PNG.

Your resume shows your phone number and email. Anyone who visits the published site can see them.

## Portfolio admin

Open `/admin` to sign in to the static portfolio editor. Manage Profile & hero, Resume, About, Skills, Experience, Projects, Certificates, and Contact sections. The demo credentials are `admin@gmail.com` and `Admin123`.

The login is only a front-end demo and is not secure: its credentials are included in the public site code. Portfolio text/settings are saved in the current browser's `localStorage`; uploaded images and documents are kept in that browser's IndexedDB (uploads are limited to 10 MB each). They do not update the deployed site or sync across devices. Use **Reset to demo data** to restore the starter content and clear uploaded files. Netlify's `public/_redirects` rule lets the `/admin` route load as a static single-page app.
