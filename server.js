const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'posts.json');
const PORT = Number(process.env.PORT) || 3000;
fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]\n', 'utf8');

function slugBase(title) {
  const base = String(title || 'ielts-practice').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 75) || 'ielts-practice';
  return base;
}
function uniqueSlug(title, posts, excludeId = null) {
  const base = slugBase(title); let slug = base; let suffix = 2;
  const used = new Set(posts.filter(p => p.id !== excludeId).map(p => p.slug));
  while (used.has(slug)) slug = `${base}-${suffix++}`;
  return slug;
}
function readPosts() {
  try {
    const posts = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const seen = new Set();
    return posts.map(p => {
      const base = slugBase(p.question); let slug = base; let suffix = 2;
      while (seen.has(slug)) slug = `${base}-${suffix++}`;
      seen.add(slug); return { ...p, slug };
    });
  } catch { return []; }
}
function writePosts(posts) {
  const temp = `${DATA_FILE}.tmp`;
  fs.writeFileSync(temp, `${JSON.stringify(posts, null, 2)}\n`, 'utf8');
  fs.renameSync(temp, DATA_FILE);
}
function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}
function safeStaticPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const rel = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  const full = path.resolve(ROOT, 'public', rel);
  return full.startsWith(path.resolve(ROOT, 'public') + path.sep) || full === path.resolve(ROOT, 'public', 'index.html') ? full : null;
}
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/api/posts' && req.method === 'GET') {
    const posts = readPosts().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return send(res, 200, posts);
  }
  if (url.pathname === '/api/posts' && req.method === 'POST') {
    let raw = '';
    req.on('data', chunk => { raw += chunk; if (raw.length > 1_000_000) req.destroy(); });
    req.on('end', () => {
      try {
        const input = JSON.parse(raw || '{}');
        if (!['task1','task2'].includes(input.task) || !input.question?.trim()) return send(res, 400, { error: 'Choose a task and add a question.' });
        const now = new Date().toISOString();
        const id = crypto.randomUUID();
        const posts = readPosts();
        const post = { id, slug: uniqueSlug(input.question.trim(), posts), task: input.task, question: input.question.trim(), editions: [{ answer: String(input.answer || '').trim(), createdAt: now, updatedAt: now }], createdAt: now, updatedAt: now };
        posts.push(post); writePosts(posts);
        return send(res, 201, post);
      } catch { return send(res, 400, { error: 'Invalid request.' }); }
    });
    return;
  }
  const match = url.pathname.match(/^\/api\/posts\/([\w-]+)$/);
  if (match && req.method === 'PUT') {
    let raw = '';
    req.on('data', chunk => { raw += chunk; if (raw.length > 1_000_000) req.destroy(); });
    req.on('end', () => {
      try {
        const input = JSON.parse(raw || '{}');
        const posts = readPosts(); const index = posts.findIndex(p => p.id === match[1]);
        if (index < 0) return send(res, 404, { error: 'Post not found.' });
        const old = posts[index];
        if (!input.question?.trim()) return send(res, 400, { error: 'Add a question first.' });
        const editions = [...old.editions];
        if (typeof input.answer === 'string' && input.answer.trim() && input.answer.trim() !== editions.at(-1)?.answer) {
          if (editions.length >= 3) return send(res, 409, { error: 'This post already has all 3 editions. Start a new question to keep practising.' });
          editions.push({ answer: input.answer.trim(), createdAt: new Date().toISOString() });
        }
        posts[index] = { ...old, question: input.question.trim(), slug: uniqueSlug(input.question.trim(), posts, old.id), editions, updatedAt: new Date().toISOString() };
        writePosts(posts); return send(res, 200, posts[index]);
      } catch { return send(res, 400, { error: 'Invalid request.' }); }
    });
    return;
  }
  const editionMatch = url.pathname.match(/^\/api\/posts\/([\w-]+)\/editions\/(\d+)$/);
  if (editionMatch && ['PUT','DELETE'].includes(req.method)) {
    const posts = readPosts(); const index = posts.findIndex(p => p.id === editionMatch[1]);
    if (index < 0) return send(res, 404, { error: 'Post not found.' });
    const post = posts[index]; const editionIndex = Number(editionMatch[2]);
    if (!post.editions[editionIndex]) return send(res, 404, { error: 'Edition not found.' });
    if (req.method === 'DELETE') post.editions.splice(editionIndex, 1);
    else {
      let raw = '';
      req.on('data', chunk => { raw += chunk; if (raw.length > 1_000_000) req.destroy(); });
      req.on('end', () => {
        try {
          const input = JSON.parse(raw || '{}');
          if (typeof input.answer !== 'string' || !input.answer.trim()) return send(res, 400, { error: 'An edition cannot be empty.' });
          post.editions[editionIndex] = { ...post.editions[editionIndex], answer: input.answer.trim(), updatedAt: new Date().toISOString() };
          post.updatedAt = new Date().toISOString(); writePosts(posts); return send(res, 200, post);
        } catch { return send(res, 400, { error: 'Invalid request.' }); }
      });
      return;
    }
    post.updatedAt = new Date().toISOString(); writePosts(posts); return send(res, 200, post);
  }
  if (match && req.method === 'DELETE') {
    const posts = readPosts(); const index = posts.findIndex(p => p.id === match[1]);
    if (index < 0) return send(res, 404, { error: 'Post not found.' });
    const [deleted] = posts.splice(index, 1); writePosts(posts); return send(res, 200, deleted);
  }
  if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'Not found.' });
  let file = safeStaticPath(url.pathname);
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    if (url.pathname.startsWith('/post/') || url.pathname.startsWith('/new/') || url.pathname.startsWith('/task/')) file = path.join(ROOT, 'public', 'index.html');
    else return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
  }
  send(res, 200, fs.readFileSync(file), mime[path.extname(file)] || 'application/octet-stream');
});
server.listen(PORT, '127.0.0.1', () => console.log(`IELTS Writing Studio: http://localhost:${PORT}`));
