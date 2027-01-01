// Serves dist/ below /apple-plugins/, as it will be: `node scripts/serve.mjs [PORT]`.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".json": "application/json", ".xml": "application/xml" };
export const serve = (folder = join(import.meta.dirname, "../dist"), port = 0, base = "/apple-plugins/") => new Promise(done => {
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname), file = normalize(path.slice(base.length) + (path.endsWith("/") ? "index.html" : ""));
    const data = path.startsWith(base) && !file.startsWith("..") ? await readFile(join(folder, file)).catch(() => null) : null;
    if (data) return response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(data);
    response.writeHead(404, { "content-type": TYPES[".html"] }).end(await readFile(join(folder, "404.html")).catch(() => "404"));
  }).listen(port, "127.0.0.1", () => done({ address: `http://127.0.0.1:${server.address().port}${base}`, close: () => server.close() }));
});
if (process.argv[1] === import.meta.filename) console.log((await serve(undefined, +(process.argv[2] ?? 8090))).address);
