// Animations, placed from the notes with "@anim name argument".
const lit={dark:false};
const ANIM={}; // name -> function(element, calm, argument) returning something with stop()
{
const rnd=(a,b)=>a+Math.random()*(b-a), FN='"Atkinson Hyperlegible Next",system-ui,sans-serif';
// A canvas with controls. o: {h(w), ui:[...], say, init(s), step(s,dt), draw(s,g), warp}
// ui items: {b:'Button',f(s,button)} or {r:'label',id,min,max,v,ends:['low','high']} or {pick:[[value,label]...],id}
function scene(el,calm,o){
 el.innerHTML=`${(o.ui||[]).map((u,i)=>u.pick?`<div class="pick" data-u="${i}" role="group" aria-label="${o.label}">${u.pick.map(([v,t])=>`<button data-v="${v}">${t}</button>`).join('')}</div>`:'').join('')}<canvas role="img" aria-label="${o.label}"></canvas><div class="ctl">${(o.ui||[]).map((u,i)=>u.r?`<label class="rng"><span>${u.r}</span><small>${u.ends[0]}</small><input type="range" data-u="${i}" min="${u.min}" max="${u.max}" step="any" value="${u.v}"><small>${u.ends[1]}</small></label>`:u.b?`<button data-u="${i}">${u.b}</button>`:'').join('')}<button class="pp"></button><button class="rs">Start again</button></div><p class="say" aria-live="polite"></p>`;
 const cv=el.querySelector('canvas'), g=cv.getContext('2d'), s={v:{},t:0,el}, pp=el.querySelector('.pp'), say=el.querySelector('.say'); let raf=0,last=0,seen=false,dead=false,on=!calm;
 for(const u of o.ui||[]){ if(u.r) s.v[u.id]=u.v; if(u.pick) s.v[u.id]=u.pick[0][0]; }
 s.say=t=>{ if(say.dataset.t!==t){ say.dataset.t=t; say.innerHTML=chem(t); } };
 const marks=()=>el.querySelectorAll('.pick').forEach(p=>p.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(s.v[o.ui[p.dataset.u].id]))));
 const draw=()=>{ const st=getComputedStyle(cv); s.ink=st.color; s.acc=st.borderTopColor; s.cop=st.outlineColor; s.soft=st.textDecorationColor; s.tint=st.columnRuleColor; s.tint2=st.caretColor; s.dark=lit.dark=document.documentElement.dataset.theme==='dark'||document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches; g.clearRect(0,0,s.W,s.H); g.textAlign='center'; g.textBaseline='middle'; g.lineCap='round'; g.font='600 14px '+FN; o.draw(s,g); };
 const step=dt=>{ s.t+=dt; o.step(s,dt); };
 const reset=()=>{ s.W=cv.clientWidth||320; s.H=o.h?o.h(s.W):300; const d=devicePixelRatio||1; cv.width=s.W*d; cv.height=s.H*d; cv.style.height=s.H+'px'; g.setTransform(d,0,0,d,0,0); s.t=0; o.init(s); s.say(typeof o.say==='function'?o.say(s):o.say||''); for(let i=0;i<(calm?(o.warp||3):0)*60;i++) step(1/60); draw(); };
 const loop=()=>{ if(raf||dead||!on||!seen) return; const f=t=>{ raf=0; if(dead||!on||!seen){last=0;return;} step(Math.min(.034,(t-(last||t))/1000)); last=t; draw(); raf=requestAnimationFrame(f); }; raf=requestAnimationFrame(f); };
 const lab=()=>pp.textContent=on?'Pause':'Play'; lab();
 pp.onclick=()=>{ on=!on; lab(); loop(); }; el.querySelector('.rs').onclick=()=>{ reset(); loop(); };
 el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const p=b.closest('.pick'); if(p){ const u=o.ui[p.dataset.u]; s.v[u.id]=b.dataset.v; marks(); if(u.f) u.f(s,b); else reset(); s.say(typeof o.say==='function'?o.say(s):o.say||''); draw(); } else if(b.dataset.u){ o.ui[b.dataset.u].f(s,b); if(typeof o.say==='function') s.say(o.say(s)); draw(); } });
 el.addEventListener('input',e=>{ if(e.target.type==='range'){ s.v[o.ui[e.target.dataset.u].id]=+e.target.value; if(typeof o.say==='function') s.say(o.say(s)); draw(); } });
 if(o.still){pp.hidden=true;el.querySelector('.rs').hidden=true;} marks(); const ro=new ResizeObserver(()=>{ if(cv.clientWidth&&cv.clientWidth!==s.W) reset(); }); ro.observe(cv); const io=new IntersectionObserver(e=>{ seen=e[0].isIntersecting; loop(); }); io.observe(cv);
 return {draw(){ if(s.W) draw(); },stop(){ dead=true; ro.disconnect(); io.disconnect(); }};
}
const TAU=Math.PI*2, line=(g,p,c,w=3)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke();};
const dot=(g,x,y,r,c,s)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill();if(s){g.lineWidth=2;g.strokeStyle=s;g.stroke();}};
const text=(g,s,t,x,y,c=s.ink,a='center')=>{g.fillStyle=c;g.textAlign=a;g.fillText(t,x,y);};
const arrow=(g,x,y,X,Y,c,w=3)=>{const a=Math.atan2(Y-y,X-x);line(g,[[x,y],[X-8*Math.cos(a),Y-8*Math.sin(a)]],c,w);g.beginPath();g.moveTo(X,Y);g.lineTo(X-12*Math.cos(a-.45),Y-12*Math.sin(a-.45));g.lineTo(X-12*Math.cos(a+.45),Y-12*Math.sin(a+.45));g.closePath();g.fillStyle=c;g.fill();};

// ---- Cams. The lift is worked out from the real profile, so the graph is what this shape would do.
const N=360, PROF={
 pear:t=>{const d=Math.abs(((t+Math.PI)%TAU+TAU)%TAU-Math.PI), R=34, T=72; const h=1.15; return d<h?R+(T-R)*(.5+.5*Math.cos(d/h*Math.PI)):R;},
 ecc:t=>{const R=46,e=20; return e*Math.cos(t)+Math.sqrt(R*R-(e*Math.sin(t))**2);},
 snail:t=>{const u=(((-t)%TAU+TAU)%TAU)/TAU; return 30+40*u;}};
const liftOf=(k,fo)=>{const f=PROF[k],r=Array.from({length:N},(_,i)=>f(i/N*TAU)),out=[];for(let i=0;i<N;i++){let m=0;for(let j=0;j<N;j++){const d=(j/N-i/N)*TAU,x=r[j]*Math.sin(d),y=r[j]*Math.cos(d);if(y<=0)continue;if(fo==='flat'){if(Math.abs(x)<34)m=Math.max(m,y);}else if(fo==='roller'){if(Math.abs(x)<11)m=Math.max(m,y+Math.sqrt(121-x*x)-11);}else if(j===i)m=Math.max(m,r[j]);}out.push(m);}return out;};
ANIM.cam=(el,calm)=>scene(el,calm,{label:'A rotating cam pushing a follower up and down',h:w=>w<560?470:300,warp:1.2,
 ui:[{pick:[['pear','Pear-shaped'],['ecc','Eccentric (circular)'],['snail','Drop (snail)']],id:'k'},{pick:[['knife','Knife follower'],['roller','Roller follower'],['flat','Flat follower']],id:'f'}],
 say:s=>({pear:'**Pear:** the follower stays still (dwells) for about half a turn, then rises and falls.',ecc:'**Eccentric:** a circle with its pivot off centre. The follower rises and falls smoothly all the time.',snail:'**Drop:** the follower rises slowly, then drops suddenly. It can only turn one way.'}[s.v.k]+' '+({knife:'**Knife:** accurate, but the point wears quickly.',roller:'**Roller:** little friction, so it runs smoothly, but it costs more.',flat:'**Flat:** can carry a load, but has more friction and is less accurate.'}[s.v.f])).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),
 init(s){s.L=liftOf(s.v.k,s.v.f);s.min=Math.min(...s.L);s.max=Math.max(...s.L);s.a=0;},
 step(s,dt){s.a=(s.a+dt*1.5)%TAU;},
 draw(s,g){const small=s.W<560,cx=small?s.W/2:s.W*.24,cy=212,f=PROF[s.v.k],i=Math.round(s.a/TAU*N)%N,L=s.L[i],top=cy-L;
  g.beginPath();for(let j=0;j<=N;j++){const t=j/N*TAU,r=f(t),b=t-s.a-Math.PI/2;const x=cx+r*Math.cos(b),y=cy+r*Math.sin(b);j?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.fillStyle=s.tint;g.fill();g.strokeStyle=s.acc;g.lineWidth=3;g.stroke();dot(g,cx,cy,6,s.bg||s.ink);
  g.strokeStyle=s.soft;g.lineWidth=3;line(g,[[cx-14,58],[cx-14,96]],s.soft,5);line(g,[[cx+14,58],[cx+14,96]],s.soft,5);
  const c=s.cop;if(s.v.f==='knife'){line(g,[[cx,top-14],[cx,top-108]],c,9);g.beginPath();g.moveTo(cx,top);g.lineTo(cx-9,top-17);g.lineTo(cx+9,top-17);g.closePath();g.fillStyle=c;g.fill();}else if(s.v.f==='roller'){line(g,[[cx,top-22],[cx,top-108]],c,9);dot(g,cx,top-11,10,s.tint2,c);}else{line(g,[[cx,top-6],[cx,top-108]],c,9);line(g,[[cx-34,top-3],[cx+34,top-3]],c,7);}
  const X=small?44:s.W*.52,Wd=(small?s.W-60:s.W*.44),Y=small?440:226,H=small?90:140,yy=v=>Y-8-(v-s.min)/(s.max-s.min||1)*(H-16);
  line(g,[[X,Y-H],[X,Y],[X+Wd,Y]],s.ink,2);g.beginPath();s.L.forEach((v,j)=>{const x=X+j/N*Wd;j?g.lineTo(x,yy(v)):g.moveTo(x,yy(v));});g.strokeStyle=s.acc;g.lineWidth=3;g.stroke();dot(g,X+i/N*Wd,yy(L),7,s.cop);text(g,s,'One full turn',X+Wd/2,Y+18);g.save();g.translate(X-16,Y-H/2);g.rotate(-Math.PI/2);text(g,s,'Height',0,0);g.restore();}});

// ---- Gears. Teeth numbers set the speeds.
const gear=(g,s,x,y,n,a,col,m=5)=>{const R=n*m/2;g.beginPath();for(let i=0;i<n;i++)for(const [k,r] of [[-.25,R-m*1.1],[-.14,R+m*.85],[.14,R+m*.85],[.25,R-m*1.1]]){const t=a+(i+k)/n*TAU,X=x+r*Math.cos(t),Y=y+r*Math.sin(t);i||k!==-.25?g.lineTo(X,Y):g.moveTo(X,Y);}g.closePath();g.fillStyle=s.tint;g.fill();g.strokeStyle=col;g.lineWidth=2;g.stroke();dot(g,x,y,5,s.ink);dot(g,x+R*.6*Math.cos(a),y+R*.6*Math.sin(a),5,s.cop);};
const spin=(g,s,x,y,r,cw)=>{const a0=cw?-2.2:-.94,a1=cw?-.94:-2.2;g.beginPath();g.arc(x,y,r,a0,a1,!cw);g.strokeStyle=s.cop;g.lineWidth=3;g.stroke();const X=x+r*Math.cos(a1),Y=y+r*Math.sin(a1),d=a1+(cw?1:-1)*Math.PI/2;g.beginPath();g.moveTo(X+10*Math.cos(d),Y+10*Math.sin(d));g.lineTo(X+7*Math.cos(d+2),Y+7*Math.sin(d+2));g.lineTo(X+7*Math.cos(d-2),Y+7*Math.sin(d-2));g.closePath();g.fillStyle=s.cop;g.fill();};
ANIM.gears=(el,calm)=>scene(el,calm,{label:'Gears turning together',h:()=>250,warp:.4,
 ui:[{pick:[['simple','Simple'],['idler','With an idler'],['compound','Compound'],['rack','Rack and pinion']],id:'k'}],
 say:s=>({simple:'The 12-tooth driver turns the 24-tooth driven gear. The driven gear turns at <b>half the speed</b>, in the <b>opposite direction</b>.',idler:'The idler in the middle makes the output turn the <b>same way</b> as the input. It does <b>not</b> change the speed.',compound:'Two gears are fixed on the middle shaft, so the speed drops <b>twice</b>: 2 × 2 = 4 times slower.',rack:'The round pinion turns, and the flat rack moves in a <b>straight line</b>. Rotary becomes linear.'}[s.v.k]),
 init(){},step(){},
 draw(s,g){const t=s.t*1.4,k=Math.min(1,s.W/420),cx=s.W/2;g.save();g.translate(cx,132);g.scale(k,k);const lab=(t1,x,y)=>text(g,s,t1,x,y);
  if(s.v.k==='simple'){gear(g,s,-62,0,12,t,s.acc,8);gear(g,s,82,0,24,-t/2+Math.PI/24+0,s.acc,8);lab('Driver: 12 teeth',-84,-76);lab('Driven: 24',82,110);spin(g,s,-62,0,62,true);}
  if(s.v.k==='idler'){gear(g,s,-120,0,12,t,s.acc,7);gear(g,s,-120+42+35,0,10,-t*1.2+Math.PI/10,s.soft,7);gear(g,s,-120+42+70+63,0,18,t*12/18,s.acc,7);lab('Input',-120,72);lab('Idler',-43,62);lab('Output',55,92);spin(g,s,-120,0,54,true);spin(g,s,55,0,76,true);}
  if(s.v.k==='compound'){gear(g,s,-110,0,10,t,s.acc,7);gear(g,s,-5,0,20,-t/2+Math.PI/20,s.acc,7);gear(g,s,-5,0,10,-t/2,s.cop,7);gear(g,s,100,0,20,t/4+Math.PI/20,s.cop,7);lab('Input 10',-110,62);lab('20 and 10, fixed together',-5,100);lab('Output 20',116,-88);}
  if(s.v.k==='rack'){const n=14,m=8,R=n*m/2,q=Math.sin(s.t*.9)*1.5;gear(g,s,0,-34,n,q+Math.PI/2,s.acc,m);const p=Math.PI*m,o=-q*R,y=-34+R;g.beginPath();for(let i=-6;i<=5;i++){const x=o+(i+.5)*p;g.lineTo(x-p*.28,y+m);g.lineTo(x-p*.14,y-m*.8);g.lineTo(x+p*.14,y-m*.8);g.lineTo(x+p*.28,y+m);}g.lineTo(o+6*p,y+m);g.lineTo(o+6*p,y+30);g.lineTo(o-6*p,y+30);g.lineTo(o-6*p,y+m);g.closePath();g.fillStyle=s.tint2;g.fill();g.strokeStyle=s.cop;g.lineWidth=2;g.stroke();lab('Pinion',0,-108);lab('Rack',0,82);}
  g.restore();}});

// ---- Belt and pulleys
ANIM.belt=(el,calm)=>scene(el,calm,{label:'Two pulleys joined by a belt',h:()=>230,warp:.4,
 ui:[{pick:[['a','Small drives large'],['b','Large drives small'],['x','Crossed belt']],id:'k'}],
 say:s=>({a:'A 40 mm pulley drives an 80 mm pulley. The output is <b>slower</b> (half the speed) but turns with <b>more force</b>.',b:'An 80 mm pulley drives a 40 mm pulley. The output is <b>twice as fast</b>, but with less turning force.',x:'Crossing the belt makes the output turn the <b>opposite way</b>. The speed is not changed by crossing.'}[s.v.k]),init(){},step(){},
 draw(s,g){const k=Math.min(1,s.W/420),R1=s.v.k==='b'?64:32,R2=s.v.k==='b'?32:64,D=210,x1=-D/2,x2=D/2,X=s.v.k==='x',t=s.t*1.6;g.save();g.translate(s.W/2,112);g.scale(k,k);const p=(R1+(X?R2:-R2))/D,b=Math.acos(p);
  g.beginPath();if(!X){g.arc(x1,0,R1,b,TAU-b);g.arc(x2,0,R2,-b,b);}else{g.arc(x1,0,R1,b,TAU-b);g.arc(x2,0,R2,Math.PI-b,Math.PI+b,true);}g.closePath();g.strokeStyle=s.ink;g.lineWidth=7;g.stroke();g.strokeStyle=s.cop;g.lineWidth=3;g.setLineDash([14,14]);g.lineDashOffset=-t*R1;g.stroke();g.setLineDash([]);
  for(const [x,R,a] of [[x1,R1,t],[x2,R2,t*R1/R2*(X?-1:1)]]){dot(g,x,0,R-4,s.tint,s.acc);line(g,[[x,0],[x+(R-8)*Math.cos(a),(R-8)*Math.sin(a)]],s.acc,4);dot(g,x,0,6,s.ink);}
  text(g,s,'Driver (input)',x1,92);text(g,s,'Driven (output)',x2,92);g.restore();}});

// ---- Crank and slider
ANIM.crank=(el,calm)=>scene(el,calm,{label:'A crank and slider',h:()=>210,warp:.5,say:'The crank <b>rotates</b>. The connecting rod pushes and pulls the slider, which <b>reciprocates</b>: it moves backwards and forwards in a straight line. The slider can drive the crank instead, as a piston does in a car engine.',init(){},step(){},
 draw(s,g){const k=Math.min(1,s.W/430),a=s.t*1.8,r=48,l=140,X=-120,px=X+r*Math.cos(a),py=r*Math.sin(a),sx=px+Math.sqrt(l*l-py*py);g.save();g.translate(s.W/2-10,100);g.scale(k,k);line(g,[[-10,22],[150,22]],s.soft,4);line(g,[[-10,-22],[150,-22]],s.soft,4);dot(g,X,0,62,s.tint,s.acc);dot(g,X,0,6,s.ink);g.fillStyle=s.tint2;g.fillRect(sx-26,-19,56,38);g.strokeStyle=s.cop;g.lineWidth=3;g.strokeRect(sx-26,-19,56,38);line(g,[[px,py],[sx,0]],s.cop,9);dot(g,px,py,7,s.ink);dot(g,sx,0,6,s.ink);text(g,s,'Crank',X,84);text(g,s,'Connecting rod',0,-44);text(g,s,'Slider',96,46);g.restore();}});

// ---- Linkages
ANIM.linkage=(el,calm)=>scene(el,calm,{label:'Linkages moving',h:()=>250,warp:.8,ui:[{pick:[['rev','Reverse motion'],['bell','Bell crank']],id:'k'}],
 say:s=>s.v.k==='rev'?'The input goes one way and the output goes the <b>opposite</b> way. If the pivot is in the <b>centre</b>, both move the same distance.':'A bell crank turns a movement through <b>90°</b>, as in a bike brake. If the arms are different lengths, the size of the movement changes too.',init(){},step(){},
 draw(s,g){const q=Math.sin(s.t*1.5)*.42,k=Math.min(1,s.W/400);g.save();g.translate(s.W/2,122);g.scale(k,k);
  if(s.v.k==='rev'){const L=70,tx=L*Math.sin(q),ty=-L*Math.cos(q);line(g,[[tx,ty],[tx-130,ty]],s.acc,9);line(g,[[-tx,-ty],[-tx+130,-ty]],s.acc,9);line(g,[[tx,ty],[-tx,-ty]],s.cop,11);dot(g,tx,ty,6,s.ink);dot(g,-tx,-ty,6,s.ink);dot(g,0,0,9,s.tint,s.ink);text(g,s,'Fixed pivot',54,0);const d=Math.cos(s.t*1.5)>0?1:-1;arrow(g,-90,-100,-90+d*30,-100,s.ink);arrow(g,90,102,90-d*30,102,s.ink);text(g,s,'Input',-140,-100);text(g,s,'Output',146,102);}
  else{const L=84,ax=L*Math.sin(q),ay=-L*Math.cos(q),bx=L*Math.cos(q),by=L*Math.sin(q),ox=-20,oy=30;line(g,[[ox+ax,oy+ay],[ox,oy],[ox+bx,oy+by]],s.cop,11);line(g,[[ox+ax,oy+ay],[ox+ax-110,oy+ay]],s.acc,9);line(g,[[ox+bx,oy+by],[ox+bx,oy+by+62]],s.acc,9);dot(g,ox+ax,oy+ay,6,s.ink);dot(g,ox+bx,oy+by,6,s.ink);dot(g,ox,oy,9,s.tint,s.ink);text(g,s,'Fixed pivot',ox-52,oy+8);const d=Math.cos(s.t*1.5)>0?1:-1;arrow(g,-100,-84,-100+d*30,-84,s.ink);arrow(g,110,70,110,70+d*28,s.ink);text(g,s,'Input',-150,-84);text(g,s,'Output',150,72);}
  g.restore();}});
}
