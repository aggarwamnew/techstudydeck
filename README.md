# TechStudyDeck

A sleek, flashcard-based study tool for software engineers preparing for technical interviews. Built with React 19 and Vite.

## ✨ Live Demo

👉 [**techstudydeck.netlify.app**](https://dainty-gaufre-b16823.netlify.app/)

## Features

- **47 flashcards** across React, React Hooks, Java/Spring Boot, and System Design
- **Flip-to-reveal** card interaction with smooth CSS animations
- **Progress tracking** — mark cards as "Know It" or "Need Practice"
- **Category and status filters** — drill down by topic or focus on weak areas
- **Persistent progress** via localStorage — pick up where you left off
- **Responsive design** — works on desktop and mobile
- **Dark theme** with modern UI

## Getting Started

```bash
git clone https://github.com/aggarwamnew/techstudydeck.git
cd techstudydeck
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
npm run build
```

## Adding Cards

Cards are defined in `src/data/cards.js`. Each card follows this structure:

```js
{
  id: 48,
  cat: 'react',       // react | hooks | java | system
  q: 'Your question',
  a: 'Your answer'
}
```

Add new categories in the `categories` array at the top of the same file.

## Tech Stack

- **React 19** — functional components, hooks
- **Vite** — fast dev server and build tool
- **Vanilla CSS** — no framework dependencies
- **localStorage** — client-side progress persistence

## Contributing

Contributions welcome! Feel free to add new cards, categories, or features. Open an issue or submit a PR.

## License

MIT
