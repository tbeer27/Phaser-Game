import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const routes = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/src/game.js', ['src/game.js', 'text/javascript; charset=utf-8']],
  ['/vendor/phaser.min.js', ['node_modules/phaser/dist/phaser.min.js', 'text/javascript; charset=utf-8']]
]);
const server = createServer(async (req, res) => {
  const route = routes.get(new URL(req.url, 'http://localhost').pathname);
  if (!route || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404); return res.end('Not found');
  }
  try {
    const data = await readFile(fileURLToPath(new URL(route[0], import.meta.url)));
    res.writeHead(200, { 'Content-Type': route[1], 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(503); res.end('Run npm install before starting the game.');
  }
});
server.listen(8000, '0.0.0.0', () => console.log('Game preview: http://localhost:8000'));

