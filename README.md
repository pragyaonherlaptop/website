# Geoff Poole React App Starter

This is a simple React app starter that introduces Geoff Poole and provides a base for your own projects.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Build for Production

```bash
npm run build
```

---

This project uses React, Webpack, and Babel for a modern development experience.

## Edit Your Content

All of your personal info lives in **one file**: [`src/data/profile.js`](src/data/profile.js)

Open it and replace the sample values with your own (you can copy text straight
from your LinkedIn profile). The file is a single `profile` object with these keys:

- `name`: your name
- `tagline`: a one-line description shown under your name
- `avatarUrl`: your photo (see below)
- `about`: a short paragraph about yourself
- `skills`: a list of skills
- `experience`: your jobs, newest first, each with `role`, `company`, `period` and `description`
- `education`: each with `degree`, `school`, `period` and `note`
- `certifications`: each with `name`, `issuer` and `year`
- `links`: buttons at the bottom of the card, such as `linkedin`, `github` and `email`

The site updates automatically when you save.

To use your own photo: drop an image into the `public/` folder (e.g. `me.jpg`)
and set `avatarUrl: '/me.jpg'` in `profile.js`.

## Project Structure

```
src/
  data/profile.js      ← your content (the only file you normally edit)
  components/          ← reusable building blocks (Section, Skills, ...)
  App.js               ← page layout, puts the pieces together
  styles.css           ← colors & theme (edit :root variables to re-skin)
public/index.html      ← page title, description, fonts
``` 
