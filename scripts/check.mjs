#!/usr/bin/env node
// Checks the contrasts of ruban.css in both themes, and that no page adds its own colour. 0: all good.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),css=fs.readFileSync(path.join(R,'ruban.css'),'utf8');
const light={},dark={};
for(const [,n,a,b,c] of css.matchAll(/--([\w-]+):(?:light-dark\((#[0-9a-f]{6}),(#[0-9a-f]{6})\)|(#[0-9a-f]{6}));/g)){light[n]=a||c;dark[n]=b||c}
const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(a,b)=>{const [x,y]=[L(a),L(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
const P=[['on-wall','wall',4.5],...['surface','surface-2','chalk-soft'].flatMap(s=>['ink','muted','chalk','alert'].map(t=>[t,s,4.5])),['chalk-strong','chalk-soft',4.5],['on-chalk','chalk',4.5],['on-chalk','chalk-strong',4.5],['surface','ink',4.5],['on-case','case',4.5],['tape','case',4.5],['on-tape','tape',4.5],['on-major','major',4.5],['major','tape',3],['handle','tape',3],['edge','surface',3]];
let bad=0;
for(const [n,t] of [['light',light],['dark',dark]])for(const [a,b,min] of P){if(!t[a]||!t[b]){bad++;console.log(`FAIL  ${n} unknown colour: ${a} or ${b}`);continue}const r=ratio(t[a],t[b]),ok=r>=min;if(!ok)bad++;console.log(`${ok?'ok   ':'FAIL '} ${n} ${a} on ${b}: ${r.toFixed(2)} (min ${min})`)}
for(const f of ['index.html',...fs.readdirSync(path.join(R,'examples')).filter(f=>f.endsWith('.html')).map(f=>'examples/'+f)]){
  const s=fs.readFileSync(path.join(R,f),'utf8'),st=(s.match(/<style>[\s\S]*?<\/style>/g)||[]).join('')+(s.match(/style="[^"]*"/g)||[]).join('');
  const c=st.match(/#[0-9a-f]{3,8}\b/gi);if(c){bad++;console.log(`FAIL  ${f}: colour outside the variables ${[...new Set(c)].join(', ')}`)}
}
process.exit(bad?1:0);
