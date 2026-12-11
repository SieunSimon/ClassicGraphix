# Classic Graphix website

The site for Classic Graphix, a screen printing, embroidery and crew uniform shop at 12152 Woodruff Ave., Downey, CA.

It is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to view it locally.

## What's here

| Path | What it is |
|---|---|
| `index.html` | The one-page site |
| `css/style.css`, `css/fonts.css` | Styles and the self-hosted fonts |
| `js/app.js` | Mobile menu, gallery filter, "See all 26 pieces", reduced-motion video |
| `assets/` | Logo, carbon tiles, shop video, gallery photos, fonts |
| `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg` | Browser tab icon, home-screen icon, link-preview image |
| `robots.txt`, `sitemap.xml`, `404.html` | Search engines and the not-found page |
| `_archive/` | Earlier prototypes, screenshots and round-by-round changelogs. Not published. |

## Publish on GitHub Pages

1. On GitHub, open the repository's **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. After a minute the site is live at `https://sieunsimon.github.io/ClassicGraphix/`.

`_config.yml` keeps `README.md` and `_archive/` out of the published site.

## Using the real domain (classicgraphix.com)

The page's search and sharing tags (canonical link, link-preview image, sitemap, business details) already point to `https://www.classicgraphix.com/`. To move the domain over:

1. In **Settings → Pages → Custom domain**, enter `www.classicgraphix.com` and tick **Enforce HTTPS** once it is offered.
2. At the domain registrar, point `www` to `sieunsimon.github.io` with a CNAME record, and the bare domain to GitHub's Pages IP addresses (listed in GitHub's "Managing a custom domain" guide).

Until the domain is moved, link previews on social media will look for the image on classicgraphix.com and may show none.

## Things to confirm with the shop

- Hours (Mon–Fri, 6am–2pm), address and phone in the footer and in the business details in `index.html`.
- The shop video is the old one, kept until Scott sends a new clip. Replace `assets/video/cg-bkg-03.mp4` and `.webm` with files of the same names.
