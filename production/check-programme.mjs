// Run with node production/check-programme.mjs from the published tree after regeneration.
// Change programmeReview.gameCommit only after reviewing the game diff and affected lessons.
// A source match must never mark a learning or delivery check complete.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const records=JSON.parse(read('blueprint-records.json')),manifest=JSON.parse(read('publication-manifest.json'));
const {programmeReview:review,learningPlanner:{rows,stages}}=records;
assert.ok(review?.gameCommit,'Restore the programme review before release');
assert.deepEqual(review,manifest.readerReview);
assert.equal(records.revision,manifest.revision);
for(const group of [rows,stages,records.curriculum,records.decisions,records.experiences]){
 assert.equal(new Set(group.map(x=>x.id)).size,group.length,'Duplicate record ID');
}
assert.deepEqual(stages.map(s=>s.phase),Array.from({length:12},(_,i)=>i));
const planner=new Map(rows.map(x=>[x.id,x]));
for(const c of records.curriculum)assert.equal(planner.get(c.id)?.title,c.text,c.id);
for(const row of rows)if(row.parentId)assert.ok(planner.has(row.parentId),row.id);
const md=read(review.plan);
const tasks=[...md.matchAll(/^- \[([ x])\] (\S+) · (.+?) \| (.+)$/gm)];
assert.ok(tasks.length && new Set(tasks.map(x=>x[2])).size===tasks.length,'Invalid task IDs');
const purposes=md.split('## Four ways to train,')[1].split('\n## ')[0];
assert.deepEqual([...purposes.matchAll(/^- (.+?) ·/gm)].map(x=>x[1]),['Notes','Arcade','Juniper’s Kitchen','Portfolio']);
for(const path of ['blueprint-records.json','index.html',review.plan,'production/blueprint-entry.js','production/blueprint-entry.css','production/market-foundations-20261214.js']){
 const digest=createHash('sha256').update(read(path)).digest('hex');
 assert.equal(digest,manifest.files.find(x=>x.path===path)?.sha256,path);
 if(path==='blueprint-records.json')assert.equal(digest,manifest.recordSha256);
}
const requiredCriteria=[...Array.from({length:5},(_,i)=>'D'+String(i+1).padStart(2,'0')),...Array.from({length:14},(_,i)=>'A'+String(i+1).padStart(2,'0'))];
for(const id of requiredCriteria) assert.equal([...md.matchAll(new RegExp('^.*\\b'+id+'\\b.*$','gm'))].length>=1,true,'Missing current criterion '+id);
assert.ok(review.alignmentReview,'Scoped current-authority review required');
const alignment=JSON.parse(read(review.alignmentReview));
assert.deepEqual(alignment.criteria.map(x=>x.criterion),requiredCriteria);
assert.equal(alignment.sourceGameCommit,review.gameCommit);
assert.equal(alignment.sourceSha256,createHash('sha256').update(md).digest('hex'));
for(const c of alignment.criteria) assert.ok(c.review?.length>30 && c.disposition==='reviewed-for-scoped-change');
assert.ok(alignment.unacceptedConditions.length>=3,'School and learning acceptance remain separate');
console.log('Programme checks passed.',tasks.filter(x=>x[1]==='x').length,'of',tasks.length,'checks marked complete.');
if(process.argv.includes('--online')){
 const r=await fetch('https://api.github.com/repos/Emmanuel-ICT-Support/GTCEM-Career-Empire/commits/main');
 assert.ok(r.ok,'Unable to confirm the game version');
 assert.equal((await r.json()).sha,review.gameCommit,'Review game changes before release');
}
