// The "Learn by heart" pages: short facts that simply have to be memorised, each with a self-test.
// fact() makes one group of pages, such as Units. Inside it, every "# Title" starts a page of its own, so each page holds one list.
//   "# + Title" adds a second list to the page above instead. Use it only when both lists are about the same thing.
// "# Title | heading 1 | heading 2 ..." then one fact per line, with columns split by " | ". The first column is the question and the rest is hidden when testing.
//   "# Title | order" makes a numbered list to learn in order. Its lines are "Name", or "- Name | note" for something that marks a place but is not numbered.
//   "> text" is a sentence under the title.  "= first | last" labels the two ends of an ordered list.
// Saved scores use the group id, the page title and the first column. After renaming a page write "# New title ~ Old title", so cards marked as missed are kept.
const FACTS=[], FPAGES=[];
const fact=(id,name,why,lead,src,o={})=>{
 const x={id,name,why,lead,groups:[],pages:[],...o};
 for(const part of src.trim().split(/^# /m).filter(p=>p.trim())){ const L=part.trim().split('\n').map(l=>l.trim()).filter(Boolean); let [t,...heads]=L[0].split(' | '); const add=t.startsWith('+ '); if(add) t=t.slice(2); const p2=t[0]==='*'; if(p2) t=t.slice(1).trim(); const [title,was]=t.split(' ~ '), lines=L.slice(1).filter(l=>l[0]!=='>'&&l.slice(0,2)!=='= '), ends=(L.find(l=>l.startsWith('= '))||'').slice(2).split(' | ');
  const g={t:title,was:was||title,p2,heads,say:L.filter(l=>l[0]==='>').map(l=>l.slice(2))};
  if(heads[0]==='order'){ g.ends=ends; g.order=lines.map(l=>{ const [n,note]=l.replace(/^- /,'').split(' | '); return {n,note,mark:l.startsWith('- ')}; }); g.heads=['What comes next after this?','Answer']; const o=g.order; g.rows=o.slice(1).map((y,i)=>({two:p2,c:[o[i].n,y.n]})); }
  else g.rows=lines.map(l=>{ const two=l.startsWith('* '), c=(two?l.slice(2):l).split(' | '); if(c.length!==heads.length) throw Error(id+': '+l); return {two:two||p2,c}; });
  x.groups.push(g); if(add) x.pages.at(-1).groups.push(g); else { const y={id:id+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),name:title,set:x,groups:[g],flip:o.flip}; x.pages.push(y); FPAGES.push(y); } }
 FACTS.push(x); };
