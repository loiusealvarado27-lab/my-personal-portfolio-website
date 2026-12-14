# Bhrent Louise Alvarado — Personal Portfolio

A responsive, dark-themed personal portfolio for Bhrent Louise Alvarado, a third-year BS Information Technology student at Davao Oriental State University. The site highlights his skills, coursework projects, achievements, education, and career interests.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Inline SVG and local image assets

No build step or external JavaScript dependencies are required. Google Fonts are loaded from Google Fonts; system font fallbacks are included.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── profile.jpg
├── assets/
│   ├── bhrent-louise-alvarado-cv.html
│   └── favicon.svg
├── .gitignore
└── README.md
```

## Features

- Responsive layouts for desktop, tablet, and mobile
- Purple gaming and technology-inspired visual design
- Sticky navigation with active section indication and a mobile menu
- Scroll reveals, smooth anchor navigation, and back-to-top control
- Skills, project, achievement, education, career-goal, and portfolio QA-practice sections
- Contact form with required-field and email validation
- Valid contact forms prepare an email draft in the visitor’s email app; nothing is sent automatically
- Accessible labels, keyboard navigation, reduced-motion support, page metadata, and favicon
- Printable CV page with browser print-to-PDF support
- ByteAid project card linked to its public GitHub repository

## Run locally

1. Clone this repository, or download its source.
2. Open `index.html` in a browser, or use a local static server such as the VS Code Live Server extension.
3. No package installation or compilation is needed.

## Repository and website

- GitHub repository: https://github.com/loiusealvarado27-lab/my-personal-portfolio-website
- GitHub Pages website: https://loiusealvarado27-lab.github.io/my-personal-portfolio-website/

## Personalize before publishing

- Your profile photo and email/social profile links are already set. To change the photo, replace `images/profile.jpg` and update its `<img>` alternative text in `index.html`.
- Add real repository or demo URLs for Customer Churn Prediction System and Business Analytics Dashboard. ByteAid already links to its public source.
- Open the CV page and use your browser’s **Print → Save as PDF** to create a PDF copy if needed.
- The contact form uses a `mailto:` draft. Visitors need an email app configured and must review and send the draft themselves; connect a backend or email service only if automatic delivery is needed.
- Add competition names or years to esports achievements if you want to make those details more specific.
- Review the project descriptions and achievement details for accuracy before making the site public.

## Upload to GitHub

The repository above is the intended destination. To push this project from a terminal opened in this folder:

   ```bash
   git init
   git add --all
   git commit -m "Initial commit - Personal Portfolio Website"
   git branch -M main
   git remote add origin https://github.com/loiusealvarado27-lab/my-personal-portfolio-website.git
   git push -u origin main
   ```

Git may ask you to authenticate with GitHub.

## Publish with GitHub Pages

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/(root)` folder, then save.
4. Wait for the Pages deployment to finish. GitHub will show the public site URL in the Pages settings.
5. Test the live page, including its assets and navigation. Replace all personal placeholders before sharing it.
