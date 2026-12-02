# Altraware Technology website

A multi-page, static HTML/CSS/vanilla JavaScript website for Altraware Technology. The supplied Altraware mark is in `assets/images/altraware-mark.png`. No build step or framework is required.

## Pages

- `index.html` — home / bowl-glow scroll story
- `about.html` — company story and founders
- `services.html` — websites, apps and business systems
- `platforms.html` — interactive Faida POS demo and CareTrack overview
- `impact.html` — live portfolio with category filters
- `pricing.html` — packages, live estimate calculator and support plans
- `contact.html` — contact details and email-draft form
- `admin.html` — local-only content studio prototype for homepage copy, featured work, services, theme and preview

## Run locally

Serve this directory with any static HTTP server. For example:

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173`. The site loads Inter Tight from Google Fonts and uses Altraware project imagery hosted by its original providers.

## Content studio prototype

Open `/admin.html` to review homepage copy, featured projects and service summaries. It saves a draft in the current browser's local storage, applies that draft to public pages in the same browser, and can export/import JSON for handoff. It is deliberately not presented as a production admin system: there is no authentication, server-side persistence or deploy connection yet.
