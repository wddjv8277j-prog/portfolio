const fs = require('node:fs');
const path = require('node:path');
const out = 'dist';
fs.mkdirSync(out, {recursive:true});
const pages = fs.readdirSync('.').filter(f=>f.endsWith('.html'));
const sources = [...pages, ...['css','js'].flatMap(d=>fs.readdirSync(`assets/${d}`).map(f=>`assets/${d}/${f}`))];
const refs = sources.map(f=>fs.readFileSync(f,'utf8')).join('\n');
function copy(src, dest=src) {
  if(fs.statSync(src).size>25*1024*1024) throw Error(`Oversized: ${src}`);
  const target = path.join(out,dest);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(src,target);
}
for(const file of sources) copy(file);
for(const dir of ['img','video','files']) {
  const root = `assets/${dir}`;
  for(const item of fs.readdirSync(root,{recursive:true})) {
    const src = path.join(root,item);
    if(!fs.statSync(src).isFile() || !refs.includes(path.basename(src))) continue;
    if(item==='cs-demo-trim.mp4') copy('assets/video/cs-demo-pages.mp4',src);
    else copy(src);
  }
}
for(const [,ref] of refs.matchAll(/(?:src|href|data-src|poster)=["'](assets\/[^"'?#]+)["']/g)) {
  if(!fs.existsSync(path.join(out,ref))) throw Error(`Missing asset: ${ref}`);
}
console.log(`Built ${pages.length} pages`);
