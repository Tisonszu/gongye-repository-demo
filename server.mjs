import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { calculateOrder } from './src/pricing.mjs';

const files = new Map([
  ['/', ['public/index.html', 'text/html; charset=utf-8']],
  ['/app.js', ['public/app.js', 'text/javascript; charset=utf-8']],
  ['/style.css', ['public/style.css', 'text/css; charset=utf-8']]
]);
const port = Number(process.env.PORT || 4180);
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') { res.writeHead(405); res.end('Method not allowed'); return; }
  if (url.pathname === '/api/quote') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    try {
      const raw = url.searchParams.get('quantity');
      if (raw === null || !/^\d+$/.test(raw)) throw new Error('请填写有效票数');
      res.end(JSON.stringify(calculateOrder(Number(raw), url.searchParams.get('coupon') || '')));
    } catch (error) { res.statusCode = 400; res.end(JSON.stringify({ error: error.message })); }
    return;
  }
  const file = files.get(url.pathname);
  if (!file) { res.writeHead(404); res.end('Not found'); return; }
  try { const body = await readFile(new URL(file[0], import.meta.url)); res.writeHead(200, { 'Content-Type': file[1] }); res.end(body); }
  catch { res.writeHead(500); res.end('Unable to load demo'); }
});
server.listen(port, '127.0.0.1', () => console.log(`活动报名演示：http://127.0.0.1:${port}`));
