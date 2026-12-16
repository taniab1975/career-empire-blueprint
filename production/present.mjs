export function present(root,market){
 document.title='The 25-minute challenge';
 document.documentElement.classList.remove('ce-path');
 document.body.className='show';
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('present.css',import.meta.url).href;document.head.append(css);
 let page=0, cue=0,remaining=1500000,end=0;
 const prompts=['What did you notice first?','What did someone do without being asked?','Whose contribution was easy to miss?','What changed for someone else?','What would you try differently next time?'];
 const ways=[
 ['Be proactive','A second queue is forming. You check where online orders go before more people join the wrong line.','Increased efficiency','Fewer customers wait twice.'],
 ['Identify ways to improve current work practices','You notice the same problem keeps happening. You suggest testing a separate collection sign.','Increased efficiency','Staff spend less time redirecting customers.'],
 ['Vocalise your opinions','You explain to Mara why the current sign is hard to see and suggest a better spot.','Increased empowerment and recognition','Mara invites you to help decide where the sign goes.'],
 ['Help fellow workers','You see a teammate running short of bags and offer to restock them while they pack.','Increased efficiency','Your teammate can keep orders moving.'],
 ['Seek more responsibilities','After finishing your own tasks, you ask to learn the collection role under supervision.','New work opportunities','Learning a second role could lead to more shifts or a promotion.']];
 const button=(key,label)=>'<button type="button" data-do="'+key+'">'+label+'</button>';
 const pages=[
 ()=>`<div class="collage"><div class="photo" role="img" aria-label="Students working together with cardboard and string"></div><div class="kit" role="img" aria-label="Cardboard, tape, string and scissors"></div><div class="clock"><time>25:00</time><div>${button('run','Start')}${button('reset','Reset')}</div></div></div><article><em>25 minutes</em><h1>The Unclaimed Challenge</h1><p class="lead">Create something that makes this space more useful, welcoming or enjoyable for other students.</p><p>You decide what to make and how to organise yourselves.</p><p class="note">Stay in the agreed area, use materials safely and leave time to pack up.</p></article>`,
 ()=>`<article><em>Think · Pair · Share</em><h1>What happened?</h1><p class="lead" aria-live="polite">${prompts[cue]}</p><p>Think of one moment. Tell a partner what you saw.</p>${button('cue',cue===4?'First question':'Next question')} <small>${cue+1} / 5</small></article>`,
 ()=>`<article><em>Give it a name</em><h1>Initiative</h1><p class="lead">You noticed a need and took a useful first step without waiting to be told.</p><p>Mara asks you to fill the napkin holders. You fill them. Then you spot a lost customer and offer to help.</p><p class="note">Which action went beyond the assigned job? What would need permission?</p></article>`,
 ()=>`<article><em>Five ways to show initiative</em><h1>${ways[cue][0]}</h1><p>${ways[cue][1]}</p><details><summary>Who could benefit, and how?</summary><p><strong>${ways[cue][2]}.</strong> ${ways[cue][3]}</p></details>${button('cue',cue===4?'First example':'Next example')} <small>${cue+1} / 5</small></article>`,
 ()=>`<article><em>Juniper’s Kitchen</em><h1>Take your first shift</h1><p class="lead">A customer has already paid. Why are they waiting in the ordering queue?</p><p>Try one response, watch what changes and replay with a different choice. Be ready to explain who benefited.</p><a href="${market}" target="_blank" rel="noopener">Enter the Markets ↗</a><p>Come back here after practice.</p></article>`,
 ()=>`<article><em>Real life · 20 minutes</em><h1>Make a Difference</h1><p class="lead">Find one thing at school that could work better for someone else.</p><p>Ask permission. Try one small change. Ask the people affected what improved or what still needs work.</p><p class="note">In your Portfolio, record your action, the result and what you would try next.</p></article>`];
 function tick(){
  if(end){remaining=Math.max(0,end-Date.now());if(!remaining)end=0}
  const el=root.querySelector('time');if(!el)return;
  const seconds=Math.ceil(remaining/1000);
  el.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  const b=root.querySelector('[data-do=run]');b.textContent=end?'Pause':!remaining?'Time’s up':remaining===1500000?'Start':'Resume';b.disabled=!remaining;
 }
 function draw(focus){
  root.innerHTML=`<main class="${page===0?'launch':page===1?'talk':'quay'}">${pages[page]()}</main><nav aria-label="Presentation">${page?button('back','← Back'):''}<span>${page+1} / 6</span>${document.fullscreenEnabled?button('full',document.fullscreenElement?'Exit full screen':'Full screen'):''}${page<5?button('next',page===1?'Reveal →':'Next →'):button('again','Start over')}</nav>`;
  tick();if(focus)root.querySelector('[data-do=cue]').focus();else{const h=root.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)}
 }
 root.onclick=e=>{
  const k=e.target.dataset.do;if(!k)return;
  if(k==='run'){tick();end=end?0:Date.now()+remaining;tick();return}
  if(k==='reset'){end=0;remaining=1500000;tick();return}
  if(k==='full'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();return}
  if(k==='cue'){cue=(cue+1)%5;draw(true);return}
  if(page===0&&end){tick();end=0}
  if(k==='again'){page=0;end=0;remaining=1500000}else page+=k==='back'?-1:1;
  cue=0;draw(false)
 };
 document.addEventListener('fullscreenchange',()=>{const b=root.querySelector('[data-do=full]');if(b)b.textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
 draw(false);setInterval(tick,250);
}