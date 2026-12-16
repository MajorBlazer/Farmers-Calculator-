import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8'), js=fs.readFileSync('farm-app-v7.js','utf8');
new vm.Script(js);
assert.equal([...html.matchAll(/data-panel="/g)].length,30);
assert.equal([...html.matchAll(/class="panel"/g)].length,30);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
assert.ok(html.includes("connect-src 'none'"));assert.ok(html.includes("form-action 'none'"));
assert.doesNotMatch(html,/\bon\w+="[^"]*"/);
assert.doesNotMatch(js,/\b(innerHTML|outerHTML|eval|insertAdjacentHTML|fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB)\b/);
const cases={harvest4:[[100,2,0,30,20,10,5],[140,-5,145,.55]],cash4:[[100,...Array(12).fill([10,20]).flat()],[90,80,70,60,50,40,30,20,10,0,-10,-20,20,-120]],debt4:[[1000,0,2,0,4,0],[500,250,250,1000,1000,0]],retail4:[[1,20,2,100,0,25],[1.25,1.5,.25]],supply4:[[0,0,100,10,50,5,20],[null,10,10,10,0,100,50]],labor5:[[2,45,10,40,1.5,0],[950,0,950,950/90]],waste5:[[100,90,2,1,1],[10,10,20,70]],irrigation5:[[10,2,3,4,.5,5,10,20],[65,30,20,35]],storage5:[[100,2,3,0,1,0,0],[200,300,100,2]],insurance5:[[10,100,80,90,4,2],[80,0,20,-20]],maint6:[[100,50,10,20,20],[20,60,5,.6]],fert6:[[10,20,30,50,100,5],[0,0,0,50]],transport6:[[100,10,3,0,0,0,0,10,2],[30,3,15,-10]],plant6:[[10,1,2,3,4,5,50,10,300],[200,20,220,0]],weather6:[[10,10,100,2,0,0,0],[200,0,200,200]],expand6:[[10,20,30,0,0,100],[200,-100,30,null]],diverse6:[[10,20,5,20,10,5],[-10,null,10,.5,-20]],store6:[[100,1,2,50,0,0],[100,0,0,2]]};
let n=0;for(const m of js.matchAll(/const \w+=(\[\{id:[\s\S]*?\}\}\]);/g)){for(const s of vm.runInNewContext(m[1])){const [a,e]=cases[s.id],z=s.fn(a);assert.equal(z.length,e.length);z.forEach((v,i)=>assert.ok(v===null?e[i]===null:e[i]!==null&&Math.abs(v-e[i])<1e-8,s.id));n++;}}assert.equal(n,18);
console.log('Static security checks and 18 numerical regression cases passed.');

const inputs={};for(const [tag] of html.matchAll(/<input[^>]*>/g)){const a=k=>tag.match(new RegExp('\\b'+k+'=(?:"([^"]*)"|([^\\s>]+))'))?.slice(1).find(x=>x!==undefined)??'';inputs[a('id')]={value:a('value'),valueAsNumber:Number(a('value')),validity:{valid:true}};}
const rows={},out={};const doc={getElementById:id=>inputs[id]??(out[id]??={}),querySelectorAll:()=>[],addEventListener:()=>{}};
const legacy=js.slice(0,js.indexOf('(()=>{const specs=')).replace(/function show\(id,rows\)\{[\s\S]*?\}\nfunction calc/,'function show(id,rows){capture[id]=rows.map(x=>x[1])}\nfunction calc');
const run=()=>vm.runInNewContext(legacy,{document:doc,capture:rows});
run();
const expected={results:[738000,700000,38000,37110.64392623184,-59110.64392623184,-79110.64392623184,-59.11064392623184,4.4283924662568435],pricingout:[100000,2,2/.85,25000],machineout:[46577.45074836232,34049.894883402165,45000,50000],shipmentout:[3000,-2000,5000,5000,-7000],directout:[1500,6100,4600,7500/1.7],retentionout:[55000,30000,3.75,375,55375,65000,0],warningtoolout:[50000,1.5,.8,5,-20000],inputsout:[50500,49200,1300,505,492],cropsout:[38,100,3800,10000,6200,700/180,9],aidout:[35000,20],successionout:[1500000,350000,150000],coopout:[250000,235000,15000,3000,470]};
for(const [k,e] of Object.entries(expected)){assert.equal(rows[k].length,e.length,k);e.forEach((v,i)=>assert.ok(Math.abs(rows[k][i]-v)<1e-6,k+' '+i));}
inputs.acres.validity.valid=false;run();assert.ok(Number.isNaN(rows.results[0]));inputs.acres.validity.valid=true;
inputs.rp.valueAsNumber=0;run();assert.ok(Number.isNaN(rows.retentionout[2]));assert.ok(Number.isNaN(rows.retentionout[4]));

console.log('12 legacy calculator cases passed.');

assert.fail('Intentional branch protection verification — DO NOT MERGE');
