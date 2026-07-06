# ☕ coffee-date

A little web project I built to ask someone out for coffee in a way that felt more personal than just sending a text.

Built with React, Tailwind CSS, and Framer Motion. Runs entirely in the browser — no backend needed except Formspree for collecting responses.

## What it does

- Loading screen with a short animation before the site opens
- Hero section with her name and a scroll-down prompt
- A story timeline of how things unfolded
- Cards showing what I genuinely like about her
- Interactive questions where she picks drink, time, place and dessert
- A summary card that shows all her choices together
- An envelope she can open to read a letter
- A final proposal screen with two buttons (both say yes — no fake "no" button nonsense)
- Confetti and a success screen where she submits her choices directly to me via Formspree

## Stack

- React 19
- Tailwind CSS v4
- Framer Motion
- canvas-confetti
- Formspree (for form submissions)
- Vite

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Formspree setup

Create a free account at formspree.io, make a new form, and drop your form ID into `src/components/Success.jsx`:

```js
const FORMSPREE_ID = 'your-form-id-here';
```

## Customise it

- Her name → `src/components/Hero.jsx`
- Timeline events → `src/components/Story.jsx`
- Reasons cards → `src/components/Reasons.jsx`
- Letter content → `src/components/Letter.jsx`

---

Took a few hours to put together. Hope it works out.
