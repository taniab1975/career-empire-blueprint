// The two reading paths use the same curriculum record and design checklist.
// The public guide never opens a learner account or reads any student data.
(()=>{
const q=new URLSearchParams(location.search),view=q.get('view'),main=document.getElementById('root');
const teacher='?view=teacher',designer='?view=designer',archive='?view=overview#overview';

const plan=k=>'?view=blueprint&topic=year&marketPlan='+k+'#year';
const phase=/^(?:[0-9]|1[01])$/.test(q.get('phase'))?q.get('phase'):'1';
const routes=[['Teacher',teacher],['Game designer',designer]];
if(!['teacher','designer'].includes(view)&&(view||location.hash||q.has('topic'))){
 const links=document.createElement('nav');links.className='ce-switch';links.setAttribute('aria-label','Blueprint reading paths');
 links.innerHTML='<a href="./">Blueprint home</a><span style="color:white">Reference · dated reviews reflect earlier releases</span><a href="?view=teacher">Teacher</a><a href="?view=designer">Game designer</a>';
 document.body.prepend(links);
 const script=document.createElement('script');script.type='module';script.src=main.dataset.reader;document.head.append(script);
 return;
}
document.documentElement.classList.add('ce-path');
const base='https://emmanuel-ict-support.github.io/GTCEM-Career-Empire/';
const market=base+'playable-3d/?experience=night-market&marketReturn=1';
const icon=(type)=>'<svg aria-hidden="true" viewBox="0 0 36 36" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+(type==='teacher'?'<path d="M18 10Q12 5 3 7v21q9-2 15 3 6-5 15-3V7q-9-2-15 3v21M8 13l5 1m-5 5 5 1m10-6 5-1m-5 7 5-1"/>':'<path d="M4 6h10v8H4zM22 22h10v8H22zM14 10h8a4 4 0 010 8h-9a4 4 0 000 8h9m-4-4 4 4-4 4"/>')+'</svg>';
const top='<header><a class="ce-logo" href="./">Career Empire <span>Blueprint</span></a><nav aria-label="Reading path">'+routes.map(([name,path])=>'<a href="'+path+'&phase='+phase+'" '+(view&&path==='?view='+view?'aria-current="page"':'')+'>'+name+'</a>').join('')+'</nav></header>';
const render=(title,body)=>{
 document.title=title+' · Career Empire Blueprint';
 main.innerHTML=top+'<main>'+body+'</main><footer>Year 12 Careers and Employability <a href="'+archive+'">Reference library &amp; earlier reviews ↗</a></footer>';
};
const heading=(tag,title,desc)=>'<div class="ce-intro"><small>'+tag+'</small><h1>'+title+'</h1><p>'+desc+'</p></div>';
if(!view){
 render('Home',heading('YEAR 12   /   CAREERS AND EMPLOYABILITY','One blueprint, two ways in','Choose the view that fits what you’re doing today.')+
 '<div class="ce-doors"><a href="'+teacher+'">'+icon('teacher')+'<small>TEACHER</small><h2>Plan a lesson</h2><p>See the programme of learning, what students will experience and what to teach. Check which records you can access.</p><b>Open the teaching guide →</b></a><a href="'+designer+'">'+icon('designer')+'<small>GAME DESIGNER</small><h2>Track the build</h2><p>See what’s agreed, what still needs building and how to test it. Review game decisions and outstanding work.</p><b>Open the design checklist →</b></a></div>');
 return;
}
const lessons=[
['Explore the campus, choose a character and try the picture clues.','Introduce the course, the six employability skill families and how to get help. Allow a ready-made character.','Can students find a destination, return and explain one thing they want to learn?'],
['A new worker meets Mara, sets up three tables and notices a queue at Juniper’s Kitchen. Students can revisit the same idea in Notes and Arcade.','Start with the off-screen challenge below. After reflection, teach the concept, five ways to show initiative and three benefits.','Ask for an example of going beyond an assigned job. Change the context and ask who benefits and why.'],
['Compare how a change in the town affects different jobs.','Model how to separate an industry from an occupation and assess a dated source about a megatrend.','Ask for a comparison that links a trend, a change at work and evidence for a possible pathway.'],
['Compare fictional workers with different strengths and commitments.','Model a trade-off between personal and professional risk. Look for evidence of inclusion and flexibility.','Ask for a preferred direction, an alternative and a question to ask an employer.'],
['An unexpected expense disrupts a fictional income and spending plan.','Demonstrate how to compare planned and actual costs over the same period.','Check the revised budget and ask why one adjustment makes the plan workable.'],
['Respond to a job advertisement using relevant examples.','Model how to identify selection criteria, tailor a cover letter and check a submission.','Look for a specific link between a requirement, a claim and the student’s evidence.'],
['Return to Mara with a team and test a change to the queue.','Invite several solutions. Agree roles and boundaries, then introduce a changed constraint.','Ask each learner what they contributed, how the team checked the result and what they would change.'],
['Compare two workplaces using their policies and everyday practices.','Model how to check claims about workplace culture and inclusion.','Ask students to defend their shortlist using evidence and prepare questions for an employer.'],
['Rehearse an interview and consider an offer.','Model the interview stages, a relevant example and a useful question for the employer.','Observe a rehearsal or accessible alternative and ask students to explain their next decision.'],
['Check job conditions, then respond to a concern at induction.','Use current verified workplace sources. Distinguish a missing detail from an issue that needs escalation.','Ask students to identify the condition, supporting source and appropriate person to contact.'],
['Receive feedback on a task and try it again.','Model asking for clarification, deciding on a goal and reviewing a second attempt.','Compare the two attempts. Ask which feedback changed the result.'],
['A change in the industry alters a pathway the learner previously chose.','Model a revised plan and a small professional learning activity.','Look for a feasible next step and evidence that the learner applied and shared something new.']
];
const opening='<section class="ce-lesson"><small>FIRST LESSON   /   BEFORE OPENING THE GAME</small><h2>The Unclaimed Challenge</h2><blockquote>“You have 25 minutes to make this space more useful, welcoming or enjoyable for other students.”</blockquote><p>Use an agreed space on the oval or indoors. Set out cardboard, tape, paper and markers. Explain safety boundaries and pack-up. Keep this planning page off the projector.</p><p><b>Observe.</b> Leave teams and roles open. Notice quiet contributions, suggestions and responses to setbacks. Keep the topic and learning goals for the debrief.</p><p><b>Reflect, then reveal.</b> Ask “What changed because someone acted without being asked?” Name initiative, link actions to the glossary, then open the Markets.</p></section>';
const access='<section class="ce-access"><h2>What can I see?</h2><p><b>Students · My Life.</b> My Progress shows exploration milestones. My Work holds practice items, separate from the real-life Portfolio. The Market Initiative log counts practice across five behaviours.</p><p><b>Teachers · existing dashboard.</b> The dashboard includes engagement, module progress and evidence review. This public guide shows examples only. The current guest pilot gives teachers no named class feed.</p><p><b>Planned connection.</b> Extend My Life and the existing teacher dashboard with the same curriculum items. Keep hints, attempts and independent evidence distinct. Class access depends on approved sign-in and permissions.</p><div class="ce-links"><a href="?view=student-progress#student-progress">Student view guide</a><a href="?view=teacher-dashboard#teacher-dashboard">Teacher dashboard guide</a></div></section>';
async function programme(){
 const res=await fetch('./blueprint-records.json',{cache:'no-cache'});if(!res.ok)throw Error();
 const data=await res.json(),stages=data.learningPlanner.stages;
 const stage=stages.find(s=>String(s.phase)===q.get('phase'))||stages.find(s=>s.phase===1);
 const num=stage.phase, info=lessons[num],night=num===1;
 const options=[...new Set(stages.map(s=>s.unit))].map(unit=>'<optgroup label="'+unit+'">'+stages.filter(s=>s.unit===unit).map(s=>'<option value="'+s.phase+'" '+(s===stage?'selected':'')+'>'+String(s.phase).padStart(2,'0')+' · '+s.title+'</option>').join('')+'</optgroup>').join('');
 const title=night?'Night Markets · Initiative':stage.title;
 const strip='<div class="ce-picker"><label for="ce-phase">Programme of learning</label><select id="ce-phase">'+options+'</select></div>';
 const change=()=>document.getElementById('ce-phase').onchange=e=>location.assign('?view='+view+'&phase='+e.target.value);
 return {stage,num,info,night,strip,title,change,review:data.programmeReview};
}
async function teaching(){
 const {stage,num,info,night,strip,title,change}=await programme();
 const purposes=night?window.cePurposes(await window.ceMarketPlan).map(([name,words])=>'<p><b>'+name+'</b>'+words+'</p>').join(''):'';
 const overview='<section class="ce-lesson"><h2>Lesson at a glance</h2>'+['What students experience','What to teach','What to look for'].map((s,i)=>'<p><b>'+s+'</b>'+info[i]+'</p>').join('')+'</section>';
 const extra=night?'<details><summary>Four ways to practise after the challenge</summary>'+purposes+'</details><details><summary>What students need to learn about initiative</summary><p><b>Five ways</b>Being proactive, identifying ways to improve current work practices, vocalising your opinions, helping fellow workers and seeking more responsibilities.</p><p><b>Three benefits</b>Increased empowerment and recognition, increased efficiency and new work opportunities such as promotion.</p><p><b>Check transfer</b>Why could a new pickup system improve efficiency? How could testing it support the worker’s career development?</p></details>':'';
 render('Teaching guide',strip+heading('TEACHER   /   '+stage.unit.toUpperCase()+'   /   PHASE '+String(num).padStart(2,'0'),title,stage.purpose)+'<div class="ce-columns"><div>'+(night?opening:'')+overview+extra+'</div><aside>'+(night?'<a class="ce-primary" href="'+market+'" target="_blank" rel="noopener">Open the Market after reflection ↗</a>':'<p class="ce-note">Programme outline for planning. Confirm available activities before teaching.</p>')+access+'</aside></div>');
 change();
}
async function designing(){
 const {stage,num,night,strip,title,change,review}=await programme();
 if(!night){
  render('Game design',strip+heading('GAME DESIGNER   /   PHASE '+String(num).padStart(2,'0'),title,stage.purpose)+'<div class="ce-columns"><section><h2>Design brief</h2><p>'+stage.decision+'</p><p>'+stage.product+'</p></section><aside><h2>Review needed</h2><p>This phase has a programme outline. Its current build and classroom checks have yet to be reconciled.</p><div class="ce-links"><a href="?view=teacher&phase='+num+'">Teaching guide for this phase</a><a href="?view=delivery#delivery">Whole-game development history</a><a href="?view=designer&phase=1">Night Markets checks</a></div></aside></div>');
  change();return;
 }
 const text=await window.ceMarketPlan;
 const repo='Emmanuel-ICT-Support/GTCEM-Career-Empire';
 const checks='<section><small>REVIEWED '+review.date.toUpperCase()+'</small><h2>What’s available?</h2><p>Juniper’s Kitchen, Notes, Portfolio and Arcade are accessible from the <a href="'+market+'">Market entrance</a>. Counter Rush still uses its earlier round.</p><p><b>Teaching caution</b> The shift suggests a simulated Portfolio entry. Ask for a real example instead. Guest progress can persist locally in some games.</p><p id="ce-version" role="status">Checking the game version…</p><a id="ce-diff" href="https://github.com/'+repo+'/commit/'+review.gameCommit+'">Reviewed game code ↗</a></section>';
 const tasks=[...text.matchAll(/^- \[([ x])\] (.*?) \| (.+)$/gm)];
 const done=tasks.filter(t=>t[1]==='x'),open=tasks.filter(t=>t[1]===' ');if(!open.length&&!done.length)throw Error();
 const row=t=>'<details><summary>'+(t[1]==='x'?'✓ ':'')+t[2]+'</summary><p>'+t[3]+'</p></details>';
 const next=open.length?'<section class="ce-next"><small>NEXT BUILD CHECK</small><h2>'+open[0][2]+'</h2><p>'+open[0][3]+'</p></section>':'';
 render('Game design',strip+heading('GAME DESIGNER   /   PHASE 01','Night Markets build checklist','Track design, implementation and testing. These counts describe our work, never a student’s progress.')+'<div class="ce-columns"><div>'+checks+next+'<h2>Other open checks · '+(open.length?open.length-1:0)+'</h2>'+open.slice(1).map(row).join('')+'<h2>Completed checks · '+done.length+'</h2>'+done.map(row).join('')+'</div><aside><section><small>DEVELOPMENT ONLY</small><h2>'+done.length+' of '+tasks.length+' checks complete</h2><progress value="'+done.length+'" max="'+tasks.length+'"></progress><p>Checks cover planning, access and testing. This count does not measure game completion.</p><a href="https://github.com/taniab1975/career-empire-blueprint/edit/main/production/markets-design.md">Edit checklist on GitHub ↗</a></section><section><h2>Keep one student tracker</h2><p>Extend My Life → My Progress and the existing teacher dashboard. The nine-item example uses fictional evidence.</p><div class="ce-links"><a href="'+plan('tracker')+'">Curriculum tracker demo</a><a href="?view=teacher&phase=1">Teaching guide for this phase</a><a href="?view=blueprint&topic=year&marketPlan=checklist#year">Full design reference</a><a href="'+plan('template')+'">Reusable topic template</a><a href="'+plan('vtcs')+'">EST question design</a><a href="?view=delivery#delivery">Whole-game development history</a><a href="?view=source-documents#library">Decisions and sources</a></div></section></aside></div>');
 change();
 const status=document.getElementById('ce-version'),link=document.getElementById('ce-diff');
 try{
  const result=await fetch('https://api.github.com/repos/'+repo+'/commits/main',{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6500)});
  if(!result.ok)throw Error();
  const {sha}=await result.json();
  if(!/^[a-f0-9]{40}$/.test(sha))throw Error();
  if(sha===review.gameCommit)status.textContent='Game source matches the reviewed version ('+sha.slice(0,7)+').';
  else{
   status.textContent='Game source has changed since review. Check affected lessons and tests.';
   status.className='ce-warning';link.href='https://github.com/'+repo+'/compare/'+review.gameCommit+'...'+sha;link.textContent='Compare game changes ↗';
  }
 }catch{status.textContent='Current game version unconfirmed. Last reviewed '+review.gameCommit.slice(0,7)+'.'}
}
render('Blueprint','<p role="status">Opening the '+(view==='teacher'?'teaching guide':'build checklist')+'…</p>');
(view==='teacher'?teaching():designing()).catch(()=>render('Blueprint','<p role="alert">This view could not load. <a href="">Retry</a> or <a href="'+archive+'">open the original blueprint</a>.</p>'));
})();
