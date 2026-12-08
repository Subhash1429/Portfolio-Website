# LensFolio

A responsive personal portfolio website for **Subhash Sah** — a freelance photographer, videographer, and video editor based in Kathmandu, Nepal.

Built with semantic HTML5, modern CSS3, and vanilla JavaScript with zero build tools or dependencies required.

## Features

- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible mobile navigation drawer (supports Escape key and outside-click dismissal).
- **Light & Dark Theme**: Toggleable color theme persisted in `localStorage`, with automatic fallback to the visitor's `prefers-color-scheme` system setting.
- **Filterable Gallery**: Interactive category filtering (`All`, `Photos`, `Videos`, `Edits`) with accessible `aria-pressed` states.
- **Services & Pricing**: Clear breakdown of Photography, Videography, and Video Editing services with starting rates.
- **Validated Contact Form**: Client-side validation for name, email, service selection, and project message with live error clearing and focus management.

## Project Structure

```text
.
├── index.html   # Page markup and semantic sections
├── style.css    # Theme variables, layout, and responsive styles
├── script.js    # Navigation, gallery filters, theme toggle, and form validation
└── README.md    # Project documentation
```

## Getting Started

No build step or package installation is required.

1. **Open directly in a browser**:
   Double-click `index.html` or open it from your browser.

2. **Or serve locally** (recommended for testing):
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Customization

- **Replace Placeholders**: Swap the `.image-placeholder` hero block and `.gallery-art` gradient cards in `index.html` / `style.css` with your own photography and video thumbnails.
- **Colors & Theme**: Edit the CSS custom properties under `:root` and `body.dark-theme` in `style.css` (`--bg`, `--surface`, `--accent`, `--text`, etc.).
- **Contact & Social Links**: Update the email address, location, and social URLs in the `#contact` section of `index.html`.
- **Enable Form Submissions**: The contact form in `index.html` and `script.js` currently runs client-side validation only. Connect a form backend (such as Formspree, Web3Forms, or Netlify Forms) to receive real submissions.

## Tech Stack

- HTML5
- CSS3 (CSS Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- [Font Awesome 6](https://fontawesome.com/) (via CDN)
