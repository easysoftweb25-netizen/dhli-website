// Authoring-only: exported browser assets are converted once; no image tooling runs in the website.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const inputDirectory=process.argv[2];
if(!inputDirectory) throw new Error('Pass the browser asset export directory.');
const imports=JSON.parse(readFileSync(path.join(root,'scripts/image-import.json'),'utf8'));
const metadata=JSON.parse(readFileSync(path.join(root,'scripts/image-manifest.json'),'utf8'));
const dimensions=file=>JSON.parse(execFileSync('ffprobe',['-v','quiet','-select_streams','v:0','-show_entries','stream=width,height','-of','json',file],{encoding:'utf8'})).streams[0];
for(const [name,bundle,file,source,alt] of imports){
  const input=path.join(inputDirectory,bundle,file);
  const original=dimensions(input);
  const filename=`${name}.webp`;
  const output=path.join(root,'assets/images',filename);
  const width=Math.floor(Math.min(original.width,960)/2)*2;
  execFileSync('ffmpeg',['-y','-hide_banner','-loglevel','error','-i',input,'-map_metadata','-1','-vf',`scale=${width}:-2`,'-c:v','libwebp','-quality','80',output]);
  metadata[filename]={...dimensions(output),source,alt};
  if(width>480){
    const small=`${name}-small.webp`;
    execFileSync('ffmpeg',['-y','-hide_banner','-loglevel','error','-i',output,'-map_metadata','-1','-vf','scale=480:-2','-c:v','libwebp','-quality','78',path.join(root,'assets/images',small)]);
    metadata[filename].small=small;
  }
}
writeFileSync(path.join(root,'scripts/image-manifest.json'),JSON.stringify(metadata,null,2)+'\n');
console.log(`Prepared ${Object.keys(metadata).length} contextual images with responsive variants.`);
