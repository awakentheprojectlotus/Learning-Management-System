'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { ensureDb, writeDb } = require('./seed');

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_BODY = 1024 * 256;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

let db = ensureDb(false);

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    name: user.name,
    nameEn: user.nameEn,
    teacherId: user.teacherId || null,
    studentId: user.studentId || null
  };
}

function publicState() {
  return {
    meta: db.meta,
    subjects: db.subjects,
    teachers: db.teachers,
    students: db.students,
    classes: db.classes,
    activity: db.activity,
    version: db.meta.seededAt
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (err) {
        reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function findClass(classId) {
  return db.classes.find((c) => c.id === classId);
}

function logActivity(type, text, textEn, ref) {
  db.activity.unshift({
    id: `act-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: db.meta.today,
    type,
    text,
    textEn,
    ref
  });
  db.activity = db.activity.slice(0, 20);
}

function touch() {
  db.meta.updatedAt = new Date().toISOString();
  writeDb(db);
}

async function handleApi(req, res, url) {
  const route = `${req.method} ${url.pathname}`;

  if (route === 'GET /api/health') {
    return json(res, 200, { ok: true, uptime: process.uptime() });
  }

  if (route === 'GET /api/state') {
    return json(res, 200, publicState());
  }

  if (route === 'POST /api/login') {
    const body = await readBody(req);
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    const user = db.users.find((u) => u.username.toLowerCase() === username && u.password === password);
    if (!user) return json(res, 401, { error: 'အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။ / Invalid username or password.' });
    return json(res, 200, { user: sanitizeUser(user) });
  }

  if (route === 'POST /api/attendance') {
    const body = await readBody(req);
    const cls = findClass(body.classId);
    if (!cls) return json(res, 404, { error: 'Class not found' });
    const session = cls.sessions.find((s) => s.lessonId === body.lessonId);
    if (!session) return json(res, 404, { error: 'Session not found' });
    if (!cls.studentIds.includes(body.studentId)) return json(res, 400, { error: 'Student is not enrolled in this class' });
    if (!['present', 'late', 'absent'].includes(body.status)) return json(res, 400, { error: 'Invalid attendance status' });
    session.records[body.studentId] = body.status;
    const lesson = cls.lessons.find((l) => l.id === session.lessonId);
    logActivity(
      'attendance',
      `${cls.nameMm} — “${lesson ? lesson.title : 'သင်ခန်းစာ'}” တက်ရောက်မှု ပြင်ဆင်ပြီး`,
      `Attendance updated for ${cls.name}`,
      cls.id
    );
    touch();
    return json(res, 200, { ok: true, session });
  }

  if (route === 'POST /api/lessons/complete') {
    const body = await readBody(req);
    const cls = findClass(body.classId);
    if (!cls) return json(res, 404, { error: 'Class not found' });
    const lesson = cls.lessons.find((l) => l.id === body.lessonId);
    if (!lesson) return json(res, 404, { error: 'Lesson not found' });
    if (!cls.studentIds.includes(body.studentId)) return json(res, 400, { error: 'Student is not enrolled in this class' });
    const set = new Set(lesson.completedBy);
    if (body.done) set.add(body.studentId);
    else set.delete(body.studentId);
    lesson.completedBy = [...set];
    logActivity('lesson', `${cls.nameMm} — ${lesson.title} တိုးတက်မှု မွမ်းမံပြီး`, `Lesson progress updated for ${cls.name}`, cls.id);
    touch();
    return json(res, 200, { ok: true, lesson });
  }

  if (route === 'POST /api/assessments/score') {
    const body = await readBody(req);
    const cls = findClass(body.classId);
    if (!cls) return json(res, 404, { error: 'Class not found' });
    const assessment = cls.assessments.find((a) => a.id === body.assessmentId);
    if (!assessment) return json(res, 404, { error: 'Assessment not found' });
    if (!cls.studentIds.includes(body.studentId)) return json(res, 400, { error: 'Student is not enrolled in this class' });
    if (body.score === null || body.score === '') {
      assessment.scores[body.studentId] = null;
    } else {
      const score = Number(body.score);
      if (!Number.isFinite(score) || score < 0 || score > assessment.maxScore) {
        return json(res, 400, { error: `Score must be between 0 and ${assessment.maxScore}` });
      }
      assessment.scores[body.studentId] = Math.round(score * 2) / 2;
    }
    logActivity(
      'assessment',
      `${cls.nameMm} — ${assessment.title} အမှတ် မွမ်းမံပြီး`,
      `Score updated for ${cls.name} — ${assessment.titleEn}`,
      cls.id
    );
    touch();
    return json(res, 200, { ok: true, assessment });
  }

  return json(res, 404, { error: 'API route not found' });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/') pathname = '/index.html';
  const filePath = path.resolve(PUBLIC_DIR, `.${pathname}`);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== path.join(PUBLIC_DIR, 'index.html')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (path.extname(filePath) === '') {
        fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (e2, html) => {
          if (e2) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('Not found');
          }
          res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
          res.end(html);
        });
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-store' : 'public, max-age=60'
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch((err) => {
      const status = err.status || 500;
      if (status === 500) console.error(err);
      if (!res.headersSent) json(res, status, { error: err.message || 'Server error' });
    });
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Method not allowed');
  }
  serveStatic(req, res, url);
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Myanmar School LMS`);
  console.log(`  ➜  http://${HOST}:${PORT}\n`);
  console.log(`  Demo accounts`);
  console.log(`     admin    / admin123`);
  console.log(`     khinmyo  / teach123     (teacher)`);
  console.log(`     student1 / student123   (student)\n`);
});
