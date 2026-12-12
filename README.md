# Princi Maurya — Portfolio

Personal portfolio for Princi Maurya, Salesforce Developer (LWC, Apex, OmniStudio, Experience Cloud), Hyderabad, India.

Plain HTML, CSS and a little JavaScript. No build step.

## Repo structure

```
princi-portfolio/
├── index.html                  # single-page site: hero, stats, work, projects, stack, certs, education, contact
├── 404.html                    # not-found page
├── robots.txt
├── .nojekyll                   # tells GitHub Pages to serve files as-is
├── .gitignore
├── README.md
├── assets/
│   ├── css/style.css           # all styling, dark blue theme, responsive
│   ├── js/
│   │   ├── config.js           # site settings, including the open-to-work switch
│   │   └── main.js             # mobile menu, banner toggle, footer year
│   ├── img/
│   │   ├── princi.png          # profile photo
│   │   ├── linkedin-banner.png # LinkedIn cover, also used as the social preview image
│   │   └── favicon.svg
│   └── resume/
│       └── Princi_Maurya_Resume.pdf
└── .github/
    └── workflows/pages.yml     # deploys to GitHub Pages on every push to main
```

## Publish it

1. Create a GitHub repo named exactly `<github-username>.github.io` (public).
2. Push these files to the `main` branch.
3. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The site will be live at `https://<github-username>.github.io`.

## Things to update

- **GitHub username:** `index.html` links to `github.com/princimaurya07`. Change it if her handle differs.
- **Open to work:** set `openToWork: true` in `assets/js/config.js` to show the banner at the top. Leave it `false` while she is still at Blackbaud and does not want colleagues to see it.
- **Resume PDF:** it contains a phone number and email. This is a public site, so replace it with a version without a phone number.
- **Certification links:** add Trailhead or Salesforce credential URLs in the Certifications section.
- **Employer details:** the Blackbaud entry is current. Update the end date when she moves on.
