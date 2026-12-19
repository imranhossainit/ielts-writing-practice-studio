# IELTS Writing Practice Studio

A local-first IELTS Writing practice app, designed around my need to practise Academic Task 1 and Task 2 in a focused, computer-test-style workspace. It keeps questions, answer drafts, and revisions organised on my own computer.

## Why I built it

I wanted a simple place to practise timed writing, keep earlier versions of an answer, and see how each revision improves. This project turns that routine into a small personal writing studio.

## Features

- Separate practice libraries for Writing Task 1 and Writing Task 2
- Split-screen question and answer workspace, with a draggable divider
- Task timer: 20 minutes for Task 1 and 40 minutes for Task 2, with restart control
- Live word count while writing
- Automatic browser draft saving, so a refresh does not discard in-progress work
- Up to three saved answer editions for each question
- Edit or delete posts and individual editions, with a confirmation step before deletion
- Title-based post URLs and a per-task practice list
- Local JSON storage for saved posts; no account or third-party service required

## Built with

- Node.js built-in HTTP server
- Vanilla JavaScript
- HTML and CSS
- JSON file storage

The app uses Node.js built-ins and has no third-party runtime dependencies.

## Run locally

**Requirements:** Node.js 18 or later.

```bash
git clone https://github.com/imranhossainit/ielts-writing-practice-studio.git
cd ielts-writing-practice-studio
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No `npm install` is needed because the project has no external dependencies.

## Try the browser demo

The [GitHub Pages demo](https://imranhossainit.github.io/ielts-writing-practice-studio/public/) runs as a static site. Demo posts are stored only in the current browser's local storage. The local Node.js version is the one that saves published posts to `data/posts.json`.

## How data is stored

- Published practice posts and editions are saved in `data/posts.json`.
- Unsubmitted question and answer drafts, the active timer, and the pane-width preference are kept in this browser's local storage.
- Personal practice data is excluded from Git by `.gitignore`.

This is a single-user local app. Its `localhost` post links work on the computer running the server; they are not public links. A hosted, multi-device version would need a deployed backend and persistent shared storage.

## Project structure

```text
.
├── public/
│   ├── app.js              # Page rendering, editor interactions, and browser drafts
│   ├── index.html          # App shell
│   ├── styles.css          # Base visual styles
│   └── styles-extra.css    # Exam workspace, responsive layout, and modal styles
├── data/                   # Created automatically for local JSON data
├── server.js               # Local HTTP server and post API
├── package.json
└── README.md
```

## Project status

This is a personal portfolio project and a work in progress. Current focus: making timed writing practice feel familiar, keeping drafts safe, and making revisions easy to compare.
