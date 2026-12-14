// Authored Phase 01 teaching purposes. Keep this module when rebuilding the public reader.
(() => {
 const areas = [
  [
    "Notes",
    "Remember and understand",
    "Learn the terms and benefits of initiative. Complete worksheets and multiple-choice questions with feedback.",
    "File your notes as a PDF for revision before assessment."
  ],
  [
    "Arcade",
    "Recall through play",
    "Practise recognising behaviours and recalling benefits. Return to missed ideas through games.",
    "Keep a practice record showing what to revisit. Scores and rewards alone cannot establish mastery."
  ],
  [
    "Juniper’s Kitchen",
    "Practise decisions",
    "Make choices on a simulated shift with Mara. See the consequences, recover and try another approach.",
    "Keep a shift summary as evidence of simulated practice."
  ],
  [
    "Portfolio",
    "Reflect on real life",
    "Describe something you actually did at work, at school or in the community. What worked? What didn’t? What would you change?",
    "Keep a real example in your portfolio. A simulated shift cannot stand in for it."
  ]
];
 function mount(){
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
</style>
<h3 id="mf-heading">Night Markets · Four ways to learn initiative</h3>
<div class="mf-grid">${areas.map(([name,goal,activity]) => `<div class="mf-card"><strong>${name}</strong><b>${goal}</b><p>${activity}</p></div>`).join('')}</div>
<p><b>Evidence rule</b> · A virtual shift counts as practice. Portfolio evidence comes from real life.</p>
<details><summary>What students should keep and how the world could grow</summary>
${areas.map(([name,,,evidence])=>`<p><b>${name}</b> · ${evidence}</p>`).join('')}
<p><b>Future world links</b> · Students could spend wages on avatar upgrades and see how simulated taxes fund shared improvements.</p>
<p>These are design goals. Export and saving options may vary across activities.</p></details>`;
  overview.after(box);
 }
 new MutationObserver(mount).observe(document.getElementById('root'),{childList:true,subtree:true});
 mount();
})();
