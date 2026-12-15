# Divya Sree J — Personal Portfolio Website

A beginner-friendly, responsive static portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript** — ready for free hosting on **GitHub Pages** at `https://divyasree0609.github.io`.

## Folder Structure

```text
portfolio/
├── index.html                        # Webpage structure & all 8 portfolio sections
├── favicon.svg                       # "DS" monogram tab icon
├── .nojekyll                         # Lets GitHub Pages serve files directly
├── .gitignore                        # Keeps OS temporary files out of Git
├── README.md                         # Setup & customization guide
├── css/
│   └── style.css                     # Theme colors, typography, and responsive layout
├── js/
│   └── script.js                     # Theme toggle, typing effect, filters, scroll effects
└── assets/
    ├── resume.pdf                    # Your downloadable & viewable resume PDF
    └── images/
        ├── profile.jpg               # Compressed portrait (~600px wide) used on the site
        └── original/                 # Backup copy of your original photo
```

## Updating Your Photo & Resume Later

- **Resume**: To update your resume, replace `assets/resume.pdf` with the new file and keep the same name.
- **Profile Photo**: Replace `assets/images/profile.jpg` with your new photo (keep the same filename `profile.jpg`, ideally ~600px wide and under 200 KB). Keep a copy of your full-size photo in `assets/images/original/`.

## Placeholders to Replace Before Sharing Widely

1. **Project Links (`index.html`)**:
   - In `index.html`, under `SECTION 4: PROJECTS` (lines 370–503), each project has `<a href="#" ...>GitHub</a>` and `<a href="#" ...>Live Demo</a>`.
   - Replace `href="#"` with your real GitHub repository URL and live demo URL.
2. **Contact Form Formspree ID (`index.html`)**:
   - Sign up for free at [formspree.io](https://formspree.io), create a form, and copy your Form ID.
   - In `index.html` line 703, replace `YOUR_FORMSPREE_ID` in `action="https://formspree.io/f/YOUR_FORMSPREE_ID"`.
   - *(Until you add a Formspree ID, submitting the form automatically opens the visitor's email app addressed to `dsree3947@gmail.com`.)*

## Where to Edit Text, Colors & Links

- **Theme colors & fonts**: Edit the CSS variables inside `:root` (dark mode, lines 6–33) and `[data-theme="light"]` (light mode, lines 35–53) at the top of `css/style.css`.
- **Typing animation titles**: Edit the `ROLES` array at lines 7–11 of `js/script.js`.
- **All text & personal details**: Edit directly inside `index.html` (each section has a clear comment banner like `SECTION 1: HERO`, `SECTION 2: ABOUT`, etc.).

## Preview Locally

Open `index.html` directly in your browser, or run a simple local server in PowerShell:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Create a **public** repository on GitHub named **`Divyasree0609.github.io`**.
2. Push this folder to the `main` branch:
   ```powershell
   git remote add origin https://github.com/Divyasree0609/Divyasree0609.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, pick **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will be live at `https://divyasree0609.github.io/` in 1–2 minutes.
