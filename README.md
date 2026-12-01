# Alex Carter — Personal Portfolio Website

Responsive personal portfolio prototype inspired by the supplied portfolio homepage reference.

## Stack
- HTML5, CSS3 and vanilla JavaScript
- Bootstrap 5.3
- Font Awesome 6
- Google Fonts (Inter)

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Deploy to GitHub Pages
1. Create a GitHub repository, e.g. `alex-carter-portfolio`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Update `canonical`, `og:url` and the JSON-LD URL in `index.html` to the real published URL.

## Personalise before publishing
- Replace Alex Carter, bio, location, education, experience and statistics with your own information.
- Replace the portrait images with your own approved profile photographs.
- Replace sample project titles, images, descriptions, demo links and repository links.
- In `js/main.js`, replace `hello@example.com` with your actual contact email.
- Add your actual CV at `assets/alex-carter-cv.txt` or change the CV link to your PDF file.
- Update social media URLs in `index.html`.

## Included
- Responsive navigation and portfolio sections
- Hero introduction and call-to-action buttons
- About, skills, featured projects and experience timeline
- Project category filters (All, Web, Apps)
- Contact form with browser validation and mailto hand-off
- SEO title, description, keywords, canonical, Open Graph and Person JSON-LD
- Semantic HTML and accessible form labels

## Production note
This is a static portfolio prototype. The contact form opens the visitor's email application; it does not send or store messages on a server. Connect a form service or backend if you need submissions without requiring the visitor's email app. Replace all demo identity, links and content before publishing.
