import http from 'node:http';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{
  try {
    const requested = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const filename = path.resolve(root, '.' + requested);
    if (!filename.startsWith(root + path.sep) && filename !== root) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    const relative = path.relative(root, filename).split(path.sep);
    if (relative.some(part=>part.startsWith('.')) || ['scripts','docs'].includes(relative[0])) {
      res.writeHead(404); res.end('Not found'); return;
    }
    let target = filename;
    try { if ((await stat(target)).isDirectory()) target = path.join(target,'index.html'); }
    catch { target = ''; }
    if (!Object.keys(types).includes(path.extname(target))) target = '';
    let body;
    try { body = await readFile(target); }
    catch {
      body = Buffer.from((await readFile(path.join(root,'404.html'),'utf8')).replace('<head>','<head><base href="/">'));
      res.writeHead(404,{'Content-Type':types['.html']});
      res.end(body); return;
    }
    res.writeHead(200,{'Content-Type':types[path.extname(target)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(400,{'Content-Type':'text/plain'}); res.end('Bad request');
  }
}).listen(port,'127.0.0.1',()=>console.log(`DHLI preview: http://127.0.0.1:${port}`));
