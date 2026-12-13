# mrrua.com

A single-page personal site styled as a terminal window: it types out `cat rules.txt` and `ls links/`.

## Features

- **Terminal look**: dark window, JetBrains Mono, faint scanlines
- **Typed replay**: commands type out on load, output prints line by line
- **Accessible**: full content is static HTML; motion is skipped with `prefers-reduced-motion`
- **Responsive**: scales down for phones

## Getting Started

Simply open `index.html` in your browser or serve it with a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Customization

- **Links**: Update the href attributes in `index.html` for GitHub, LinkedIn, Resume, and Email
- **Rules**: Edit the `.rule` lines in `index.html` (the typing replay picks up whatever is there)
- **Colors**: Edit the CSS variables in `styles.css` under `:root`

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge)
