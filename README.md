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
- Browser-local storage on the hosted site, kept separate for each browser profile
- Local JSON storage for the single-user Node.js version

## Built with

- Node.js built-in HTTP server
- Vanilla JavaScript
- HTML and CSS
- JSON file storage for local use

The Node.js version uses built-in modules only.

## Run locally

**Requirements:** Node.js 18 or later.

```bash
git clone https://github.com/imranhossainit/ielts-writing-practice-studio.git
cd ielts-writing-practice-studio
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No `npm install` is needed because the project has no external dependencies.

## Try the browser demo

The [GitHub Pages app](https://imranhossainit.github.io/ielts-writing-practice-studio/) runs as a static site and saves posts in that browser's local storage. No account or sign-in is needed.

## How data is stored

- In the local Node.js version, posts and editions are saved in `data/posts.json`.
- On the hosted site, posts are saved in browser local storage. Other visitors using a different browser or device do not see them.
- Unsubmitted question and answer drafts, the active timer, and the pane-width preference are kept in this browser's local storage.
- Personal practice data is excluded from Git by `.gitignore`.

The local Node.js app is single-user; its `localhost` post links work on the computer running the server. Hosted browser-local posts are private to that browser profile and do not sync between devices.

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

## Privacy

GitHub Pages stores practice in each visitor's own browser. There are no accounts, passwords, or sign-out controls. Clearing browser data removes locally saved practice, so export/backup support may be useful for long-term records.

## Project status

This is a personal portfolio project and a work in progress. Current focus: making timed writing practice feel familiar, keeping drafts safe, and making revisions easy to compare.
