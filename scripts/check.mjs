import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { specialties, doctors, WHATSAPP } from './content.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const manifest=JSON.parse(await readFile(path.join(root,'scripts/page-manifest.json'),'utf8'));
assert.equal(specialties.length,13);
assert.equal(doctors.length,5);
const titles=new Set();
const imageMetadata=JSON.parse(await readFile(path.join(root,'scripts/image-manifest.json'),'utf8'));
let links=0;
for(const page of [...manifest,{slug:'',file:'404.html'}]){
  const filename=path.join(root,page.file||path.join(page.slug,'index.html'));
  const html=await readFile(filename,'utf8');
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`${filename}: requires one H1`);
  assert(html.includes('<main id="main">'),`${filename}: main landmark missing`);
  assert(html.includes('name="description"'),`${filename}: description missing`);
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title&&!titles.has(title),`${filename}: duplicate/missing title`);titles.add(title);
  assert(!/\[bookingpress_form\]|http:\/\/localhost|href="#"/.test(html),`${filename}: broken placeholder`);
  assert(!/<(?:script|link|img)[^>]+(?:src|href)="https?:/i.test(html),`${filename}: remote runtime dependency`);
  assert(!/<form[^>]+method="(?:get|post)"/.test(html),`${filename}: planner may transmit data`);
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=match[1].replaceAll('&amp;','&');
    if (/^(https?:|tel:|mailto:|data:)/.test(url)) continue;
    const [request,fragment]=url.split('#');
    const file=request.split('?')[0];
    const target=file?path.resolve(path.dirname(filename),file):filename;
    assert(target.startsWith(root+path.sep),`Link escaped site: ${url}`);
    assert((await stat(target)).isFile(),`Missing file ${url} from ${filename}`);links++;
    if(fragment){const linked=await readFile(target,'utf8');assert(linked.includes(`id="${fragment}"`),`Missing anchor ${url}`);}
  }
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,ids.length,`${filename}: duplicate IDs`);
  for(const img of html.matchAll(/<img\b[^>]*>/g))assert(/\balt="[^"]+"/.test(img[0])&&/\bwidth="\d+"/.test(img[0])&&/\bheight="\d+"/.test(img[0]),`${filename}: incomplete image metadata`);
  for(const srcset of html.matchAll(/srcset="([^"]+)"/g)){
    for(const candidate of srcset[1].split(',')){
      const file=candidate.trim().split(/\s+/)[0];
      assert((await stat(path.resolve(path.dirname(filename),file))).isFile(),`Missing responsive image: ${file}`);
    }
  }
  assert(/class="(?:banner-photo|hero-cc-photo)[ "]/.test(html),`${filename}: hero image missing`);
  assert(html.includes('class="mobile-care-bar"'),`${filename}: mobile patient actions missing`);
  for(const cls of ['wa-float','emergency-strip','mega-menu','top-bar'])assert(html.includes(`class="${cls}"`),`${filename}: ${cls} missing`);
  for(const wa of html.matchAll(/wa\.me\/(\d+)/g))assert.equal(wa[1],WHATSAPP,`${filename}: WhatsApp link uses wrong number`);
}
const home=await readFile(path.join(root,'index.html'),'utf8');
assert.equal((home.match(/class="coe-card\b/g)||[]).length,13,'Expected 13 centre-of-excellence cards');
assert.equal((home.match(/data-count="/g)||[]).length,8,'Expected eight hospital counters');
assert(home.includes('data-wa-form'),'Homepage booking form missing');
assert.equal((home.match(/class="insurer"/g)||[]).length>=9,true,'Insurance panel missing');
const directory=await readFile(path.join(root,'specialities/index.html'),'utf8');
assert.equal((directory.match(/class="specialty-photo"/g)||[]).length,13,'Every specialty needs its contextual image');
const checkups=await readFile(path.join(root,'health-packages/index.html'),'utf8');
assert.equal((checkups.match(/class="package-photo"/g)||[]).length,7,'Every package needs an image');
let imageBytes=0;
for(const [name,meta] of Object.entries(imageMetadata)){
  const size=(await stat(path.join(root,'assets/images',name))).size;
  assert(size<100000,`${name}: main image exceeds 100 KB`);
  assert(meta.width<=960&&meta.alt&&meta.source.startsWith('https://dhli.in/'),`${name}: incomplete image metadata`);
  imageBytes+=size;
  if(meta.small){const small=(await stat(path.join(root,'assets/images',meta.small))).size;assert(small<30000,`${meta.small}: card image exceeds 30 KB`);imageBytes+=small;}
}
assert(imageBytes<700000,'Contextual image set exceeds 700 KB');
const css=(await stat(path.join(root,'assets/css/styles.css'))).size;
const js=(await stat(path.join(root,'assets/js/main.js'))).size;
assert(css<56*1024,`CSS budget exceeded: ${css}`);
assert(js<11000,`JS budget exceeded: ${js}`);
const client=await readFile(path.join(root,'assets/js/main.js'),'utf8');
assert(!/\bfetch\(|XMLHttpRequest|localStorage|sessionStorage|innerHTML/.test(client),'Unexpected network/storage/HTML injection in client');
console.log(`PASS: ${manifest.length+1} HTML files; ${links} local references; 13 specialties; 5 doctor profiles; unique titles; image metadata; local-only forms.`);
console.log(`Shared assets: CSS ${(css/1024).toFixed(1)} KB; JS ${(js/1024).toFixed(1)} KB (uncompressed).`);
console.log(`PASS: 13 centres of excellence; 8 counters; 13 department photos; seven package photos; responsive image files. New image set: ${(imageBytes/1024).toFixed(1)} KB.`);
