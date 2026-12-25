// The three reading paths use the same curriculum record and design checklist.
// The public guide never opens a learner account or reads any student data.
(()=>{
const q=new URLSearchParams(location.search),view=q.get('view'),main=document.getElementById('root');
const teacher='?view=teacher',designer='?view=designer',archive='?view=overview#overview';

const plan=k=>({template:'./production/module-template.html',vtcs:'./production/module-template.html#vtcs',tracker:'./production/module-template.html#tracker'})[k]||'?view=blueprint&topic=year&marketPlan='+k+'#year';
const phase=/^(?:[0-9]|1[01])$/.test(q.get('phase'))?q.get('phase'):'1';
const routes=[['The Big Picture','?view=picture'],['Teach the Program',teacher],['Design the Games',designer]];
if(!['teacher','designer','picture','challenge'].includes(view)&&(view||location.hash||q.has('topic'))){
 const links=document.createElement('nav');links.className='ce-switch';links.setAttribute('aria-label','Blueprint reading paths');
 links.innerHTML='<a href="?view=blueprint&amp;topic=year#year">Phase Walkthroughs</a><a href="./production/game-framework.html">Master game framework</a><a href="./production/module-template.html">Module template</a><a href="./">Blueprint home</a><span style="color:white">Reference · dated reviews reflect earlier releases</span><a href="?view=teacher">Teach the Program</a><a href="?view=picture">The Big Picture</a><a href="?view=designer">Design the Games</a>';
 document.body.prepend(links);
 const script=document.createElement('script');script.type='module';script.src=main.dataset.reader;document.head.append(script);
 return;
}
document.documentElement.classList.add('ce-path');
const base='https://emmanuel-ict-support.github.io/GTCEM-Career-Empire/';
const market=base+'playable-3d/?experience=night-market&marketReturn=1';
const top='<header><a class="ce-logo" href="./">Career Empire <span>Blueprint</span></a><nav aria-label="Reading path"><a href="?view=blueprint&amp;topic=year#year">Phase Walkthroughs</a><a href="./production/game-framework.html">Master game framework</a><a href="./production/module-template.html">Module template</a>'+routes.map(([name,path])=>'<a href="'+path+'&phase='+phase+'" '+(view&&path==='?view='+view?'aria-current="page"':'')+'>'+name+'</a>').join('')+'</nav></header>';
const render=(title,body)=>{
 document.title=title+' · Career Empire Blueprint';
 main.innerHTML=top+'<main>'+body+'</main><footer>Year 12 Careers and Employability <a href="'+archive+'">Reference library &amp; earlier reviews ↗</a></footer>';
};
const heading=(tag,title,desc)=>'<div class="ce-intro"><small>'+tag+'</small><h1>'+title+'</h1><p>'+desc+'</p></div>';
if(view==='challenge'){
 import('./present.mjs?v=2').then(m=>m.present(main,market)).catch(()=>main.innerHTML='<p>Unable to open the slides. <a href="">Reload</a></p>');return;
}
if(!view){
 const cards=[
 ['01 / Purpose','Why this world exists and how students build confidence through practice.','Explore the approach'],
 ['02 / Classroom','Choose a phase, launch the first challenge and see what to look for in student work.','Start teaching'],
 ['03 / Design','Connect each game decision to learning, feedback and evidence. Check what still needs testing.','Review a game']];
 render('Home',heading('YEAR 12   /   CAREERS AND EMPLOYABILITY','Career Empire','Students try a real task, see what changed because of their choices and use what they learnt somewhere new.')+'<div class="ce-doors">'+routes.map(([title,url],i)=>'<a href="'+url+'"><small>'+cards[i][0]+'</small><h2>'+title+'</h2><p>'+cards[i][1]+'</p><b>'+cards[i][2]+' →</b></a>').join('')+'</div>');
 return;
}
if(view==='picture'){
 render('The Big Picture',heading('THE BIG PICTURE','What can I do now?','A student should leave with a specific example they can use in their next shift, interview or training decision.')+`
 <div class="ce-columns"><div><section><h2>How confidence grows</h2>
 <p>At Juniper’s Kitchen, a customer who has already paid joins the wrong queue. One student finishes the assigned job. Another checks the collection point and helps the customer. Both did their job. What did the second student notice?</p>
 <details><summary>Why the second attempt matters</summary><p>Social cognitive theory gives us a practical starting point. Students see a peer model a strategy, try it, hear specific feedback and practise again with less help. A manageable first attempt and a private retry can ease the pressure of making mistakes.</p><p>Self-efficacy is specific. “I can spot a queue problem and check my idea with a supervisor” gives the student a strategy they can use again. Ask what they did that made the difference.</p></details>
 <details><summary>How a topic unfolds</summary><p>Start with a safe experience. Reflect on what happened, name the skill and model it. Offer targeted practice. Change the context and check what the student can do independently. Revisit the skill later. Teach unfamiliar prerequisites first.</p></details>
 <details><summary>Purposeful digital learning</summary><p>Use technology where it makes learning more effective or possible, not merely more entertaining. Keep students doing the thinking. Each digital activity must justify its added value, cognitive effort, curriculum purpose, independent demonstration and durable-learning check. Offline learning, teacher-led instruction and real-world transfer remain central.</p><div class="ce-links"><a href="?view=designer&phase=1&alignment=1#design-alignment">See the mandatory design alignment checklist</a><a href="https://www.education.gov.au/download/20853/digital-detox/46397/document/pdf">Read A Digital Detox</a></div></details>
 <details><summary>How the world connects</summary><p>Students arrive on campus, explore workplaces and take on roles. In the Markets, the kitchen lets them test decisions, Notes helps them find the words, Arcade offers short practice and Portfolio connects learning to their lives. Students can move between these as needed.</p><p>Personal rewards, unlocked opportunities and shared improvements make progress visible. Judge learning separately through the student’s actions and explanations.</p></details></section></div>
 <aside><section><h2>Follow one topic</h2><div class="ce-links"><a href="?view=teacher&phase=1">Teach Initiative</a><a href="?view=designer&phase=1">See how the games support it</a></div></section>
 <section><h2>Explore further</h2><div class="ce-links"><a href="?view=blueprint&topic=year#year">Phase Walkthroughs and curriculum</a><a href="?view=overview#overview">World and project overview</a><a href="?view=source-documents#library">Sources and decisions</a></div></section></aside></div>`);
 return;
}
const sequence=`<section><h2>After the challenge</h2>
<details><summary>1 · Debrief and teach · 10 min</summary><p>Give everyone a minute to think. Ask “Who noticed something the brief didn’t mention? Whose contribution was easy to miss?” Record one action and who benefited.</p><p>Initiative means recognising a need and taking an appropriate step without waiting to be told. Compare putting up a requested sign with noticing visitors are lost and offering to make one. Introduce the five ways and three benefits below.</p><p>Try again. A visitor needs a clear route through the space. What would you change? Keep a seated option available.</p></details>
<details><summary>2 · Run a shift and retry · 15 min</summary><p>Open Juniper’s Kitchen. Ask pairs to compare two attempts. What changed for the customer? What needed permission? Swap roles so both make a decision.</p><p><b>Without devices</b>Read aloud “Your job is to refill three napkin holders. A customer in the ordering queue says they paid online. What do you do?”</p><p>If they finish the task, acknowledge competent work. The customer is still waiting. If they check where to collect and guide the customer, the customer avoids ordering twice. If they propose moving the sign, ask who should approve it. Replay with a second customer.</p></details>
<details><summary>3 · Choose practice · 10 min</summary><p>Missing the words? Model one example in Notes, then hide it. Confusing actions with benefits? Try Wok Catch. Ask which clue helped you distinguish the action from its result. Giving an answer without a reason? Ask a partner to challenge the explanation in Careers Archon.</p><p>Offline, sort “offers to pack bags”, “fewer delays” and “packs bags when asked”. Ask which shows initiative, which is a result and which is assigned work.</p></details>
<details><summary>4 · Check independently · 5 min</summary><p>With prompts closed, ask students to define initiative, recall the five ways and three benefits, then answer this question.</p><blockquote>At a sports carnival, volunteers keep searching for equipment. Lee suggests labelling the tubs and gets approval to trial it. Explain one benefit to the team and one possible benefit to Lee.</blockquote>
<details><summary>Teacher answer guide</summary><p>Labels let volunteers find equipment faster, so events can start on time. The organiser sees Lee solve a problem and may offer responsibility for the next event. Accept other justified links.</p><p>Look for a self-started action and a causal link for each benefit. If a student only names efficiency, ask “What took less time, and why?” Record that support and check again later with a different example.</p></details></details>
<details><summary>5 · Make a Difference · next lesson</summary><p><a href="./production/markets-design.html?v=204b#retention">Plan the later checks · Initiative Learning Retention Map</a></p><p>Give students 20 minutes to find one genuine problem for another group at school. Check permission, try a small improvement and ask the people affected what changed. For example, test whether a new equipment return label helps the next class.</p><p>In Portfolio, capture one real action, the response and a next step. An unsuccessful trial counts if the student explains what happened. Anyone absent can test a classroom improvement with a peer.</p><p>Before moving on, ask each student to explain how they could use the same approach on work placement. Revisit one missed idea next lesson.</p></details></section>`;

 // The authored topic plan is the single source for the cross-topic gate and the Initiative baseline.
 const alignmentEscape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function alignmentPanel(raw,night){
  const sections=[
   ['Purposeful digital learning','Five questions · purposeful digital learning','D01–D05'],
   ['Design alignment','Design principles','A01–A08'],
   ['Engagement','Motivation and endings','E01–E05'],
   ['Design alignment continued','Feedback and verification','A09–A14'],
   ['Review evidence','Record evidence · definition of done','Every change'],
   ...(night?[['Initiative alignment baseline','Initiative · preliminary alignment review','Open checks']]:[])
  ];
  const blocks=raw.split(/^## /m).slice(1);
  const html=sections.map(([prefix,label,tag],i)=>{
   const block=blocks.find(s=>s.startsWith(prefix+' ·'));
   if(!block)return '<p role="alert">Checklist section unavailable: '+alignmentEscape(label)+'. Do not mark the review complete.</p>';
   const rows=block.trim().split('\n').slice(1).filter(Boolean).map(line=>{
    if(!line.startsWith('- '))return '<p>'+alignmentEscape(line)+'</p>';
    const [name,...details]=line.slice(2).split(' | ');
    return '<p><b>'+alignmentEscape(name)+'</b> '+alignmentEscape(details.join(' | '))+'</p>';
   }).join('');
   return '<details '+((i===0||q.get('alignment')==='1'&&i===5)?'open':'')+'><summary>'+alignmentEscape(label)+' · '+alignmentEscape(tag)+'</summary>'+rows+'</details>';
  }).join('');
  return '<section id="design-alignment" style="scroll-margin-top:110px"><h2>Design alignment checklist</h2><p><a href="./production/game-framework.html?v=204b#guide">Design terms</a> · <a href="./production/markets-design.html?v=204b#review">Refine the Night Markets</a> · <a href="./production/markets-design.html?v=204b#arcade">Current Arcade roles</a></p><a href="./production/game-framework.html#checklist">Master game-design checklist</a> · <a href="./production/markets-design.html#purpose-map">Eight Initiative learning purposes</a><p>Required before design, during development and at review. Every applicable principle needs a decision and evidence. A design on paper is not a passed playtest or learning outcome.</p>'+html+'<div class="ce-links"><a href="./production/markets-design.md">Full authored design and checklist ↗</a><a href="'+plan('template')+'">Reusable topic release template</a></div></section>';
 }

const standards=`<section><h2>Design the learning first</h2><p>Choose the curriculum point and the independent performance you want to see. Use Initiative as the worked example. Change the setting and mechanics to suit the skill.</p>
<details><summary>From theory to a game decision</summary><p>For self-efficacy, give the player a manageable first success. Show a peer strategy if needed. Make the consequence visible, name the effective action and allow a retry with fewer cues.</p><p>At the stall, pay the agreed wage for competent work. Show the queue changing when a player helps. On replay, change the cue and see whether they act independently.</p></details>
<details><summary>Choose a mechanic and test it</summary><p>Use fast retrieval for recall, plausible near misses for discrimination and competing priorities for judgement. Give each game one clear job. Check whether random tapping or speed alone can win.</p><p>Animate the consequence where the decision happened. Offer recovery after a mistake and a fair comeback in competitive play. Keep individual feedback, game rewards and shared world upgrades distinct.</p><p>Ask a student to explain the same idea somewhere new. Record what they did, what help they used and what still needs teacher judgement.</p></details>
<div class="ce-links"><a href="${plan('template')}">Use the module template</a><a href="${plan('checklist')}">Game strategies, rewards and delivery checks</a><a href="${plan('vtcs')}">Design an independent question</a></div></section>`;
const lessons=[
['Explore the campus, choose a character and try the picture clues.','Introduce the course, the six employability skill families and how to get help. Allow a ready-made character.','Can students find a destination, return and explain one thing they want to learn?'],
['A new worker meets Mara, refills the napkin holders on three tables and notices a queue at Juniper’s Kitchen. Students can revisit the same idea in Notes and Arcade.','Start with the off-screen challenge. After reflection, teach the concept, five ways to show initiative and three benefits.','Ask for an example of going beyond an assigned job. Change the context and ask who benefits and why.'],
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
const opening='<section class="ce-lesson"><small>FIRST LESSON   /   BEFORE OPENING THE GAME</small><h2>The Unclaimed Challenge</h2><blockquote>“You have 25 minutes to make this space more useful, welcoming or enjoyable for other students.”</blockquote><p>Use an agreed space on the oval or indoors. Set out cardboard, tape, paper and markers. Explain safety boundaries and pack-up. Keep this planning page off the projector.</p><a class="ce-primary" href="?view=challenge" target="_blank" rel="noopener">Open six projector slides ↗</a><p><a href="./production/day.jpg" target="_blank" rel="noopener">View the illustrated teacher guide ↗</a></p><p><b>Observe.</b> Leave teams and roles open. Notice quiet contributions, suggestions and responses to setbacks. Keep the topic and learning goals for the debrief.</p><p><b>Reflect, then reveal.</b> Ask “What changed because someone acted without being asked?” Name initiative, link actions to the glossary, then open the Markets.</p></section>';
const access='<section class="ce-access"><h2>What can I see?</h2><p><b>Students · My Life.</b> My Progress shows exploration milestones. My Work holds practice items, separate from the real-life Portfolio. The Market Initiative log counts practice across five behaviours.</p><p><b>Teachers · existing dashboard.</b> The dashboard includes engagement, module progress and evidence review. This public guide shows examples only. The current guest pilot gives teachers no named class feed.</p><p><b>Planned connection.</b> Extend My Life and the existing teacher dashboard with the same curriculum items. Keep hints, attempts and independent evidence distinct. Class access depends on approved sign-in and permissions.</p><div class="ce-links"><a href="?view=student-progress#student-progress">Student view guide</a><a href="?view=teacher-dashboard#teacher-dashboard">Teacher dashboard guide</a></div></section>';
async function programme(){
 const res=await fetch('./blueprint-records.json',{cache:'no-cache'});if(!res.ok)throw Error();
 const data=await res.json(),stages=data.learningPlanner.stages;
 const stage=stages.find(s=>String(s.phase)===q.get('phase'))||stages.find(s=>s.phase===1);
 const num=stage.phase, info=lessons[num],night=num===1;
 const options=[...new Set(stages.map(s=>s.unit))].map(unit=>'<optgroup label="'+unit+'">'+stages.filter(s=>s.unit===unit).map(s=>'<option value="'+s.phase+'" '+(s===stage?'selected':'')+'>'+String(s.phase).padStart(2,'0')+' · '+s.title+'</option>').join('')+'</optgroup>').join('');
 const title=night?'Night Markets · Initiative':stage.title;
 const strip='<div class="ce-links"><a href="?view=blueprint&amp;topic=year&amp;phase='+encodeURIComponent(stage.id)+'#year">Open this phase walkthrough</a><a href="./production/game-framework.html#environments">Learning environments</a><a href="./production/module-template.html#evidence">Evidence record</a></div><div class="ce-picker"><label for="ce-phase">Programme of learning</label><select id="ce-phase">'+options+'</select></div>';
 const change=()=>document.getElementById('ce-phase').onchange=e=>location.assign('?view='+view+'&phase='+e.target.value);
 return {stage,num,info,night,strip,title,change,review:data.programmeReview};
}
async function teaching(){
 const {stage,num,info,night,strip,title,change}=await programme();
 const purposes=night?window.cePurposes(await window.ceMarketPlan).map(([name,words])=>'<p><b>'+name+'</b>'+words+'</p>').join(''):'';
 const overview='<section class="ce-lesson"><h2>Lesson at a glance</h2>'+['What students experience','What to teach','What to look for'].map((s,i)=>'<p><b>'+s+'</b>'+info[i]+'</p>').join('')+'</section>';
 const extra=night?'<details><summary>Four ways to practise after the challenge</summary>'+purposes+'</details><details><summary>What students need to learn about initiative</summary><p><b>Five ways</b>Being proactive, identifying ways to improve current work practices, vocalising your opinions, helping fellow workers and seeking more responsibilities.</p><p><b>Three benefits</b>Increased empowerment and recognition, increased efficiency and new work opportunities such as promotion.</p><p><b>Check transfer</b>Why could a new pickup system improve efficiency? How could testing it support the worker’s career development?</p></details>':'';
 render('Teaching guide',strip+heading('TEACHER   /   '+stage.unit.toUpperCase()+'   /   PHASE '+String(num).padStart(2,'0'),title,stage.purpose)+'<div class="ce-columns"><div>'+(night?opening+sequence:'')+overview+extra+'</div><aside>'+(night?'<a class="ce-primary" href="'+market+'" target="_blank" rel="noopener">Open the Market after reflection ↗</a>':'<p class="ce-note">Programme outline for planning. Confirm available activities before teaching.</p>')+access+'</aside></div>');
 change();
}
async function designing(){
 const {stage,num,night,strip,title,change,review}=await programme();
 const text=await window.ceMarketPlan;
 const framework=await fetch('./production/game-framework.md',{cache:'no-cache'}).then(r=>r.ok?r.text():'');
 const alignment=alignmentPanel(framework+(night?'\n'+text:''),night);
 const scrollAlignment=()=>{if(q.get('alignment')==='1'||location.hash==='#design-alignment')requestAnimationFrame(()=>document.getElementById('design-alignment')?.scrollIntoView({block:'start'}));};
 if(!night){
  render('Game design',strip+heading('GAME DESIGNER   /   PHASE '+String(num).padStart(2,'0'),title,stage.purpose)+'<div class="ce-columns"><div>'+standards+alignment+'<section><h2>Design brief</h2><p>'+stage.decision+'</p><p>'+stage.product+'</p></section></div><aside><h2>Review needed</h2><p>This phase has a programme outline. Its current build and classroom checks have yet to be reconciled.</p><div class="ce-links"><a href="?view=teacher&phase='+num+'">Teaching guide for this phase</a><a href="?view=delivery#delivery">Whole-game development history</a><a href="?view=designer&phase=1">Night Markets checks</a></div></aside></div>');
  change();scrollAlignment();return;
 }
 const repo='Emmanuel-ICT-Support/GTCEM-Career-Empire';
 const checks='<section><small>REVIEWED '+review.date.toUpperCase()+'</small><h2>What’s available?</h2><p>Juniper’s Kitchen, Notes, Portfolio and Arcade are accessible from the <a href="'+market+'">Market entrance</a>. Counter Rush still uses its earlier round.</p><p><b>Teaching caution</b> The shift suggests a simulated Portfolio entry. Ask for a real example instead. Guest progress can persist locally in some games.</p><p id="ce-version" role="status">Checking the game version…</p><a id="ce-diff" href="https://github.com/'+repo+'/commit/'+review.gameCommit+'">Reviewed game code ↗</a></section>';
 const tasks=[...text.matchAll(/^- \[([ x])\] (.*?) \| (.+)$/gm)];
 const done=tasks.filter(t=>t[1]==='x'),open=tasks.filter(t=>t[1]===' ');if(!open.length&&!done.length)throw Error();
 const row=t=>'<details><summary>'+(t[1]==='x'?'✓ ':'')+t[2]+'</summary><p>'+t[3]+'</p></details>';
 const next=open.length?'<section class="ce-next"><small>NEXT BUILD CHECK</small><h2>'+open[0][2]+'</h2><p>'+open[0][3]+'</p></section>':'';
 render('Game design',strip+heading('GAME DESIGNER   /   PHASE 01','Initiative · Night Markets','Track design, implementation and testing. These counts describe our work, never a student’s progress.')+'<div class="ce-columns"><div>'+standards+alignment+checks+next+'<h2>Other open checks · '+(open.length?open.length-1:0)+'</h2>'+open.slice(1).map(row).join('')+'<h2>Completed checks · '+done.length+'</h2>'+done.map(row).join('')+'</div><aside><section><small>DEVELOPMENT ONLY</small><h2>'+done.length+' of '+tasks.length+' checks complete</h2><progress value="'+done.length+'" max="'+tasks.length+'"></progress><p>Checks cover planning, access and testing. This count does not measure game completion.</p><a href="https://github.com/taniab1975/career-empire-blueprint/edit/main/production/markets-design.md">Edit checklist on GitHub ↗</a></section><section><h2>Keep one student tracker</h2><p>Extend My Life → My Progress and the existing teacher dashboard. The nine-item example uses fictional evidence.</p><div class="ce-links"><a href="'+plan('tracker')+'">Curriculum tracker demo</a><a href="?view=teacher&phase=1">Teaching guide for this phase</a><a href="?view=blueprint&topic=year&marketPlan=checklist#year">Full design reference</a><a href="'+plan('template')+'">Reusable topic template</a><a href="'+plan('vtcs')+'">EST question design</a><a href="?view=delivery#delivery">Whole-game development history</a><a href="?view=source-documents#library">Decisions and sources</a></div></section></aside></div>');
 change();scrollAlignment();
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
