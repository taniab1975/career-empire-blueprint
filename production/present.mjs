export function present(root,market){
 document.title='The 25-minute challenge';
 document.documentElement.classList.remove('ce-path');
 document.body.className='show';
 const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('present.css',import.meta.url).href;document.head.append(css);
 let page=0, cue=0,remaining=1500000,end=0;
 const prompts=['What did you notice first?','What did someone do without being asked?','Whose contribution was easy to miss?','What changed for someone else?','What would you try differently next time?'];
 const ways=[
 ['Be proactive','You see two groups reaching for the last roll of tape. Before anyone asks, you offer to cut strips for both groups.','Increased efficiency','Both groups can keep building instead of waiting for the roll.'],
 ['Identify ways to improve current work practices','People keep stopping to look for supplies. You suggest a shared spot for tools and label it.','Increased efficiency','Everyone knows where to find things and where to return them.'],
 ['Vocalise your opinions','Your group loves the design, but you think it blocks the walkway. You speak up and suggest a different position.','Increased empowerment and recognition','The group tries your idea. You have a say in the final design and others see the value of your contribution.'],
 ['Help fellow workers','Someone is trying to hold two pieces of cardboard and tape them together. You offer to hold one side.','Increased efficiency','Your teammate can finish the join in one go.'],
 ['Seek more responsibilities','Your part is finished. You ask if you can show the design to other students and collect feedback.','New work opportunities','You get to practise a new role. At work, showing you can take on more could lead to a new role or promotion.']];
 const button=(key,label)=>'<button type="button" data-do="'+key+'">'+label+'</button>';
 const pages=[
 ()=>`<div class="collage"><div class="photo" role="img" aria-label="Students working together with cardboard and string"></div><div class="kit" role="img" aria-label="Cardboard, tape, string and scissors"></div><div class="clock"><time>25:00</time><div>${button('run','Start')}${button('reset','Reset')}</div></div></div><article><em>25 minutes</em><h1>The Unclaimed Challenge</h1><p class="lead">Create something that makes this space more useful, welcoming or enjoyable for other students.</p><p>You decide what to make and how to organise yourselves.</p><p class="note">Stay in the agreed area, use materials safely and leave time to pack up.</p></article>`,
 ()=>`<article><em>Think · Pair · Share</em><h1>What happened?</h1><p class="lead" aria-live="polite">${prompts[cue]}</p><p>Think of one moment. Tell a partner what you saw.</p>${button('cue',cue===4?'First question':'Next question')} <small>${cue+1} / 5</small></article>`,
 ()=>`<article><em>Give it a name</em><h1>Initiative</h1><p class="lead">Initiative means noticing a need and taking a useful first step without waiting to be told.</p><p>Imagine someone asks you to pass the tape. You pass it. Later, you notice a corner coming loose and offer to fix it.</p><p class="note">Which moment shows initiative? Where did you see something similar in our challenge?</p></article>`,
 ()=>`<article><em>Five ways to show initiative</em><h1>${ways[cue][0]}</h1><p>${ways[cue][1]}</p><details><summary>Who could benefit, and how?</summary><p><strong>${ways[cue][2]}.</strong> ${ways[cue][3]}</p></details>${button('cue',cue===4?'First example':'Next example')} <small>${cue+1} / 5</small></article>`,
 ()=>`<article><em>Welcome to the Night Markets</em><h1>Your first shift</h1><p class="lead">You’re starting a new job at Juniper’s Kitchen, a busy noodle stall. Mara will show you what to do.</p><p>Choose <strong>Juniper’s Kitchen</strong>. Try what you just practised in class. What do you notice? Where could you help?</p><a href="${market}" target="_blank" rel="noopener">Enter the Markets ↗</a><p>Bring back one decision and what happened next.</p></p></article>`,
 ()=>`<article><em>Real life · 20 minutes</em><h1>Make a Difference</h1><p class="lead">Find one thing at school that could work better for someone else.</p><p>Ask permission. Try one small change. Ask the people affected what improved or what still needs work.</p><p class="note">In your Portfolio, record your action, the result and what you would try next.</p></article>`];
 function tick(){
  if(end){remaining=Math.max(0,end-Date.now());if(!remaining)end=0}
  const el=root.querySelector('time');if(!el)return;
  const seconds=Math.ceil(remaining/1000);
  el.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  const b=root.querySelector('[data-do=run]');b.textContent=end?'Pause':!remaining?'Time’s up':remaining===1500000?'Start':'Resume';b.disabled=!remaining;
 }
 function draw(focus){
  root.innerHTML=`<main class="${page===0?'launch':page===1?'talk':page===4?'quay':'classroom'}">${pages[page]()}</main><nav aria-label="Presentation">${page?button('back','← Back'):''}<span>${page+1} / 6</span>${document.fullscreenEnabled?button('full',document.fullscreenElement?'Exit full screen':'Full screen'):''}${page<5?button('next',page===1?'Reveal →':'Next →'):button('again','Start over')}</nav>`;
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