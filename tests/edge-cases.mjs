import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const js=fs.readFileSync('farm-app-v7.js','utf8');
const f={};for(const m of js.matchAll(/const \w+=(\[\{id:[\s\S]*?\}\}\]);/g))for(const s of vm.runInNewContext(m[1]))f[s.id]=s.fn;
const cases=[
['harvest4',[0,2,0,30,20,10,5],[-60,-5,-55,null]],
['cash4',[-100,...Array(24).fill(0)],[...Array(12).fill(-100),100,0]],
['debt4',[1000,0,1,0,1,0],[1000,1000,0,1000,1000,0]],
['retail4',[1,100,2,100,0,25],[null,1.5,null]],
['supply4',[10,0,10,0,10,0,20],[null,null,null,null,0,0,0]],
['labor5',[0,40,10,40,1.5,0],[0,0,0,null]],
['waste5',[10,11,2,1,1],null],
['storage5',[100,2,3,0,1,100,0],[200,0,-200,null]],
['expand6',[0,20,30,0,0,100],[0,0,null,null]],
['store6',[100,1,2,0,0,0],[0,-100,null,null]]
];for(const [id,a,e] of cases){const z=f[id](a);if(e===null){assert.equal(z,null,id);continue}assert.equal(z.length,e.length,id);e.forEach((v,i)=>assert.ok(v===null?z[i]===null:Math.abs(z[i]-v)<1e-8,id+' '+i));}console.log('10 additional edge cases passed');
