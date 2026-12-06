import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve('.');
const port = Number(process.env.PORT || 8080);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function resolveFilePath(requestUrl) {
  let pathname;
  try {
    const url = new URL(requestUrl, `http://localhost:${port}`);
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }
  const safePath = normalize(pathname).replace(/^([/\\.])+/, '');
  const requestedPath = resolve(join(root, safePath || 'index.html'));

  if (requestedPath !== root && !requestedPath.startsWith(root + sep)) {
    return null;
  }

  if (existsSync(requestedPath) && statSync(requestedPath).isDirectory()) {
    return join(requestedPath, 'index.html');
  }

  if (existsSync(requestedPath)) {
    return requestedPath;
  }

  return join(root, '404.html');
}

const server = createServer((request, response) => {
  const filePath = resolveFilePath(request.url || '/');

  if (!filePath || !existsSync(filePath)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  const is404 = filePath.endsWith('404.html') && request.url !== '/404.html';
  response.writeHead(is404 ? 404 : 200, {
    'Content-Type': contentTypes[extname(filePath)] || 'application/octet-stream',
  });
  createReadStream(filePath).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Static dev server listening on http://localhost:${port}`);
});