# GravityFTTH website

Pre-launch marketing site for GravityFTTH, a standalone multi-vendor fibre access network management platform. The site is separate from the application repository. Design family and self-hosted typography are consistent with GravityAAA; the GravityFTTH logo is the approved PON-branching brand kit.

## Open or serve locally

Open `index.html` in a browser. No package installation or build is needed.

For a static loopback preview:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`.

## GitHub Pages

1. Create the separate repository `gravityftth_website`.
2. Copy the complete contents of this folder to the repository root. Preserve the `assets/` folders and `.nojekyll`.
3. Commit and push to the branch intended to serve the website.
4. In repository **Settings → Pages**, choose **Deploy from a branch**, then the intended branch and root folder. This project supplies plain static files and does not require a build workflow.
5. After the target public domain is confirmed, configure GitHub Pages' Custom domain and DNS records. No `CNAME` file or canonical URL is assumed here.

## Contact and release status

Early-access and pilot enquiries open an email draft addressed to `info@gravityftth.com`. There is no backend, fake waitlist confirmation, analytics, newsletter submission, or collection of user details on this site. Replace the email action with an actual submission service only if a separately approved backend is configured.

The site describes the full intended product scope in pre-launch terms. A fixed release date, production availability, live vendor/firmware compatibility, external integrations and measured capacity are deliberately not promised. The 25,000 ONU figure is explicitly a synthetic design target, not a production benchmark. Controlled provisioning is distinguished from the initial read-only scope.

## Files

- `index.html`: accessible responsive landing page, capabilities, architecture and FAQs
- `assets/css/site.css`: light/dark colour system, responsive layout, topology illustration
- `assets/js/theme.js` and `site.js`: system/light/dark preference, persistent local theme, matching SVG favicon
- `assets/svg/`: full logo and icon set, all light/dark/transparent variants
- `assets/fonts/`: self-hosted Space Grotesk and JetBrains Mono variable fonts, both SIL OFL 1.1; corresponding license texts included. Sources: https://github.com/google/fonts/tree/main/ofl/spacegrotesk and https://github.com/google/fonts/tree/main/ofl/jetbrainsmono

All visual assets and fonts are served locally. No runtime third-party scripts or CDN dependencies.
