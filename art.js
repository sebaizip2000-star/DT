// Decorative drawings for the page headers. ART.home, and ART[1] to ART[7] for the sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c='l')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
 const teeth=(R,n,c)=>{let d='';for(let i=0;i<n;i++)for(const [k,r] of [[0,R],[.3,R],[.42,R+9],[.78,R+9],[.9,R]]){const a=(i+k)/n*6.283;d+=(d?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1);}return P(d+'z',c)+C(0,0,R*.28);};
 const gears=at(-34,14,teeth(38,12,'a'))+at(42,-22,teeth(24,8,'b'));
 const factory=P('M-86 56V-8L-52 14V-8L-18 14V-8L16 14V-44H34V56z','a')+P('M34 56V-14H86V56z','b')+[-70,-40,-10,20].map(x=>P(`M${x} 30h14v12h-14z`)).join('')+P('M25 -52c-4 -10 8 -10 4 -20','d')+P('M50 6h20M50 24h20');
 const blocks=P('M-80 -4L-44 -22L-8 -4L-44 14z','b')+P('M-80 -4V40L-44 58V14z','a')+P('M-8 -4V40L-44 58V14z')+C(34,20,30,'a')+C(34,20,12)+P('M22 -58h52v34h-52z','b')+P('M22 -48h52M22 -36h52');
 const pencil=at(0,0,`<g transform="rotate(-35)">${P('M-86 -12H52V12H-86z','a')}${P('M52 -12L84 0L52 12z','b')}${P('M-86 -12V12M-70 -12V12M-70 0H52')}</g>`)+P('M-70 58H60','d');
 const log=C(-30,6,48,'a')+[34,22,11].map(r=>C(-30,6,r)).join('')+P('M-30 -42H60a16 48 0 0 1 0 96H-30','l')+P('M30 -20H64M36 10H70M28 36H62','d');
 const saw=P('M-84 -26H46V18H-84z','a')+P('M-84 18'+Array.from({length:13},()=>'l5 9l5 -9').join(''))+P('M46 -34C90 -40 92 40 46 30z','b')+P('M58 -14C74 -16 74 16 58 14z');
 const ruler=P('M-86 -4H86V34H-86z','a')+Array.from({length:16},(_,i)=>P(`M${-75+i*10} -4v${i%5?9:18}`)).join('')+P('M-50 -58L26 -18H-50z','b');
 const svg=(w,h,b,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`, one=b=>svg(200,150,at(100,75,b));
 return {home:svg(560,250,at(96,80,saw,.95)+at(276,66,gears,.8)+at(450,84,log,.95)+at(150,196,ruler,.75)+at(330,190,pencil,.75)+at(486,204,blocks,.55),'big'),1:one(factory),2:one(gears),3:one(blocks),4:one(pencil),5:one(log),6:one(saw),7:one(ruler)};
})();
