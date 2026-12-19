/** Serves the built site on this computer only, or at the address given after the port, reading each file when it's asked for, so a new build shows at once */
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..', 'build');
const port = Number(process.argv[2] ?? 4190);
const host = process.argv[3] ?? 'localhost';
const types = {
	'.css': 'text/css; charset=utf-8',
	'.html': 'text/html; charset=utf-8',
	'.ico': 'image/x-icon',
	'.jpg': 'image/jpeg',
	'.js': 'text/javascript; charset=utf-8',
	'.json': 'application/json',
	'.png': 'image/png',
	'.svg': 'image/svg+xml',
	'.webp': 'image/webp',
	'.webmanifest': 'application/manifest+json',
	'.woff2': 'font/woff2'
};

createServer(async (request, response) => {
	try {
		const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
		const file = join(root, path.endsWith('/') ? `${path}index.html` : extname(path) ? path : `${path}.html`);
		if (!file.startsWith(root + sep)) throw new Error('outside the site');
		const body = await readFile(file);
		response.writeHead(200, {
			'content-type': types[extname(file)] ?? 'application/octet-stream',
			'cache-control': 'no-store'
		});
		response.end(body);
	} catch {
		response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
	}
}).listen(port, host, () => console.log(`http://${host}:${port}`));
