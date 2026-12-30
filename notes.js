// Turns the plain-text notes in topics/ into pages. The format, by example:
//   learn:  "## id | menu name | 1.1, 1.2" starts a section, "# Title", "### Subheading", "- bullet", "1. step", "| table | row |",
//           "@name args" draws a diagram or animation, "!!! Title" ... "!!!" is an orange exam box, "M. point" is a marking point,
//           "~ " in front of a line, or "~~~" around several, marks it as extra (hidden by "Essentials only").
//   **bold**, [text](#link), [text](#cat-oak) opens the Materials catalogue at that entry. m^2 and mm^3 make powers. † marks a figure not confirmed in a second source.
// exam: "# title @1.2.1, 1.2.2", any introduction, then for each part "(q) the question", "(a) model answer" (one line per paragraph),
//   "- one mark" for every mark and "> watch out". Questions marked by levels are "(q6)" or "(q9)", with "- point you could develop" lines.
const TOPICS={};
const P0='https://qualifications.pearson.com/content/dam/pdf/GCSE/';
const SOURCES={r25:['Design-and-Technology/2017/Exam-materials/1dt0-1f-pef-20250821.pdf','examiner report, June 2025'],r24:['Design-and-Technology/2017/Exam-materials/1dt0-1f-pef-20240822.pdf','examiner report, June 2024'],r23:['Design-and-Technology/2017/Exam-materials/1dt0-1f-pef-20230824.pdf','examiner report, June 2023'],
 m21:['design-and-technology/2017/exam-materials/1DT0_1F_rms_20220224.pdf','mark scheme, November 2021'],q21:['design-and-technology/2017/exam-materials/1DT0_1F_que_20211119.pdf','question paper, November 2021'],m24:['','mark scheme, June 2024']};
// "@src r25 m24": r = examiner report, m = mark scheme, q = question paper, then the year.
const srcLink=s=>{const x=SOURCES[s];if(!x)throw Error('Bad source '+s);return x[0]?`<a href="${P0}${x[0]}">${x[1]}</a>`:x[1];};
const chem=s=>s.replace(/\^([23])(?!\d)/g,'<sup>$1</sup>');
const inline=s=>chem(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((.+?)\)/g,(m,t,h)=>h.startsWith('#cat-')?`<button class="cl2" data-cat="${h.slice(5)}">${t}</button>`:`<a href="${h}">${t}</a>`);
const DIAGRAM={}; // name -> function(args, text block) returning HTML
function blocks(src){
 const L=src.split('\n'); let out='', i=0, list=null;
 const close=()=>{ if(list){ out+=`</${list==='ms'?'ol':list}>`; list=null; } };
 const item=(k,t)=>{ if(list!==k){ close(); out+=k==='ms'?'<ol class="ms">':`<${k}>`; list=k; } const x=t.startsWith('~ '); out+=`<li${x?' class="extra"':''}>${inline(x?t.slice(2):t)}</li>`; };
 for(;i<L.length;i++){ let s=L[i].trim(), m; if(!s){ close(); continue; }
  if(m=s.match(/^- (.*)/)){ item('ul',m[1]); continue; } if(m=s.match(/^\d+\. (.*)/)){ item('ol',m[1]); continue; } if(m=s.match(/^M\. (.*)/)){ item('ms',m[1]); continue; }
  close();
  const until=end=>{ const b=[]; for(i++;i<L.length&&L[i].trim()!==end;i++) b.push(L[i]); return b.join('\n'); };
  if(s==='~~~'){ out+=`<div class="extra">${blocks(until('~~~'))}</div>`; continue; }
  if(m=s.match(/^!!! (.*)/)){ out+=`<aside class="exam"><h4>${inline(m[1])}</h4>${blocks(/loses marks|checks before|Characteristic or/.test(m[1])?until('!!!').replace(/^M\. /gm,'- '):until('!!!'))}</aside>`; continue; }
  let x=''; if(s.startsWith('~ ')){ x=' class="extra"'; s=s.slice(2); }
  if(m=s.match(/^(#{1,4}) (.*)/)){ const n=[0,2,2,3,5][m[1].length]; out+=`<h${n}${x}>${inline(m[2])}</h${n}>`; continue; }
  if(m=s.match(/^@src (.*)/)){ out+=`<p class="src">Based on: ${m[1].split(/\s+/).map(srcLink).join(', ')}</p>`; continue; }
  if(m=s.match(/^@(\w+) ?(.*)/)){ let args=m[2], body=''; if(args.endsWith('<<')){ args=args.slice(0,-2).trim(); body=until('>>'); } const d=DIAGRAM[m[1]]; if(!d) throw Error('No diagram '+m[1]); out+=x?`<div${x}>${d(args,body)}</div>`:d(args,body); continue; }
  if(s.startsWith('|')){ const R=[]; for(;i<L.length&&L[i].trim().startsWith('|');i++) R.push(L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); i--;
   const row=(r,t)=>{const y=r[0].startsWith('~ ');return `<tr${y?' class="extra"':''}>${r.map((c,j)=>`<${t}>${inline(j||!y?c:c.slice(2))}</${t}>`).join('')}</tr>`;};
   out+=`<div class="scroll"><table${R[0].length>2?' class="stack"':''}><thead>${row(R[0],'th')}</thead><tbody>${R.slice(1).map(r=>row(r,'td')).join('')}</tbody></table></div>`; continue; }
  out+=`<p${x}>${inline(s)}</p>`;
 }
 close(); return out;
}
function topic(id,t){
 const cut=(s,re)=>s.trim().split(re).filter(x=>x.trim());
 const sections=cut(t.learn,/^## /m).map(s=>{const n=s.indexOf('\n'),[sid,nav,spec]=s.slice(0,n).split('|').map(x=>x.trim());return {id:sid,nav,spec:spec.split(/,\s*/).filter(Boolean),html:blocks(s.slice(n+1))};});
 const recap=cut(t.recap,/^# /m).map(s=>{const [h,...r]=s.trim().split('\n');return [inline(h),[],r.filter(x=>x.trim()).map(x=>inline(x.trim().replace(/^- /,'')))];});
 const quiz=cut(t.quiz,/^\? /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[q,sp]=L[0].split(/ @(?=[\dM.]+$)/);const g=c=>L.filter(x=>x.startsWith(c+' ')).map(x=>inline(x.slice(2)));const o=[...g('='),...g('-')];if(!sp||o.length<3||g('=').length!==1||!g('>').length||new Set(o).size!==o.length)throw Error(id+' quiz: '+q);return [inline(q),o,g('>').join(' '),sp];});
 const exam=cut(t.exam,/^# /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()).filter(Boolean),[title,spec]=L[0].split(' @'),e={title:inline(title),spec,intro:'',parts:[]};let p=null;
  for(const x of L.slice(1)){ const q=x.match(/^\(q([69]?)\) (.*)/);if(q){p=[inline(q[2]),'',[],'',+q[1]];e.parts.push(p);} else if(!p) e.intro+=x+'\n'; else if(x.startsWith('(a) ')) p[1]+=(p[1]?'</p><p>':'')+inline(x.slice(4)); else if(x.startsWith('- ')) p[2].push(inline(x.slice(2))); else if(x.startsWith('> ')) p[3]=inline(x.slice(2)); else throw Error(id+' exam: '+x); }
  e.intro=blocks(e.intro); if(!spec||!e.parts.length||e.parts.some(p=>!p[1]||!p[2].length||p[4]&&p[2].length<4)) throw Error(id+' exam: '+title); return e; });
 TOPICS[id]={paper:t.paper||'',lead:t.lead,sections,recap,quiz,exam};
}
