# IELTS Writing Practice Studio

A personal IELTS Writing practice app for practising Academic Writing Task 1 and Task 2. It provides a calm, exam-style writing space and keeps questions, drafts, and answer revisions organised.

**Live demo:** [imranhossainit.github.io/ielts-writing-practice-studio](https://imranhossainit.github.io/ielts-writing-practice-studio/)

## Features

- Separate libraries for Writing Task 1 and Writing Task 2
- Side-by-side question and answer panels with a resizable divider
- Question panel stays visible while scrolling through a long answer and stops before saved editions
- 20-minute Task 1 timer and 40-minute Task 2 timer, each with a restart option
- Live word count while writing
- Automatic draft saving in the browser, including across page reloads
- Select text to highlight it or remove its highlight while writing, editing an edition, or viewing a saved answer
- Up to three answer editions per question, with individual edit and delete controls
- Edit and delete practice posts, with a confirmation prompt before deletion
- Question-title-based post links and separate post lists for each task
- Responsive layout for desktop and smaller screens

## Built with

- HTML, CSS, and vanilla JavaScript
- Node.js built-in HTTP server for the local version
- JSON file storage for local practice posts
- Browser `localStorage` for the GitHub Pages demo and in-progress drafts

## Run locally

**Requirements:** Node.js 18 or newer.

```bash
git clone https://github.com/imranhossainit/ielts-writing-practice-studio.git
cd ielts-writing-practice-studio
npm start
```

Open [http://localhost:3000](http://localhost:3000). No dependency installation is needed; the local server uses Node.js built-in modules.

## Data and privacy

When running locally, saved posts and editions are stored in `data/posts.json`. The server creates the data folder and file when needed. The `.gitignore` excludes saved JSON data so personal writing is not accidentally committed.

The GitHub Pages demo is a static website. Its posts and drafts are stored in the current browser's local storage. They are not uploaded to a shared database, so another visitor using a different browser profile will not see them. Data does not sync across devices or browsers. Clearing browser data can remove saved practice. The app does not currently provide accounts, cloud backup, or cross-device sync.

## Project structure

```text
.
├── public/
│   ├── app.js              # App screens, post editing, timers, and browser drafts
│   ├── index.html          # GitHub Pages app shell
│   ├── imran-hossain.jpg   # Site avatar
│   ├── styles.css          # Main visual styles
│   └── styles-extra.css    # Editor layout, responsive styles, and delete dialogs
├── data/                   # Created locally for saved JSON posts; excluded from Git
├── index.html              # Local Node.js app shell
├── server.js               # Local HTTP server and JSON-backed post API
├── package.json            # Project metadata and npm start command
└── README.md               # Project overview and setup guide
```

## About

Built by [Imran Hossain](https://github.com/imranhossainit) as a personal learning and portfolio project. The project is designed to make regular IELTS writing practice and revision easier.
