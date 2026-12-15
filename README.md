# Divya Sree J — Developer Portfolio

A modern, responsive static portfolio website built with **HTML5**, **CSS3**, and **vanilla JavaScript**, ready for free hosting on **GitHub Pages** (`https://divyasree0609.github.io`).

## Folder Structure

```text
portfolio/
├── index.html
├── favicon.svg
├── .nojekyll
├── .gitignore
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── resume.pdf
    └── images/
        └── profile-placeholder.svg
```

## Features

- Dark theme by default with a persistent light/dark mode toggle
- Purple-to-blue gradient accents and Inter typography
- Scroll progress bar and active navigation link highlighting
- Mobile-first layout with responsive hamburger drawer
- Hero typing animation (`AI/ML Engineer`, `Data Enthusiast`, `Full-Stack Developer`)
- Filterable project grid (`All` / `AI-ML` / `Web`)
- Scroll reveal animations with `IntersectionObserver` and `prefers-reduced-motion` support
- Contact form supporting Formspree with automatic `mailto:` fallback

## Placeholders to Replace Before Publishing

1. **Profile Photo**: Replace `assets/images/profile-placeholder.svg` with your own photo (e.g., `assets/images/profile.jpg`) and update the `src` on `<img class="profile-avatar">` in `index.html`.
2. **Resume PDF**: Replace `assets/resume.pdf` with your actual resume PDF file.
3. **Project Links**: In `index.html` under `#projects`, replace `href="#"` on each card's **GitHub** and **Live Demo** buttons with your actual repository and demo URLs.
4. **Formspree ID**: Create a free form at [formspree.io](https://formspree.io) and replace `YOUR_FORMSPREE_ID` in `<form id="contact-form" action="https://formspree.io/f/YOUR_FORMSPREE_ID">` inside `index.html`. (Until replaced, submitting the form opens your visitor's email client to `dsree3947@gmail.com`.)

## Customization

- **Theme colors**: Edit CSS custom properties in `:root` and `[data-theme="light"]` at the top of `css/style.css`.
- **Typing roles**: Edit the `ROLES` array in `js/script.js`.
- **Content**: Edit any section text directly in `index.html`.

## Local Preview

Open `index.html` in a browser or serve the folder locally:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploying to GitHub Pages

1. Create a public GitHub repository named **`Divyasree0609.github.io`**.
2. Push this folder to the `main` branch:
   ```powershell
   git remote add origin https://github.com/Divyasree0609/Divyasree0609.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will go live at `https://divyasree0609.github.io/`.
