import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const r=read('registry.json');
for(const [key,count] of [['roles',12],['skills',30],['workflows',7]]){
 assert.equal(r[key].length,count);assert.equal(new Set(r[key].map(x=>x.id)).size,count);
 for(const x of r[key])assert(existsSync(x.path),x.path);
}
const roles=new Set(r.roles.map(x=>x.id)),skills=new Set(r.skills.map(x=>x.id));
for(const x of r.roles)for(const s of x.skills)assert(skills.has(s),s);
for(const w of r.workflows)for(const x of w.roles)assert(roles.has(x),x);
for(const x of ['prospect','evidence','campaign','message','approval','event'])assert.equal(read('schemas/'+x+'.schema.json').type,'object');
function walk(p){for(const e of readdirSync(p,{withFileTypes:true})){if(['.git','node_modules'].includes(e.name))continue;const f=join(p,e.name);assert(!['private','crm'].includes(e.name),'Private data path '+f);assert(!/^(\.env(?:\..*)?)$|\.(csv|jsonl|eml|sqlite3?|db)$/i.test(e.name),'Private data path '+f);if(e.isDirectory())walk(f);}}
walk('.');
console.log('Registry, references, six schema files and private-path guard passed. Content privacy requires human review.');
