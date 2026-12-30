// The Materials catalogue window, opened from the button in the top right corner of every page.
// Views: by type, by property, compare two side by side, and "My list" (starred). "Hide and test" blanks the answers.
const swatch=(()=>{ let n=0;
 const L=(d,c,w=1.2,o=.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`, F=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
 // A steady "random" number, so each drawing looks the same every time.
 const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 const wood=(a,b,k,r)=>{ let o=''; const m={open:7,fine:13,plain:6,ray:10,fleck:9,knot:8}[k]||9;
  for(let i=0;i<m;i++){ const y=4+i*(62/m)+r()*3, q=(r()-.5)*9; o+=L(`M0 ${y.toFixed(1)}C40 ${(y+q).toFixed(1)} 80 ${(y-q).toFixed(1)} 120 ${(y+q/2).toFixed(1)}`,b,k==='open'?2.2:1.1,k==='plain'?.35:.6); }
  if(k==='ray') for(let i=0;i<26;i++){ const x=r()*116,y=r()*62; o+=L(`M${x.toFixed(1)} ${y.toFixed(1)}l${(4+r()*7).toFixed(1)} 1`,'#fff',1.6,.38); }
  if(k==='fleck') for(let i=0;i<34;i++){ const x=r()*116,y=r()*62; o+=L(`M${x.toFixed(1)} ${y.toFixed(1)}h3.500`,b,1.8,.85); }
  if(k==='knot') for(const [x,y] of [[34,24],[88,44]]) o+=[13,9,5].map((q,i)=>`<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q*.62}" fill="${i===2?b:a}" stroke="${b}" stroke-width="1.4"/>`).join('');
  return o; };
 const joint=(a,b,k)=>{ const A='#e2bd84',B='#c48f55',S='#5c3a1c', p=(d,c)=>`<path d="${d}" fill="${c}" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/>`;
  return {butt:p('M14 14H62V30H14z',A)+p('M62 6H78V60H62z',B),
   dowel:p('M8 24H46V42H8z',A)+p('M66 8H84V60H66z',B)+p('M46 27H62V31H46zM46 35H62V39H46z','#f4e2c0'),
   lap:p('M10 22H46V33H74V44H10z',A)+p('M46 22H86V33H46z',B),
   housing:p('M30 6H48V24H40V42H48V60H30z',B)+p('M40 24H104V42H40z',A),
   mitre:p('M20 10H92L74 28H38V60H20z',A)+L('M20 10L38 28',S,1.8,1),
   mt:p('M8 18H48V26H66V40H48V48H8z',A)+p('M74 6H100V60H74z',B)+p('M74 26H92V40H74z','#6b4321'),
   dovetail:p('M10 10H60L76 4V20L60 16V32L76 26V44L60 38V56H10z',A)+p('M104 4H76V20L60 16V32L76 26V44L60 38V60H104z',B)}[k]; };
 const tool=(k)=>{ const H='#a8682f',M='#aeb8be',S='#3a4146', p=(d,c)=>`<path d="${d}" fill="${c}" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/>`, T=(x,y,q,s)=>'M'+x+' '+y+Array.from({length:q},()=>`l${s/2} 4l${s/2} -4`).join('');
  return ({saw:p('M12 22H82V46H12z',M)+p('M10 16H82V23H10z','#c9a34b')+L(T(12,46,14,5),S,1.6,1)+p('M82 14C106 12 108 50 82 48z',H),
   coping:L('M18 50V14H88V50',S,3.5,1)+L('M18 50H88',M,2.4,1)+L(T(20,50,13,5),S,1.2,1)+p('M88 44H112V56H88z',H),
   band:p('M40 4H84V14H76V30H88V38H22V30H66V14H40z',M)+p('M32 38H80V62H32z','#7b9aa6')+L('M70 14V38',S,2,1),
   disc:`<circle cx="60" cy="32" r="25" fill="${M}" stroke="${S}" stroke-width="1.6" stroke-dasharray="5 2"/><circle cx="60" cy="32" r="6" fill="${H}" stroke="${S}"/>`,
   plane:p('M10 44H110V54H10z',M)+p('M28 44C28 20 44 22 48 44z',H)+p('M66 44L82 16L88 18L78 44z','#c9d1d5')+`<circle cx="98" cy="37" r="7" fill="${H}" stroke="${S}"/>`,
   chisel:p('M8 26H50V38H16z',M)+p('M50 28H60V36H50z','#c9a34b')+p('M60 24H108V40H60z',H),
   file:p('M8 24H74V40H8z',M)+L('M14 24l8 16M22 24l8 16M30 24l8 16M38 24l8 16M46 24l8 16M54 24l8 16M62 24l8 16',S,1.2,.8)+p('M74 27H110V37H74z',H),
   paper:p('M16 12H96L104 22V54H16z','#c7934f')+Array.from({length:40},(_,i)=>`<circle cx="${22+(i*37)%76}" cy="${20+(i*23)%30}" r="1.100" fill="#5b3a17"/>`).join(''),
   drill:p('M54 6H66V20H54z',S)+p('M56 20H64V52L60 60L56 52z',M)+L('M56 26l8 6M56 34l8 6M56 42l8 6',S,1.4,1),
   mort:p('M48 4H72V16H48z',S)+p('M52 16H68V54H52z',M)+p('M57 54H63V61H57z','#dfe5e8'),
   router:p('M40 10H80V34H40z','#7b9aa6')+p('M28 34H92V42H28z',S)+p('M54 42H66V48L60 58L54 48z',M)+p('M22 16H40V26H22zM80 16H98V26H80z',H),
   lathe:p('M8 14H26V54H8z','#7b9aa6')+p('M96 24H112V54H96z','#7b9aa6')+p('M26 28C40 18 48 42 60 30S84 24 96 30V38C84 44 72 36 60 42S40 34 26 40z','#dcb47c')+p('M8 54H112V60H8z',S),
   laser:p('M44 6H76V20L64 28H56L44 20z','#7b9aa6')+L('M60 28V50','#d3382c',2.6,1)+p('M12 50H108V57H12z','#dcb47c'),
   hook:p('M18 34H100V44H18z','#dcb47c')+p('M80 22H100V34H80z',H)+p('M18 44H34V58H18z',H),
   clamp:L('M84 12H34V50H50',S,7,1)+L('M84 12V22M84 34V52',S,4,1)+p('M76 26H92V34H76z',M)+p('M50 46H70V54H50z',M),
   square:p('M30 8H42V56H30z',H)+p('M42 8H104V18H42z',M),
   gauge:p('M8 28H112V36H8z','#dcb47c')+p('M50 14H70V50H50z',H)+L('M22 36V44',S,2.4,1)})[k]; };
 return (sw,w='')=>{ const [t,a,b,k]=sw.split(' '), r=rnd(a?parseInt((a||'#123456').slice(1),16)%2147483646+7:7), id='sw'+(++n); let o='';
  if(t==='joint'||t==='tool') return `<svg viewBox="0 0 120 64" class="sw2 pic ${w}" aria-hidden="true">${t==='joint'?joint(0,0,a):tool(a)}</svg>`;
  if(t==='wood') o=wood(a,b,k,r);
  else if(t==='ply') o=[0,1,2,3,4,5,6].map(i=>i%2?F(`M0 ${i*9.2}H120v9.200H0z`,b,.75)+Array.from({length:22},(_,j)=>L(`M${j*5.6} ${i*9.2+1}v7`,a,1,.5)).join(''):L(`M0 ${i*9.2+4}H120`,b,.9,.5)).join('');
  else if(t==='mdf') o=Array.from({length:150},()=>`<circle cx="${(r()*120).toFixed(1)}" cy="${(r()*64).toFixed(1)}" r=".8" fill="${b}" opacity=".6"/>`).join('');
  else if(t==='chip') o=Array.from({length:70},()=>{const x=r()*116,y=r()*60,s=3+r()*6;return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${s.toFixed(1)} ${(r()*4-2).toFixed(1)}l-1 3l-${s.toFixed(1)} 0z" fill="${r()>.5?b:'#fff'}" opacity=".5"/>`;}).join('');
  else if(t==='metal') o=F('M20 0H42L14 64H-8z','#fff',.4)+F('M58 0H64L36 64H30z','#fff',.35)+F('M0 52H120V64H0z',b,.6);
  else if(t==='gloss') o=F('M0 40C40 30 80 52 120 38V64H0z',b,.7)+`<ellipse cx="34" cy="14" rx="24" ry="6" fill="#fff" opacity=".55"/>`;
  else if(t==='sheet') o=F('M84 64L120 34V64z',b)+F('M84 64L88 38L120 34z','#fff',.75)+L('M10 14H70M10 24H60M10 34H66',b,1.6,.8);
  else if(t==='flute') o=F('M0 0H120V10H0zM0 54H120V64H0z',b)+L('M0 52'+Array.from({length:6},()=>'c5 0 5 -40 10 -40s5 40 10 40').join(''),b,4,1);
  else if(t==='weave') for(let i=0;i<15;i++) for(let j=0;j<8;j++) o+=(i+j)%2?F(`M${i*8} ${j*8}h7v7h-7z`,b,.65):'';
  else if(t==='twill') for(let i=-8;i<16;i++) o+=L(`M${i*8} 64L${i*8+64} 0`,b,3.5,.8);
  else if(t==='knit') for(let j=0;j<7;j++) for(let i=0;i<13;i++) o+=L(`M${i*10-1} ${j*10}l5 8l5 -8`,b,2.4,.8);
  else if(t==='felt') for(let i=0;i<70;i++){const x=r()*120,y=r()*64;o+=L(`M${x.toFixed(1)} ${y.toFixed(1)}q${(r()*16-8).toFixed(1)} ${(r()*10-5).toFixed(1)} ${(r()*22-11).toFixed(1)} ${(r()*14-7).toFixed(1)}`,b,1.1,.75);}
  else if(t==='cloth') for(let i=0;i<10;i++) for(let j=0;j<6;j++) o+=(i+j)%2?F(`M${i*12} ${j*12}h12v12h-12z`,b):F(`M${i*12} ${j*12}h12v4h-12z`,'#fff',.16);
  else if(t==='dots') for(let i=0;i<46;i++) o+=`<circle cx="${(r()*120).toFixed(1)}" cy="${(r()*64).toFixed(1)}" r="${(1+r()*3).toFixed(1)}" fill="${r()>.5?b:'#fff'}" opacity=".7"/>`;
  else if(t==='ink') o=L('M8 50H40V20H70V44H112','#c9d2d8',4,1)+`<circle cx="8" cy="50" r="5" fill="#c9d2d8"/><circle cx="112" cy="44" r="5" fill="#c9d2d8"/>`;
  return `<svg viewBox="0 0 120 64" preserveAspectRatio="xMidYMid slice" class="sw2 ${w}" aria-hidden="true"><defs><clipPath id="${id}"><path d="M0 0H120V64H0z"/></clipPath></defs><path d="M0 0H120V64H0z" fill="${a}"/><g clip-path="url(#${id})">${o}</g></svg>`; };
})();
const catOf=id=>CAT.find(e=>e.id===id);
// "@mat oak beech" puts small catalogue cards in the notes. Pressing one opens it in the catalogue.
DIAGRAM.mat=a=>`<div class="mats">${a.split(' ').map(k=>{const e=catOf(k);if(!e)throw Error('No catalogue entry '+k);return `<button data-cat="${k}">${swatch(e.sw)}<b>${e.name}</b></button>`;}).join('')}</div>`;

addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog'); d.id='mc'; d.setAttribute('aria-labelledby','mc-h');
d.innerHTML=`<header><h2 id="mc-h">Materials catalogue</h2><div class="seg" id="mc-v" role="group" aria-label="View">${[['type','By type'],['prop','By property'],['cmp','Compare'],['mine','My list']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><button id="mc-x" aria-label="Close the catalogue" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="mc-ctl"><input id="mc-q" type="search" placeholder="Search, e.g. oak or waterproof" aria-label="Search the catalogue" autocomplete="off" spellcheck="false"><div class="pick" id="mc-s" role="group" aria-label="Which paper section">${[['','All'],['core','Section A list'],['timbers','Section B list']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><label class="mc-hide"><input type="checkbox" id="mc-hide"> Hide and test</label></div>
<div class="mc-in"><nav id="mc-n" aria-label="Lists"></nav><select id="mc-m" aria-label="Lists"></select><div id="mc-b" tabindex="-1"></div></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Materials catalogue" title="Materials catalogue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5H10V11H3zM14 5H21V11H14zM3 15H10V21H3zM14 15H21V21H14z"/></svg><span>Materials</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), $$=s=>[...d.querySelectorAll(s)], open=bar.querySelector('button');
let view='type', pick={type:'hard',prop:'hard'}, cmp=['oak','pine'], q='', sec='', from=null, seen='';
const stars=()=>Store.data.stars||{}, txt=e=>[e.name,GROUPS.find(g=>g.id===e.g).name,e.look,e.how,e.use,e.size,e.from,e.warn,e.x,...e.prop.map(p=>PROPS[p]),...e.why.flat()].filter(Boolean).join(' ').replace(/\*\*/g,'').toLowerCase();
const ok=e=>!sec||e.spec==='both'||e.spec===sec;
// What a card says. Everything in a .hd2 element is hidden by "Hide and test".
const HV=t=>`<span class="hd2">${inline(t)}</span>`;
const chips=e=>e.prop.map(p=>`<button class="chip hd2" data-prop="${p}">${PROPS[p]}</button>`).join('');
const row=(k,t)=>t?`<div class="r"><dt>${k}</dt><dd>${HV(t)}</dd></div>`:'';
const why=e=>`<ul class="why2">${e.why.map(([a,b])=>`<li><b>${inline(a)}</b><i aria-label="so">→</i>${HV(b)}</li>`).join('')}</ul>`;
const SEC={core:'Section A',timbers:'Section B',both:'Sections A and B'};
const card=e=>`<article class="me" data-id="${e.id}">${swatch(e.sw)}<div class="tx2"><h4>${e.name}</h4><p class="sp">${SEC[e.spec]}</p>${e.prop.length?`<div class="chips">${chips(e)}</div>`:''}${why(e)}<dl>${row('Used for',e.use)}${row('Looks like',e.look)}${row('How',e.how)}${row('Sizes',e.size)}${row('From',e.from)}</dl>${e.warn?`<p class="wn"><b>Watch out:</b> ${inline(e.warn)}</p>`:''}${e.x?`<p class="wn xt"><b>Extra:</b> ${inline(e.x)}</p>`:''}<button class="cm" data-cmp="${e.id}">Compare</button></div><button class="star" aria-pressed="${!!stars()[e.id]}" aria-label="${stars()[e.id]?'Remove from':'Add to'} My list" title="${stars()[e.id]?'Remove from':'Add to'} My list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/></svg></button></article>`;
const grid=L=>`<div class="mg">${L.map(card).join('')}</div>`;
const byGroup=L=>GROUPS.map(g=>[g,L.filter(e=>e.g===g.id)]).filter(x=>x[1].length).map(([g,E])=>`<section><h5>${g.name}</h5>${grid(E)}</section>`).join('');
const opts=v=>GROUPS.map(g=>`<optgroup label="${g.name}">${CAT.filter(e=>e.g===g.id).map(e=>`<option value="${e.id}"${e.id===v?' selected':''}>${e.name}</option>`).join('')}</optgroup>`).join('');
function compare(){
 const [a,b]=cmp.map(catOf), both=a.prop.filter(p=>b.prop.includes(p)), cell=(e,k)=>e[k]?inline(e[k]):'<span class="no2">Not listed</span>';
 const props=e=>e.prop.length?e.prop.map(p=>`<button class="chip${both.includes(p)?'':' df'}" data-prop="${p}">${PROPS[p]}</button>`).join(''):'<span class="no2">Not listed</span>';
 const rows=[['Properties',props],['Why choose it',e=>`<ul class="why2">${e.why.map(([x,y])=>`<li><b>${inline(x)}</b><i aria-label="so">→</i><span>${inline(y)}</span></li>`).join('')}</ul>`],['Used for',e=>cell(e,'use')],['Looks like',e=>cell(e,'look')],['Sizes',e=>cell(e,'size')],['Watch out',e=>cell(e,'warn')]];
 return `<h3>Compare two</h3><p class="sb">For questions such as “Explain one advantage of oak over pine”. The outlined properties are the ones they do not share.</p><div class="cmpw"><div class="cmp">${cmp.map((k,i)=>`<div class="ch"><select data-side="${i}" aria-label="${i?'Second':'First'} item">${opts(k)}</select>${swatch(catOf(k).sw)}</div>`).join('')}${rows.map(([h,f])=>`<h5>${h}</h5><div>${f(a)}</div><div>${f(b)}</div>`).join('')}</div></div>`;
}
function list(){
 let h=''; d.dataset.view=q?'find':view;
 if(q){ const L=CAT.filter(e=>ok(e)&&q.split(/\s+/).every(w=>txt(e).includes(w))).sort((a,b)=>b.name.toLowerCase().includes(q)-a.name.toLowerCase().includes(q)); h=`<h3>${L.length} ${L.length===1?'result':'results'}</h3>${L.length?grid(L):'<p>Nothing matches. Try a shorter word, or switch to All.</p>'}`; }
 else if(view==='type'){ const g=GROUPS.find(x=>x.id===pick.type), L=CAT.filter(e=>e.g===g.id&&ok(e)); h=`<h3>${g.name}</h3><p class="sb">${inline(g.intro)}</p>${L.length?grid(L):`<p>None of these are on the ${sec==='core'?'Section A':'Section B'} list. Press All to see them.</p>`}`; }
 else if(view==='prop'){ const L=CAT.filter(e=>e.prop.includes(pick.prop)&&ok(e)); h=`<h3>${PROPS[pick.prop]}</h3><p class="sb">${MEANS[pick.prop]}</p>${byGroup(L)||'<p>None on this list. Press All to see them.</p>'}`; }
 else if(view==='cmp') h=compare();
 else { const L=CAT.filter(e=>stars()[e.id]&&ok(e)); h=`<h3>My list</h3><p class="sb">${L.length?`${L.length} starred.`:'Nothing here yet. Press the star on anything you keep forgetting, and it will be saved here.'}</p>${byGroup(L)}`; }
 $('#mc-b').innerHTML=h; gaps();
}
const gaps=()=>{const on=$('#mc-hide').checked&&!(view==='cmp'&&!q);$('#mc-b').classList.toggle('hidekw',on);$$('.hd2').forEach(k=>{k.classList.remove('show');if(on){k.tabIndex=0;k.setAttribute('aria-label','Hidden, press to reveal');if(k.tagName==='SPAN')k.setAttribute('role','button');}else{k.removeAttribute('aria-label');if(k.tagName==='SPAN'){k.removeAttribute('tabindex');k.removeAttribute('role');}}});};
function draw(){
 $$('#mc-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===view)); $$('#mc-s button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===sec));
 const fams=[...new Set(GROUPS.map(g=>g.fam))], its=view==='type'?fams.map(f=>[f,GROUPS.filter(g=>g.fam===f).map(g=>[g.id,g.name,CAT.filter(e=>e.g===g.id&&ok(e)).length])]):view==='prop'?[['Properties',Object.entries(PROPS).map(([k,t])=>[k,t,CAT.filter(e=>e.prop.includes(k)&&ok(e)).length])]]:[];
 $('#mc-n').innerHTML=its.map(([g,L])=>`<h4>${g}</h4>${L.map(([k,t,n])=>`<button data-k="${k}"${!q&&pick[view]===k?' aria-current="true"':''}>${t}<small>${n}</small></button>`).join('')}`).join('');
 $('#mc-m').innerHTML=its.map(([g,L])=>`<optgroup label="${g}">${L.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</optgroup>`).join(''); $('#mc-m').value=pick[view]||''; $('#mc-n').hidden=$('#mc-m').hidden=!its.length;
 list();
}
const go=(v,k)=>{ view=v; if(k) pick[v]=k; q=''; $('#mc-q').value=''; draw(); $('#mc-b').scrollTop=0; };
$('#mc-v').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k);};
$('#mc-s').onclick=e=>{const b=e.target.closest('button');if(b){sec=b.dataset.k;draw();$('#mc-b').scrollTop=0;}};
$('#mc-n').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;go(view,k);$$('#mc-n button').find(x=>x.dataset.k===k)?.focus({preventScroll:true});};
$('#mc-m').onchange=e=>go(view,e.target.value);
$('#mc-q').oninput=e=>{q=e.target.value.trim().toLowerCase();draw();$('#mc-b').scrollTop=0;};
$('#mc-hide').onchange=gaps;
const toggle=k=>{k.classList.toggle('show');k.classList.contains('show')?k.removeAttribute('aria-label'):k.setAttribute('aria-label','Hidden, press to reveal');};
$('#mc-b').onclick=e=>{
 const h=e.target.closest('.hd2'); if(h&&$('#mc-b').classList.contains('hidekw')){toggle(h);return;}
 const s=e.target.closest('.star'); if(s){const id=s.closest('.me').dataset.id,on=!stars()[id];Store.save('stars',{[id]:on});if(view==='mine'&&!q){list();$('#mc-b').focus({preventScroll:true});}else{s.setAttribute('aria-pressed',on);s.title=(on?'Remove from':'Add to')+' My list';s.setAttribute('aria-label',s.title);}return;}
 const p=e.target.closest('[data-prop]'); if(p){go('prop',p.dataset.prop);return;}
 const c=e.target.closest('[data-cmp]'); if(c){const id=c.dataset.cmp;if(cmp[0]!==id){const g=catOf(id).g;cmp=[id,cmp[0]&&catOf(cmp[0]).g===g?cmp[0]:(CAT.find(x=>x.g===g&&x.id!==id)||catOf('pine')).id];}go('cmp');}
};
$('#mc-b').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('span.hd2')){e.preventDefault();toggle(e.target);}};
$('#mc-b').onchange=e=>{const s=e.target.closest('[data-side]');if(s){cmp[s.dataset.side]=s.value;list();$(`[data-side="${s.dataset.side}"]`).focus();}};
// Opening and closing never moves the page underneath, and hands the keyboard back. On a topic page it opens at the list that topic uses.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
const START={woods:'hard',timbers:'hard',properties:'hard',metals:'ferrous',papers:'paper',polymers:'thermoform',textiles:'fibre',smart:'smartm',composites:'comp',stock:'stockf',shapes:'stockf',shaping:'tool',processes:'tool',quantity:'tool',joints:'joint',fixing:'fix',finishes:'finish',forces:'joint',choosing:'ferrous'};
const best=()=>{const m=location.hash.match(/^#(.+)-(learn|recap|test)$/),t=m&&m[1];if(!t||t===seen)return '';seen=t;return START[t]||'';};
const show=()=>{ if(!d.open) d.showModal(); $('#mc-x').focus({preventScroll:true}); };
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; const b=best(); b?go('type',b):draw(); show(); };
document.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;from=b;const x=catOf(b.dataset.cat);sec='';if(x){go('type',x.g);show();const c=$(`.me[data-id="${x.id}"]`);c.classList.add('hit');c.scrollIntoView({block:'center'});}else{go('type',b.dataset.cat);show();}});
$('#mc-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
addEventListener('hashchange',()=>{ if(d.open) d.close(); });
});
// Shown at the top of each property's page.
const MEANS={hard:'Resists **scratches, dents and wear**. Use it for things that are rubbed or walked on.',tough:'Absorbs **impact** without breaking. Use it for things that get dropped or hit.',durable:'Lasts a long time, especially **outdoors**, without rotting or wearing out.',strong:'Takes a **load** without breaking.',light:'Low weight, so it is easier to carry, move or power.',soft:'Easy to cut and shape, but also easy to dent.',flexible:'**Bends** without breaking.',elastic:'Stretches or bends, then **returns to its original shape**.',rigid:'Does **not bend**.',brittle:'**Snaps or shatters** with little warning. The opposite of tough.',ductile:'Can be **drawn into a wire** without snapping.',malleable:'Can be **pressed or hammered into shape** without cracking. Use this word for metals, not wood.',conductor:'Lets heat and electricity pass through it easily.',einsulator:'Does **not** let electricity through, so it protects the user from shocks. Always say **electrical** insulator.',hinsulator:'Does **not** let heat through easily. Always say **heat** or **thermal** insulator.',rustproof:'Does not rust or corrode when wet.',waterproof:'Water does not soak in.',smooth:'Good for painting, printing or safe handling. Say what the smoothness is **for**.',absorbent:'Soaks up liquid. Good in a towel, bad in a table.',transparent:'**Transparent**: you can see through it clearly. **Translucent**: only light gets through. **Opaque**: neither.',printable:'Takes ink well and gives a sharp, bright image.',biodegradable:'Broken down naturally by **bacteria and fungi**, so it does not stay in landfill.',attractive:'A characteristic, not a working property. Always **describe** the colour or grain.',stable:'Stays flat, and does not twist or warp.',cheap:'“Cheap” alone earns nothing. Say **why** it costs less.'};
for(const k in MEANS) MEANS[k]=inline(MEANS[k]);
