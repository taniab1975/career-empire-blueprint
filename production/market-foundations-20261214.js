// Authored Phase 01 teaching purposes. Keep this module when rebuilding the public reader.
(() => {
 const source=new URL('./markets-design.md', document.currentScript.src);
 const design=window.ceMarketPlan=fetch(source,{cache:'no-cache'}).then(r=>r.ok?r.text():'').catch(()=>'');
 window.cePurposes=raw=>raw.split('## Four ways to train,')[1].split('\n## ')[0].split('\n').filter(l=>l.startsWith('- ')).map(l=>l.slice(2).split(' | '));
 function example(section,make){
  const panel=make('div',section,'','mp-example');
  make('strong',panel,'My Life → My Progress · fictional example');
  make('p',panel,'Student learning preview only. Choose a stage to compare it with the existing teacher dashboard design. This preview records nothing.');
  const choices=make('div',panel,'','mp-choices');
  const out=make('div',panel,'');out.setAttribute('aria-live','polite');
  const stages=['○ Not attempted','◐ Practised','✓ Independent','★ Transferred'];
  const labels=['Concept of initiative','Being proactive','Identifying ways to improve current work practices','Vocalising your opinions','Helping fellow workers','Seeking more responsibilities','Increased empowerment and recognition','Increased efficiency','Creating work opportunities'];
  const actions=['Open Notes','Try with a hint','Explain unaided','Apply elsewhere'];
  const next=['Have you tried finding where customers lose time?','Can you explain why the queue moved faster without a hint?','What would save time in a different workplace?','Can you explain a different benefit of the same action?'];
  const evidence=['Opened Notes. No attempt yet.','Wok Stack · picked efficiency with a hint.','Notes · explained why a pickup line cuts repeat enquiries, checked against the rubric.','Fresh task · explained how a shared booking diary reduces repeated calls at a clinic.'];
  const guidance=['Offer a chance to practise.','Ask for the causal link without choices.','Check the idea beyond the market.','Try the same behaviour from the worker’s perspective.'];
  function show(i){
   [...choices.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
   out.replaceChildren();
   make('p',out,'Student · '+evidence[i]);
   const grid=make('div',out,'','mp-points');
   labels.forEach((s,j)=>{const n=j===7?i:j===1?2:j===4?1:0;
    const cell=make('div',grid,'','mp-step level'+n);
    make('b',cell,s);make('span',cell,stages[n]);
   });
   make('p',out,'Next hint · '+next[i]);
   make('p',out,'Teacher · Increased efficiency · '+stages[i]+' · '+i+' attempts · '+(i?1:0)+' assisted · '+Math.max(0,i-1)+' independent. '+guidance[i],'mp-row');
  }
  actions.forEach((label,i)=>{const b=make('button',choices,label);b.type='button';b.addEventListener('click',()=>show(i))});
  show(0);
 }
 function buildPlan(box){
  const plan=document.createElement('section');
  plan.id='market-design';
  plan.innerHTML=`<style>
#market-design{margin:18px 0 12px;scroll-margin-top:120px;color:#173e3b}
#market-design .mp-lead{background:#133e40;color:#fff;border-radius:14px;padding:16px}
#market-design .mp-lead strong{color:#ffdf98;font-size:1.1rem}
#market-design .mp-lead p{color:#fff}
#market-design details{border:1px solid #cadbd6;border-radius:10px;padding:0 14px;margin-top:7px;background:#fff;color:#173e3b}
#market-design details[open]{padding-bottom:12px}
#market-design summary{font-size:1rem;color:#154e49;cursor:pointer;line-height:1.35;padding:13px 0}
#market-design .mp-row{border-left:3px solid #5ea292;padding:5px 10px;margin-top:6px;background:#f4f9f8;line-height:1.5}
#market-design .mp-row b{display:block;color:#164c44}
#market-design .mp-next{background:#fff4da;border-color:#bc8127}
#market-design .mp-done{background:#e1f6e8}
#market-design a{color:#075c58;text-decoration:underline;font-weight:bold}
#market-design .mp-links{display:flex;gap:14px;flex-wrap:wrap;margin:12px 0;font-size:.92rem}
#market-design details:last-of-type{border:2px solid #207568}
#market-design summary:focus-visible{outline:3px solid #d08a22}
@media print{#market-design details>*{display:block!important}}
#market-design .mp-example{background:#edf6f5;padding:14px;border-radius:12px}
#market-design .mp-choices,#market-design .mp-nav{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}
#market-design .mp-choices button,#market-design .mp-nav a{background:white;color:#104942;border:1px solid #14645a;border-radius:8px;padding:8px 11px;font:inherit;font-size:.92rem;font-weight:650;cursor:pointer}
#market-design .mp-choices button[aria-pressed=true]{background:#15574e;color:white}
#market-design .mp-points{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:6px;margin:9px 0}
#market-design .mp-step{display:grid;gap:6px;padding:10px;font-size:.91rem;border-radius:9px;border:1px solid #889397;background:#f5f6f7;color:#465359}
#market-design .mp-step.level1{background:#fff0c9;color:#73490b}
#market-design .mp-step.level2{background:#c4eee0;color:#125744}
#market-design .mp-step.level3{background:#124c46;color:white;border:3px solid #eab444}
#market-design details{scroll-margin-top:115px}
</style>
<div class="mp-links"><a href="?view=teacher&phase=1">Teacher · Plan the lesson</a><a href="?view=designer">Designer · Track the build</a></div><div class="mp-lead"><strong>Experience → Reflect → Name the learning → Try again</strong>
<p>Start with a real challenge away from the screen. Ask what changed before revealing the topic. Then connect the action to the curriculum and test it in a different context.</p></div>
<div class="mp-nav"></div><div class="mp-body"></div><div class="mp-links"><a href="${source.href}">Read the full plan</a><a href="https://senior-secondary.scsa.wa.edu.au/__data/assets/pdf_file/0008/1126385/Careers-and-Employability-General-Year-12_Syllabus-for-teaching-from-January-2026.PDF">SCSA syllabus and glossary</a></div>`;
  box.querySelector('.mf-grid').before(plan);
  const body=plan.querySelector('.mp-body');
  design.then(raw=>{
   const make=(tag,parent,label,cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;parent.append(el);return el};
   if(!raw){make('p',body,'Open the full plan below to see the checklist.');return}
   const link=new URLSearchParams(location.search).get('marketPlan');
   for(const [title,words] of window.cePurposes(raw)){
    const tile=make('div',box.querySelector('.mf-grid'),'','mf-card');
    make('strong',tile,title);make('p',tile,words);
   }
   let target;
   for(const block of raw.trim().split(/^## /m).slice(1)){
    const [heading,...lines]=block.trim().split('\n');
    if(heading.startsWith('Four ways to train'))continue;
    const section=make('details',body,'');
    const tasks=lines.filter(l=>l.startsWith('- ['));
    const done=tasks.filter(l=>l.startsWith('- [x]')).length;
    const summary=make('summary',section,heading+(tasks.length?' · '+done+' of '+tasks.length+' build checks complete':''));
    const jump=({'Teacher instructions':'teacher','EST Prep':'vtcs','Progress tracker':'tracker','Reusable release template':'template','Delivery checklist':'checklist'})[heading.split(' · ')[0]];
    if(jump){
     const a=make('a',plan.querySelector('.mp-nav'),({teacher:'Teacher launch',vtcs:'EST · VTCS',tracker:'Tracker demo',template:'Topic template',checklist:'Checklist'})[jump]);
     const shared={template:'module-template.html',tracker:'module-template.html#tracker',vtcs:'module-template.html#vtcs'}[jump];
     a.href=shared?'./production/'+shared:'?view=blueprint&topic=year&marketPlan='+jump+'#year';
     a.onclick=e=>{if(shared||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();section.open=true;section.scrollIntoView({block:'start'});summary.focus({preventScroll:true})};
     if(link===jump)target=section;
    }
    if(jump==='tracker')example(section,make);
    if(jump==='vtcs'){
     const refs=make('div',section,'','mp-links');
     for(const [name,path] of [['SCSA sample 1','0003/1211691/CEMGT-1-Sample-EST.PDF'],['SCSA sample 2','0018/1211706/CEMGT-2-Sample-EST.PDF'],['2016 comparison','0002/10001/Career-and-Enterprise-General-Externally-set-task.pdf']]){
      const a=make('a',refs,name);a.href='https://senior-secondary.scsa.wa.edu.au/__data/assets/pdf_file/'+path;
     }
    }
    let next=true;
    for(const line of lines){
     if(!line.trim())continue;
     if(line.startsWith('|')){
      if(line===lines.find(l=>l.startsWith('|')))make('a',section,'Read the table in Initiative Markets').href='./production/markets-design.html'+(heading.startsWith('V2-D24')?'#purpose-map':heading.startsWith('Coverage across')?'#coverage':heading.startsWith('Wok Stack')?'#independent':'');
      continue;
     }
     if(!line.startsWith('- ')){
      const para=make('p',section,'');
      for(const part of line.split(/(\[[^\]]+\]\([^)]+\))/)){
       const linkPart=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
       if(linkPart&&linkPart[2].startsWith('../?view='))make('a',para,linkPart[1]).href=linkPart[2].slice(3);
       else if(linkPart&&linkPart[2].startsWith('#'))make('a',para,linkPart[1]).href='./production/markets-design.html'+linkPart[2];
       else if(linkPart&&/^(https:\/\/|[a-z0-9-]+\.html)/.test(linkPart[2]))make('a',para,linkPart[1]).href=linkPart[2].startsWith('https:')?linkPart[2]:'./production/'+linkPart[2];
       else para.append(document.createTextNode(part.replaceAll('**','')));
      }
      continue;
     }
     const tick=line.startsWith('- [x]'),open=line.startsWith('- [ ]');
     const [name,detail]=line.slice(tick||open?6:2).split(' | ');
     const row=make('p',section,'','mp-row'+(tick?' mp-done':open&&next?' mp-next':''));
     make('b',row,(tick?'✓ Done · ':open?(next?'Next · ':'Open · '):'')+name);
     if(open)next=false;
     row.append(document.createTextNode(detail||''));
    }
    if(tasks.length){
     make('p',section,'Design and delivery are checked separately. Update the shared record after each check has evidence. Public readers can view progress.');
     const edit=make('a',section,'View Initiative design and evidence');
     edit.href='./production/markets-design.html';
     const view=make('a',plan.querySelector('.mp-links'),'Development checklist');
     view.href='?view=blueprint&topic=year&marketPlan=checklist#year';
     if(link==='checklist')target=section;
    }
   }
   if(target){target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
  }).catch(()=>{body.textContent='The plan could not load. Open Initiative Markets in the master framework.'});
 }
 function mount(){
  const preview=document.querySelector('#overview .guide-actions .guide-secondary');
  if(preview && !preview.dataset.phaseLink){
   preview.dataset.phaseLink='true';
   preview.href='?view=blueprint&topic=year#year';
   preview.firstChild.textContent='Phase Walkthroughs ';
  }
  const phase = document.querySelector('#year #phase-1');
  if(!phase || phase.querySelector('#market-foundations')) return;
  const overview = phase.querySelector('.phase-overview');
  if(!overview) return;
  const box = document.createElement('section');
  box.id='market-foundations';
  box.setAttribute('aria-labelledby','mf-heading');
  box.innerHTML = `<style>
#market-foundations{margin:16px 0;grid-column:1/-1;color:#143e39;text-align:left}
#market-foundations h3{font-size:1.26rem;line-height:1.25;margin:4px 0 12px}
#market-foundations .mf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,218px),1fr));gap:10px}
#market-foundations .mf-card{padding:14px;border-radius:12px;background:#e9f5ef;border-top:4px solid #1e7663}
#market-foundations .mf-card:nth-child(2){background:#fff3d9;border-color:#b4710c}
#market-foundations .mf-card:nth-child(3){background:#e9f2ff;border-color:#386ca3}
#market-foundations .mf-card:nth-child(4){background:#f3eefc;border-color:#7456a6}
#market-foundations p{color:inherit;font-size:.92rem;line-height:1.45;margin:7px 0 0}
#market-foundations .mf-card strong{display:block;font-size:1.08rem}
#market-foundations .mf-card b{font-size:.89rem}
#market-foundations summary{cursor:pointer;font-weight:650;padding:10px 0}
#market-design .mp-example{background:#edf6f5;padding:14px;border-radius:12px}
#market-design .mp-choices,#market-design .mp-nav{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}
#market-design .mp-choices button,#market-design .mp-nav a{background:white;color:#104942;border:1px solid #14645a;border-radius:8px;padding:8px 11px;font:inherit;font-size:.92rem;font-weight:650;cursor:pointer}
#market-design .mp-choices button[aria-pressed=true]{background:#15574e;color:white}
#market-design .mp-points{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:6px;margin:9px 0}
#market-design .mp-step{display:grid;gap:6px;padding:10px;font-size:.91rem;border-radius:9px;border:1px solid #889397;background:#f5f6f7;color:#465359}
#market-design .mp-step.level1{background:#fff0c9;color:#73490b}
#market-design .mp-step.level2{background:#c4eee0;color:#125744}
#market-design .mp-step.level3{background:#124c46;color:white;border:3px solid #eab444}
#market-design details{scroll-margin-top:115px}
</style>
<h3 id="mf-heading">Night Markets · Design reference</h3>
<div class="mf-grid" aria-label="Four ways to learn initiative"></div>
<p><b>Evidence rule</b> · A virtual shift counts as practice. Portfolio evidence comes from real life.</p>
<details><summary>What students should keep and how the world could grow</summary>
<p><b>Notes</b> · File your notes as a PDF for revision before assessment.</p><p><b>Arcade</b> · Keep a practice record showing what to revisit. Scores and rewards alone cannot establish mastery.</p><p><b>Juniper’s Kitchen</b> · Keep a shift summary as evidence of simulated practice.</p><p><b>Portfolio</b> · Keep a real example in your portfolio. A simulated shift cannot stand in for it.</p>
<p><b>Class world</b> · Personal spending stays separate from class improvements funded by simulated tax under V2-D04.</p>
<p>Assessment requires an independent response. Scores and PDFs alone cannot establish authorship. These are design goals. Export and saving options may vary across activities.</p></details>`;
  buildPlan(box);overview.after(box);
 }
 new MutationObserver(mount).observe(document.getElementById('root'),{childList:true,subtree:true});
 mount();
})();
