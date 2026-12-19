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
- Private per-account cloud storage on the hosted site, protected by database row-level security
- Local JSON storage for the single-user Node.js version

## Built with

- Node.js built-in HTTP server
- Vanilla JavaScript
- HTML and CSS
- JSON file storage for local use
- Supabase Auth and Postgres Row Level Security for the hosted account version

The Node.js version uses built-in modules only. The hosted version loads the Supabase JavaScript client from a CDN.

## Run locally

**Requirements:** Node.js 18 or later.

```bash
git clone https://github.com/imranhossainit/ielts-writing-practice-studio.git
cd ielts-writing-practice-studio
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No `npm install` is needed because the project has no external dependencies.

## Try the browser demo

The [GitHub Pages app](https://imranhossainit.github.io/ielts-writing-practice-studio/) runs as a static site. Once configured, it uses Supabase Auth and row-level database policies for private per-account posts. See [`SUPABASE_SETUP.md`](SUPABASE_SETUP.md). The local Node.js version continues to save posts to `data/posts.json`.

## How data is stored

- In the local Node.js version, posts and editions are saved in `data/posts.json`.
- On the hosted site, posts are saved in Supabase and protected by per-account database policies.
- Unsubmitted question and answer drafts, the active timer, and the pane-width preference are kept in this browser's local storage.
- Personal practice data is excluded from Git by `.gitignore`.

The local Node.js app is single-user; its `localhost` post links work on the computer running the server. The public GitHub Pages app uses account-owned Supabase records after setup.

## Project structure

```text
.
├── public/
│   ├── app.js              # Page rendering, editor interactions, and browser drafts
│   ├── index.html          # App shell
│   ├── supabase-config.js  # Public Supabase URL and publishable key
│   ├── styles.css          # Base visual styles
│   └── styles-extra.css    # Exam workspace, responsive layout, and modal styles
├── supabase/
│   └── schema.sql          # Account-owned table and row-level security policies
├── data/                   # Created automatically for local JSON data
├── server.js               # Local HTTP server and post API
├── SUPABASE_SETUP.md
├── package.json
└── README.md
```

## Account privacy

The public site requires sign-in once Supabase is configured. Database row-level security scopes every post to its owner for reading, editing, and deleting. The browser uses only the Supabase publishable key; a service-role or secret key must never be placed in public files. See the [setup guide](SUPABASE_SETUP.md).

## Project status

This is a personal portfolio project and a work in progress. Current focus: making timed writing practice feel familiar, keeping drafts safe, and making revisions easy to compare.
