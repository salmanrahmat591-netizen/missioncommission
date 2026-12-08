/* ISSB section. Loaded after app.js and ii.js. */
(function(){
const D=window.ISSB, K=window.IIK; if(!D||!K) return;
const E=window.ISSB2||{},E3=window.ISSB3||{},E4=window.ISSB4||{};
if(E3.psw_n2)D.psw_n=E3.psw_n2;
const {ic,banner,blocks,fld,cbx,tbl,sheet,fgrid,box13,dirOf,num,eduTable}=K;
let ivs=[];
const stopAll=()=>{ivs.forEach(clearInterval);ivs=[]};
const pad=n=>String(n).padStart(2,'0');
const fmt=s=>pad(Math.floor(s/60))+':'+pad(s%60);
const TABS=[['guide','4-Day guide'],['rules','Routine & rules'],['bio','Bio data form'],['intel','Intelligence tests'],['essay','Essay'],['psy','Psychology tests'],['opi','OPI test'],['gto','GTO'],['iv','Interview'],['topics','Topics']];
function frame(view,sub,...body){
  stopAll();
  const chips=[h('button',{class:'chip',type:'button',id:'back-courses',on:{click:home}},'All courses'),
    ...TABS.map(t=>h('button',{class:'chip',type:'button',id:'is-tab-'+t[0],'aria-pressed':view===t[0],on:{click:()=>go(t[0])}},t[1]))];
  const ai=accessInfo('issb'); if(ai.left!=null)chips.push(h('span',{class:'label accl on',id:'acc-left'},'Access: '+ai.left+' days left'));
  mount(masthead(sub||'ISSB',view==='hub'?home:()=>go('hub')),wmark(),h('div',{class:'filters'},...chips),...body);
}
function sub(items,active,fn,idp){return h('div',{class:'filters sub'},...items.map(x=>h('button',{class:'chip',type:'button',id:(idp||'sb')+'-'+x[0],'aria-pressed':active===x[0],on:{click:()=>fn(x[0])}},x[1])))}
function search(ph,list,sel){
  const q=h('input',{class:'srch',type:'search',placeholder:ph,'aria-label':ph});
  q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();list.querySelectorAll(sel).forEach(e=>{e.style.display=!v||(e.dataset.t||'').includes(v)?'':'none'})});
  return q;
}
function cd(secs,onTick,onEnd){
  let left=secs;onTick(left);
  const iv=setInterval(()=>{left--;onTick(left);if(left<=0){clearInterval(iv);ivs=ivs.filter(x=>x!==iv);onEnd&&onEnd()}},1000);ivs.push(iv);
  return ()=>{clearInterval(iv);ivs=ivs.filter(x=>x!==iv)};
}
const ls=(k,v)=>v===undefined?(LS.get(k)||''):LS.set(k,v);

/* ---------- hub ---------- */
function hub(){
  const T=[['guide','4-Day selection guide','Every day at the ISSB, the three assessors, obstacles, maths shortcuts and the 14 qualities.','shield'],
   ['bio','Bio data form','The full blank form, with no timer. Fill it in on screen or print it.','doc'],
   ['essay','Essay writing','How the essay is marked, a blueprint, 8 model essays and 50 practice topics with a 30 minute timer.','pen'],
   ['psy','Psychology tests','Picture story, pointer story, WAT, SRT and SCT. Guides, solved examples and timed practice.','brain'],
   ['opi','OPI personality test','143 statements and 7 situations. 40 minute timer.','check'],
   ['gto','GTO planning exercise','Planning exercise, lecturette and group discussion.','flag'],
   ['rules','Routine, rules and tests','The ISSB routine day by day, terms, rules and an overview of every test.','doc'],
   ['intel','Intelligence tests','Verbal, non-verbal and the Mechanical Aptitude Test with its pages.','brain'],
   ['iv','Interview preparation','Psychologist and Deputy President interview: questions, types and a preparation guide.','mic'],
   ['topics','Topics from ISSB experiences','English, Urdu and essay topics reported by candidates.','list']];
  const g=h('div',{class:'iigrid'});
  T.forEach((t,n)=>g.appendChild(h('button',{class:'iitile',type:'button',id:'is-go-'+t[0],style:'animation-delay:'+n*0.06+'s',on:{click:()=>go(t[0])}},h('span',{class:'iitn'},String(n+1)),ic(t[3],34),h('b',{},t[1]),h('small',{},t[2]))));
  frame('hub','ISSB',banner('ISSB','Inter Services Selection Board: the 4-day selection. Pick a portion to study or practise.','shield'),g);
}

/* ---------- guide ---------- */
function guide(){
  const w=h('div',{class:'acc gacc'});
  D.guide.forEach((s,n)=>{
    const d=h('details',{class:'adet gd',id:'ig-'+n},h('summary',{},ic(s.ic,22),h('span',{},s.t)));
    let done=false;d.addEventListener('toggle',()=>{if(d.open&&!done){done=true;d.appendChild(blocks(s.b))}});
    if(n===0){d.open=true}
    w.appendChild(d);
  });
  const q=h('div',{class:'lq-g'});
  D.olq.forEach((o,i)=>q.appendChild(h('div',{class:'lqc'},h('span',{class:'an'},String(i+1)),h('h4',{},o[0]),h('p',{},o[1]))));
  frame('guide','4-Day guide',banner('4-Day ISSB selection guide','Day by day, what happens and how to prepare.','shield'),w,h('h3',{class:'iih'},'The 14 qualities for recommendation'),q);
}

/* ---------- bio data form ---------- */
function T3(head,n,first){return tbl(head,Array.from({length:n},(_,i)=>head.map((_,j)=>first&&j===0?first(i):'x')),!!first)}
function bio(){
  const sec=(t,...k)=>h('section',{class:'fsheet'},h('h4',{class:'fh'},t),...k);
  const edu=['Matric','Junior Camb. / Senior Camb.','F.A / F.Sc','B.A / B.Sc / B.S','M.A / M.Sc','Other'];
  const f=[
   sec('Bio Data Sheet',fgrid(fld('Height'),fld('Weight'),fld('Batch / Identity'),fld('Course'),fld('Date'),fld('Station')),fld('Identification mark',{w:'full'})),
   sec('1. Personal and family details',
     fgrid(fld('(a) Name in full (CAPITALS)'),fld('(b) Father\'s name'),fld('(c) Date of birth'),fld('(d) Age (years / months / days)'),fld('Sub-caste'),fld('(e) Father\'s occupation'),fld('Exact designation'),fld('(f) Father\'s income'),fld('Total family income'),fld('(g) Brothers and sisters (including dead)'),fld('Your position in order of birth'),fld('(h) Brothers\' occupations'),fld('(i) Religion'),fld('Sect'),fld('(k) Mother tongue'),
       h('div',{class:'ff'},h('span',{},'(l) Married / Single'),h('div',{class:'cbs'},cbx('Married'),cbx('Single'))),fld('If married, years of married life'),fld('(m) Husband\'s name'),fld('(n) Wife / Husband occupation'),fld('(o) Number of children'),fld('(p) Favorite personality'))),
   sec('2. Previous ISSB appearances',h('p',{class:'fsub'},'List every previous appearance at ISSB or a GHQ Selection Board. Hiding correct information can disqualify you.'),T3(['Batch / Identity No.','Date','Attended name and place','Forces','Result'],3)),
   sec('3. Education',h('p',{class:'fsub'},'Strike out whichever is not applicable.'),tbl(['Certificate / Degree','School / College and University','Grade / Marks / %','Scholarship and prizes'],edu.map(e=>[e,'x','x','x']),true)),
   sec('4. Your own devices',tbl(['Device','Yes / No','Brand','Processor speed','RAM','Storage'],['Laptop','Desktop','Mobile','Other device'].map(e=>[e,'x','x','x','x','x']),true)),
   sec('5. Property / land',T3(['Sr.','Home / Land / Shop','Area','Owned / Rented / Leased'],4,i=>String(i+1))),
   sec('6. Games and sports',T3(['Games and sports (in order of skill)','Class of team (school / college / university)','Your position in team','Years played','Prizes / championship'],4)),
   sec('7. Social activities',T3(['Society / activity (literary, debating, drama, magazine)','Your position (chairman, editor, member)','Prizes / distinction','Year (from - to)'],3)),
   sec('8. General background and interests',fgrid(fld('(a) Have you ever been hacked? If yes, details'),fld('(b) Did you ever live in a hostel? How long, between what ages'),fld('(c) Have you travelled abroad? Country and duration'),fld('(d) What type of friends do you like to have?'),fld('(e) Your interests / hobbies'),fld('(f) Where were you brought up? Village / town, district, place of birth'))),
   sec('9. Military training institutions',fgrid(fld('Have you been in any military training institution?'),fld('Year'),fld('Reason for leaving'))),
   sec('10. Organizations and scouting',fgrid(fld('Member of NCC, Janbaz Force, Flying Club or Scouting?'),fld('How long / distinction'))),
   sec('11. Family status details',fgrid(fld('(a) Father: age if alive, or age at death'),fld('Mother: age if alive, or age at death'),fld('(c) Your age at father\'s death'),fld('Your age at mother\'s death'),fld('(d) Cause of death: father'),fld('Cause of death: mother'),fld('(e) Did your father / mother remarry?'),fld('(f) Your age when remarried'),fld('(g) Were you brought up by your own parents? If not, by whom and between what ages'))),
   sec('12. Health and medical history',fld('(a) Absent from school / college due to illness for more than 2 weeks',{w:'full'}),fld('(b) Surgical operations',{w:'full'}),fld('(c) Knocked out unconscious by a fall or accident? How long?',{w:'full'}),
     h('p',{class:'fsub'},'(d) Did you ever suffer from any of these? Tick the ones that apply.'),h('div',{class:'cbs'},...['Breathlessness','Sensitive skin','Muscular pains','Tiredness','Frequent headaches','Muscular trembling','Nausea and vomiting','Sleeplessness','Palpitations','Travel sickness'].map(cbx)),fgrid(fld('Medical result'),fld('Remarks'))),
   sec('13. Military courses (other than pre-commission)',T3(['Course name','School / institution and place','Duration (weeks)','Year','Remarks'],3)),
   sec('14. Civil employment',fld('(a) Unemployed for (months / years)',{w:'full'}),h('p',{class:'fsub'},'(b) Civil jobs held'),T3(['Arm or department','Your appointment / exact job','Salary per month','Duration','Reason for leaving'],3)),
   sec('15. Service in armed forces',fgrid(fld('Service No'),fld('Rank'),fld('Type of commission'),fld('Date of commission'),fld('Date of enlistment'),fld('Total service'),fld('Position of passing out from academy'),fld('Award / distinction'),fld('Appointments held'),fld('Active service / campaigns'),fld('Decorations and medals'))),
   sec('Family structure (brothers and sisters)',h('p',{class:'fsub'},'List all brothers and sisters including yourself, from oldest to youngest (including dead). B = brother, S = sister, X = yourself, S/B = step-brother, S/S = step-sister.'),T3(['B or S','Age','Occupation','Marital status'],6)),
   sec('16. Alternate career plan',fld('What career do you intend to adopt if not selected?',{w:'full'}),fld('Why?',{w:'full',area:true})),
   sec('17. Social media and app usage',tbl(['App / platform','Yes / No','Games played','Time spent daily'],['Facebook','WhatsApp','Instagram','TikTok','Any other app'].map(e=>[e,'x','x','x']),true)),
   sec('18. Incidents of life',fld('Briefly describe notable incidents or experiences of your life',{w:'full',area:true,rows:5}),h('p',{class:'fcert'},'Information given above is correct to the best of my knowledge and belief.'),fgrid(fld('Signature'),fld('Permanent address'),fld('Contact / cell no'))),
   sec('Personal Information Questionnaire (Form "A")',fgrid(fld('1. Name'),fld('2. Age (years / months)'),fld('3. Religion'),fld('4. Sect'),h('div',{class:'ff'},h('span',{},'5. Status'),h('div',{class:'cbs'},cbx('Married'),cbx('Single'))),fld('Batch No'),fld('Chest No'),fld('7. Province'),fld('12. Present employment')),fld('6. Present address',{w:'full'}),
     h('h4',{},'8. Academic qualifications'),tbl(['Level','Grade','Marks','Passing year'],['Matric','Intermediate','Degree','Postgraduate'].map(e=>[e,'x','x','x']),true),
     fld('9. Sports',{w:'full'}),fld('10. Hobbies',{w:'full'}),fld('11. Other activities',{w:'full'}),
     h('h4',{},'13. Previous appearance before ISSB'),T3(['Batch','Course','Chest No.','Dates','Result'],2),
     h('h4',{},'14. Foreign travel history'),T3(['Countries visited','Reason','Duration of stay'],2),
     h('h4',{},'Family and relations'),fgrid(fld('15. Father\'s name'),fld('16. Father\'s occupation'),fld('17. Brothers (excluding yourself)'),fld('18. Sisters')),fld('19. Occupation of siblings',{w:'full'}),
     h('h4',{},'20. Relations in defence forces'),tbl(['Relation','Rank','Name','Services address'],['Father','Grandfather','Brothers','Sisters','Real uncles','Brothers-in-law','Cousins'].map(e=>[e,'x','x','x']),true)),
   sec('Additional personal insights',...['1. Unforgettable moment of life','2. The sweetest dream of life','3. The saddest moment of life','4. The happiest moment of life','5. Book and the reason (favourite book, key takeaway)'].map(x=>fld(x,{w:'full',area:true,rows:3})),
     h('h4',{},'6. Personality: alive and deceased'),fld('A. Alive personality (name)',{w:'full'}),fld('Reason for admiring this alive personality',{w:'full',area:true}),fld('B. Deceased personality (name)',{w:'full'}),fld('Reason for admiring this deceased personality',{w:'full',area:true}))];
  f.forEach(s=>s.querySelectorAll('td').forEach(td=>{if(!td.firstChild)td.appendChild(h('input',{type:'text'}))}));
  frame('bio','Bio data form',banner('Bio data form','Blank form, no timer. Nothing is saved or sent. Remember: whatever you write must match what you say in every interview.','doc'),
    h('div',{class:'filters sub'},h('button',{class:'chip prn',type:'button',id:'bio-print',on:{click:()=>window.print()}},'Print / Save as PDF')),h('div',{class:'forms'},...f));
}

/* ---------- essay ---------- */
function essayHome(v){
  v=v||'how';
  const nav=sub([['how','How to write'],['marks','Marking'],['blue','Blueprint'],['model','Model essays'],['topics','Practice topics']].concat(E4.essay_more?[['more','More guides']]:[]),v,essayHome,'es');
  let body;const E=D.essay;
  if(v==='how')body=h('div',{},blocks(E.proc),h('h3',{class:'iih'},'The 3 part structure'),h('div',{class:'rules'},...E.blue.map(b=>h('section',{class:'rcard'},h('header',{},h('h3',{},b[0])),h('p',{},b[1])))));
  else if(v==='marks')body=h('div',{},h('p',{class:'fsub'},'The essay is a personality and thinking screen, marked out of 20.'),h('div',{class:'lq-g'},...E.marks.map(m=>h('div',{class:'lqc'},h('span',{class:'an'},m[1]),h('h4',{},m[0]),h('p',{},m[2])))));
  else if(v==='blue')body=h('div',{class:'rules'},...E.bps.map(b=>h('section',{class:'rcard'},h('header',{},h('h3',{},b.t)),...b.p.map(p=>h('div',{class:'mmr'},h('b',{},p[0]),h('span',{},p[1]))))));
  else if(v==='more')body=acc([E4.essay_more],'em-');
  else if(v==='model'){body=h('div',{class:'acc'});E.essays.forEach((e,i)=>body.appendChild(h('details',{class:'adet'},h('summary',{},(i+1)+'. '+e.t),h('div',{class:'abody'},h('p',{class:'fsub',style:'text-align:left'},e.th),...e.x.map(p=>h('p',{},p))))))}
  else{
    const all=[...E.topics.map(t=>[t,'Handbook']),...D.topics.ess.map(t=>[t,'Experiences']),...D.topics.en.map(t=>[t,'Experiences'])];
    const g=h('div',{class:'elist'});all.forEach((t,i)=>g.appendChild(h('button',{class:'ecard','data-t':t[0].toLowerCase(),type:'button',on:{click:()=>write(t[0])}},h('span',{class:'en'},String(i+1)),h('b',{},t[0]),h('small',{},t[1]+' · 30 min'))));
    body=h('div',{},search('Search topics',g,'.ecard'),g);
  }
  frame('essay','Essay',banner('Essay','Written on Day 1, in English, 30 minutes.','pen'),nav,body);
}
function timerBar(secs,onEnd){
  const disp=h('span',{class:'tm'},fmt(secs)),st=h('button',{class:'btn',type:'button'},'Start'),rs=h('button',{class:'btn ghost',type:'button'},'Reset');
  const box=h('div',{class:'etimer'},h('span',{class:'tmi'},ic('clock',20)),disp,st,rs);
  let left=secs,stop=null;
  st.addEventListener('click',()=>{
    if(stop){stop();stop=null;st.textContent='Resume';return}
    if(left<=0){left=secs;box.classList.remove('done','low')}
    st.textContent='Pause';
    stop=cd(left,s=>{left=s;disp.textContent=fmt(Math.max(0,s));box.classList.toggle('low',s<=60&&s>0);if(s<=0){box.classList.add('done');stop=null;st.textContent='Start';onEnd&&onEnd()}});
  });
  rs.addEventListener('click',()=>{if(stop){stop();stop=null}left=secs;disp.textContent=fmt(secs);box.classList.remove('done','low');st.textContent='Start'});
  return box;
}
function write(title){
  const key='mc-issb-es-'+title.slice(0,40);
  const ta=h('textarea',{class:'lined',rows:'18','aria-label':'Essay',placeholder:'Write here...'});ta.value=ls(key);ta.addEventListener('input',()=>ls(key,ta.value));
  frame('essay','Essay',h('div',{class:'filters sub'},h('button',{class:'chip',type:'button',id:'es-back',on:{click:()=>essayHome('topics')}},'← All topics')),
    h('section',{class:'epage'},h('header',{},h('span',{class:'epn'},'ISSB essay'),h('span',{class:'elg'},'English · 30 min')),h('h2',{class:'etitle'},title),timerBar(1800),ta),
    h('p',{class:'locknote'},'Plan in 2 minutes first: introduction, merits, demerits, your view, way forward. Your writing stays on this device only.'));
}

/* ---------- psychology ---------- */
function psy(v,arg){
  v=v||'psw';
  const nav=sub([['psw','Picture story'],['ptr','Pointer story'],['wat','WAT'],['srt','SRT'],['sct','SCT'],['sd','Self description']],v,x=>psy(x),'ps');
  let body;
  if(v==='psw')body=pswView();else if(v==='ptr')body=ptrView();else if(v==='wat')body=watView();else if(v==='sct')body=sctView();else if(v==='sd')body=sdView();else body=srtView();
  if(v==='psw'&&E3.psw_solved2){body.appendChild(h('h3',{class:'iih'},'More solved picture stories'));body.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Ideas only. Write your own story about what you see.'));E3.psw_solved2.forEach((t,i)=>body.appendChild(h('div',{class:'scn'},h('b',{},'Story '+(i+1)),h('p',{},t))))}
  if(v==='srt'&&E3.srt_solved2){body.appendChild(h('h3',{class:'iih'},'More solved SRT ('+E3.srt_solved2.length+')'));E3.srt_solved2.forEach((r,i)=>body.appendChild(h('div',{class:'scn'},h('b',{},r[0]),h('p',{},r[1]))));body.appendChild(h('h3',{class:'iih'},'More SRT for practice ('+E3.srt_practice2.length+')'));body.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Reported by candidates. Write your reaction in 2 minutes each.'));body.appendChild(h('ol',{class:'gq'},...E3.srt_practice2.map(x=>h('li',{},x))))}
  frame('psy','Psychology tests',banner('Psychology tests','Day 2 written tests: picture story, pointer story, word association, situation reaction and sentence completion.','brain'),nav,body);
}
function phased(o){
  /* o: {title, stim:(node), view, writeS, key, onBack, label} */
  const wrap=h('section',{class:'epage'});
  const ta=h('textarea',{class:'lined',rows:'14','aria-label':'Your story',placeholder:'Write here...'});ta.value=ls(o.key);ta.addEventListener('input',()=>ls(o.key,ta.value));
  const clk=h('div',{class:'etimer big'},h('span',{class:'tmi'},ic('clock',22)),h('span',{class:'tm'},fmt(o.view)),h('span',{class:'ph'},'Look carefully'));
  const tm=clk.querySelector('.tm'),ph=clk.querySelector('.ph');
  const stim=o.stim();
  wrap.append(h('header',{},h('span',{class:'epn'},o.label),h('span',{class:'elg'},o.view+' sec look · '+fmt(o.writeS)+' write')),clk,stim);
  const done=()=>{clk.classList.add('done');ph.textContent='Time is up';tm.textContent='00:00';wrap.appendChild(h('p',{class:'locknote'},'Stop writing. Read your story once and check: a hero, a problem, action, a positive end.'))};
  const writeP=()=>{ph.textContent='Write now';clk.classList.remove('low');if(o.hideStim)stim.style.display='none';wrap.insertBefore(ta,null);ta.focus();cd(o.writeS,s=>{tm.textContent=fmt(Math.max(0,s));clk.classList.toggle('low',s<=30&&s>0)},done)};
  const skip=h('button',{class:'btn ghost',type:'button',id:'skip-view',on:{click:()=>{stopAll();writeP()}}},'Skip looking time');
  const nav=h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'dr-back',on:{click:o.onBack}},'← Back'),skip,o.next?h('button',{class:'btn',type:'button',id:'dr-next',on:{click:o.next}},'Next →'):null);
  frame('psy','Psychology tests',wrap,nav);
  cd(o.view,s=>{tm.textContent=fmt(Math.max(0,s));clk.classList.toggle('low',s<=5&&s>0)},writeP);
}
function pswView(){
  const sh=h('div',{});
  sh.appendChild(blocks(D.psw_blocks));
  sh.appendChild(h('h3',{class:'iih'},'Solved examples'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Only to see how a story is built. Never copy it: a story shows the personality of its writer, not yours.'));
  const ex=h('div',{class:'acc'});
  D.psw_solved.forEach((st,i)=>ex.appendChild(h('details',{class:'adet'},h('summary',{},'Picture '+(i+1)+' ('+st.length+' stories)'),h('div',{class:'abody'},h('img',{class:'pimg',src:'images/issb/ex'+(i+1)+'.jpg',alt:'Picture '+(i+1),loading:'lazy'}),...st.map((s,j)=>h('div',{class:'scn'},h('b',{},'Cadet '+(j+1)),h('p',{},s)))))));
  sh.appendChild(ex);
  sh.appendChild(h('h3',{class:'iih'},'Practice: '+D.psw_n+' pictures'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Pick a picture. You get 30 seconds to look, then 3 minutes 30 seconds to write.'));
  sh.appendChild(h('button',{class:'btn',type:'button',id:'psw-rand',on:{click:()=>pswDrill(Math.floor(Math.random()*D.psw_n))}},'Random picture'));
  const g=h('div',{class:'thumbs'});
  for(let i=0;i<D.psw_n;i++)g.appendChild(h('button',{class:'thumb',type:'button',on:{click:()=>pswDrill(i)},'aria-label':'Picture '+(i+1)},h('img',{src:'images/issb/ps'+pad(i+1)+'.jpg',alt:'',loading:'lazy'}),h('span',{},String(i+1))));
  sh.appendChild(g);return sh;
}
function pswDrill(i){
  phased({label:'Picture '+(i+1)+' of '+D.psw_n,view:30,writeS:210,key:'mc-issb-psw-'+i,hideStim:true,
    stim:()=>h('img',{class:'pimg',src:'images/issb/ps'+pad(i+1)+'.jpg',alt:'Picture '+(i+1)}),
    onBack:()=>psy('psw'),next:()=>pswDrill((i+1)%D.psw_n)});
}
function ptrView(){
  const sh=h('div',{});
  sh.appendChild(h('h3',{class:'iih',style:'margin-top:4px'},'Pointer stories at ISSB'));
  sh.appendChild(h('p',{},D.ptr_what));
  sh.appendChild(h('p',{},'Time: 30 seconds to read and 3 minutes 30 seconds to write.'));
  sh.appendChild(h('h4',{},'Tips'));sh.appendChild(h('ol',{class:'gq'},...D.ptr_tips.map(t=>h('li',{},t))));
  sh.appendChild(h('h3',{class:'iih'},'Solved examples'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'For knowledge only. Never copy. Write your own story.'));
  D.ptr_solved.forEach((s,i)=>sh.appendChild(h('div',{class:'scn'},h('b',{},'Pointer '+(i+1)+': '+s.p),h('p',{},s.s))));
  if(E.ptr_guide){sh.appendChild(h('h3',{class:'iih'},'Complete pointer story guide'));sh.appendChild(blocks(E.ptr_guide));}
  if(E.ptr_solved2){sh.appendChild(h('h3',{class:'iih'},'More solved pointer stories ('+E.ptr_solved2.length+')'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'For ideas only. Write your own story.'));
    const L=h('div',{});const q=search('Search stories',L,'.scn');sh.appendChild(q);
    E.ptr_solved2.forEach((t,i)=>L.appendChild(h('div',{class:'scn','data-t':t.toLowerCase()},h('b',{},'Solved '+(i+1)),h('p',{},t))));sh.appendChild(L);}
  const PR=D.ptr_practice.concat(E.ptr_practice2||[]);
  sh.appendChild(h('h3',{class:'iih'},'Practice: '+PR.length+' pointers'));
  const g=h('div',{class:'elist'});
  PR.forEach((t,i)=>g.appendChild(h('button',{class:'ecard',type:'button',on:{click:()=>ptrDrill(i)}},h('span',{class:'en'},String(i+1)),h('b',{},t),h('small',{},'Tap to practise'))));
  sh.appendChild(g);return sh;
}
function ptrDrill(i){
  const P=D.ptr_practice.concat(E.ptr_practice2||[]);
  phased({label:'Pointer '+(i+1)+' of '+P.length,view:30,writeS:210,key:'mc-issb-ptr-'+i,
    stim:()=>h('div',{class:'pointer'},P[i]+' ...'),onBack:()=>psy('ptr'),next:()=>ptrDrill((i+1)%P.length)});
}
function watView(){
  const sh=h('div',{});
  sh.appendChild(blocks(D.wat_blocks));
  sh.appendChild(h('h3',{class:'iih'},'Timed practice'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Each word stays 10 seconds, then the next one comes by itself. Write a short sentence for each. At the end you see all your sentences. Pick a set:'));
  const row=h('div',{class:'filters sub'});
  D.wat_sets.slice(0,5).forEach((s,i)=>row.appendChild(h('button',{class:'chip',type:'button',id:'wat-set-'+i,on:{click:()=>watDrill(i)}},'Set '+(i+1)+' ('+s.length+' words)')));
  (E.wat_500||[]).forEach((st,i)=>{D.wat_sets[5+i]=st;row.appendChild(h('button',{class:'chip',type:'button',id:'wat-set-'+(5+i),on:{click:()=>watDrill(5+i)}},'Bank '+(i+1)+' ('+st.length+' words)'))});
  sh.appendChild(row);
  if(E.wat_guide){sh.appendChild(h('h3',{class:'iih'},'WAT master guide'));sh.appendChild(blocks(E.wat_guide));}
  if(E.wat_master){sh.appendChild(h('h3',{class:'iih'},'150 more solved words'));sh.appendChild(h('div',{class:'tw'},h('table',{class:'ftb t2'},h('tbody',{},...E.wat_master.map(r=>h('tr',{},h('th',{},r[0]+'. '+r[1]),h('td',{},r[2])))))))}
  sh.appendChild(h('h3',{class:'iih'},'Solved sentences (100)'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'For ideas only. Do not copy them.'));
  const tb=h('div',{class:'tw'},h('table',{class:'ftb t2'},h('tbody',{},...D.wat_solved.map(r=>h('tr',{},h('th',{},r[0]+'. '+r[1]),h('td',{},r[2]))))));
  sh.appendChild(tb);return sh;
}
function watDrill(si,secs){
  secs=secs||10;const W=D.wat_sets[si],ans=[];let i=0;
  const box=h('section',{class:'epage'});
  const draw=()=>{
    stopAll();
    if(i>=W.length){
      box.innerHTML='';box.appendChild(h('h2',{class:'etitle'},'Set '+(si+1)+' finished'));
      box.appendChild(h('div',{class:'tw'},h('table',{class:'ftb t2'},h('tbody',{},...W.map((w,k)=>h('tr',{},h('th',{},(k+1)+'. '+w),h('td',{},ans[k]||'(skipped)')))))));
      box.appendChild(h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'wat-back',on:{click:()=>psy('wat')}},'← Back'),h('button',{class:'btn',type:'button',id:'wat-again',on:{click:()=>watDrill(si,secs)}},'Do it again')));return;
    }
    box.innerHTML='';
    const inp=h('input',{type:'text',class:'watin',id:'wat-in',placeholder:'Write your sentence',autocomplete:'off','aria-label':'Sentence'});
    const tm=h('span',{class:'tm'},fmt(secs));
    const next=()=>{ans[i]=inp.value.trim();i++;draw()};
    box.append(h('header',{},h('span',{class:'epn'},'Word '+(i+1)+' of '+W.length),h('span',{class:'elg'},'Set '+(si+1))),
      h('div',{class:'etimer big'},h('span',{class:'tmi'},ic('clock',22)),tm),
      h('h2',{class:'watw'},W[i]),inp,
      h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'wat-quit',on:{click:()=>psy('wat')}},'Quit'),h('button',{class:'btn',type:'button',id:'wat-next',on:{click:next}},'Next word →')));
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')next()});inp.focus();
    cd(secs,s=>{tm.textContent=fmt(Math.max(0,s));},next);
  };
  frame('psy','Psychology tests',box);draw();
}
function srtView(){
  const sh=h('div',{});
  sh.appendChild(blocks(D.srt_intro));
  const sol=h('div',{class:'acc'});
  D.srt_solved.forEach(r=>{
    const d=h('details',{class:'adet ex','data-t':(r[1]+' '+r[2]+' '+r[3]).toLowerCase()},h('summary',{},h('span',{class:'exn'},String(r[0])),h('span',{class:'exs'},r[1])));
    let done=false;d.addEventListener('toggle',()=>{if(d.open&&!done){done=true;d.appendChild(h('div',{class:'abody'},h('div',{class:'scn'},h('b',{},'Situation'),h('p',{},r[1])),h('div',{class:'scn good'},h('b',{},'High quality response'),h('p',{},r[2])),h('p',{},h('span',{class:'tpc'},r[3]))))}});
    sol.appendChild(d);
  });
  sh.appendChild(h('h3',{class:'iih'},'Solved situations ('+D.srt_solved.length+')'));
  sh.appendChild(search('Search solved situations',sol,'details'));sh.appendChild(sol);
  sh.appendChild(h('h3',{class:'iih'},'Practice: '+D.srt_unsolved.length+' situations'));
  sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Write your own action for each. It is saved on this device. Or take a timed round: 5 random situations in 20 minutes.'));
  sh.appendChild(h('button',{class:'btn',type:'button',id:'srt-timed',on:{click:srtTimed}},'Timed round (5 in 20 min)'));
  const un=h('div',{class:'acc',style:'margin-top:12px'});
  D.srt_unsolved.forEach((t,i)=>{
    const key='mc-issb-srt-'+i;
    const d=h('details',{class:'adet ex','data-t':t.toLowerCase()},h('summary',{},h('span',{class:'exn'},String(i+1)),h('span',{class:'exs'},t)));
    let done=false;d.addEventListener('toggle',()=>{if(d.open&&!done){done=true;const ta=h('textarea',{rows:'4',class:'srtta','aria-label':'Your action',placeholder:'Your action...'});ta.value=ls(key);ta.addEventListener('input',()=>ls(key,ta.value));d.appendChild(h('div',{class:'abody'},h('p',{},t),ta))}});
    un.appendChild(d);
  });
  sh.appendChild(search('Search practice situations',un,'details'));sh.appendChild(un);
  return sh;
}
function srtTimed(){
  const idx=[];while(idx.length<5){const r=Math.floor(Math.random()*D.srt_unsolved.length);if(!idx.includes(r))idx.push(r)}
  const clk=h('div',{class:'etimer big'},h('span',{class:'tmi'},ic('clock',22)),h('span',{class:'tm'},fmt(1200)),h('span',{class:'ph'},'20 minutes for 5 situations'));
  const tm=clk.querySelector('.tm');
  const list=h('div',{});
  idx.forEach((r,k)=>{const ta=h('textarea',{rows:'4',class:'srtta','aria-label':'Action '+(k+1),placeholder:'Your action...'});list.appendChild(h('div',{class:'scn'},h('b',{},(k+1)+'.'),h('p',{},D.srt_unsolved[r]),ta))});
  frame('psy','Psychology tests',h('section',{class:'epage'},clk,list,h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'srt-quit',on:{click:()=>psy('srt')}},'← Back'))));
  cd(1200,s=>{tm.textContent=fmt(Math.max(0,s));clk.classList.toggle('low',s<=120&&s>0)},()=>{clk.classList.add('done');clk.querySelector('.ph').textContent='Time is up'});
}

/* ---------- OPI ---------- */
const LIK=['Strongly disagree','Disagree','Slightly disagree','Neutral','Slightly agree','Agree','Strongly agree'];
function opi(){
  const intro=h('div',{},h('p',{},'The OPI is a personality test with 150 questions in 40 minutes. This practice has '+D.opi_stmts.length+' statements (choose how much you agree) and '+D.opi_sit.length+' situations (choose one action). There is no negative marking and no score. It is for practice.'),
    h('div',{class:'notebox'},h('b',{},'Strategy'),h('p',{},'Do not use the extreme options (Strongly agree or Strongly disagree) too often, except for clear moral points. Be consistent: the same idea is asked again in different words.')),
    h('button',{class:'btn',type:'button',id:'opi-start',on:{click:opiTest}},'Start the 40 minute test'),
    ...(E.opi_info?[h('h3',{class:'iih'},'About the OPI'),blocks(E.opi_info)]:[]),
    ...(E.opi_bank?[h('h3',{class:'iih'},'Statement bank ('+E.opi_bank.length+')'),h('p',{class:'fsub',style:'text-align:left'},'Read them and decide your honest answer. Some are the same idea in different words.'),h('ol',{class:'gq'},...E.opi_bank.map(x=>h('li',{},x)))]:[]));
  frame('opi','OPI test',banner('OPI personality test','Statements on a 7-point scale and situational questions.','check'),intro);
}
function opiTest(){
  const total=D.opi_stmts.length+D.opi_sit.length,ans={};
  const tm=h('span',{class:'tm'},'40:00'),cnt=h('span',{class:'ph'},'0 of '+total+' answered');
  const bar=h('div',{class:'etimer big sticky'},h('span',{class:'tmi'},ic('clock',22)),tm,cnt);
  const body=h('div',{class:'opi'});
  const upd=()=>{cnt.textContent=Object.keys(ans).length+' of '+total+' answered'};
  D.opi_stmts.forEach((s,k)=>{
    const g=h('fieldset',{class:'oq'},h('legend',{},s[0]+'. '+s[1]),h('div',{class:'lik'},...LIK.map((l,j)=>h('label',{class:'lk'},h('input',{type:'radio',name:'o'+k,value:j,on:{change:()=>{ans['s'+k]=j;upd()}}}),h('span',{},l)))));
    body.appendChild(g);
  });
  body.appendChild(h('h3',{class:'iih'},'Situational questions'));
  D.opi_sit.forEach((s,k)=>body.appendChild(h('fieldset',{class:'oq'},h('legend',{},(D.opi_stmts.length+k+1)+'. '+s[0]),h('div',{class:'lik v'},...s[1].map((o,j)=>h('label',{class:'lk'},h('input',{type:'radio',name:'q'+k,on:{change:()=>{ans['q'+k]=j;upd()}}}),h('span',{},String.fromCharCode(65+j)+'. '+o)))))));
  const fin=()=>{stopAll();frame('opi','OPI test',banner('OPI practice finished','You answered '+Object.keys(ans).length+' of '+total+' questions.','check'),
    h('div',{class:'notebox'},h('b',{},'What to check'),h('p',{},'There is no right score on a practice run. Look at your answers: Are they honest? Are they consistent across similar statements? Did you pick the extremes too often? Did you choose a calm, practical action in each situation?')),
    h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'opi-again',on:{click:opiTest}},'Try again'),h('button',{class:'btn',type:'button',id:'opi-home',on:{click:()=>go('hub')}},'Done')))};
  body.appendChild(h('div',{class:'enav'},h('button',{class:'btn',type:'button',id:'opi-submit',on:{click:fin}},'Submit')));
  frame('opi','OPI test',bar,body);
  cd(2400,s=>{tm.textContent=fmt(Math.max(0,s));bar.classList.toggle('low',s<=300&&s>0)},fin);
}

/* ---------- GTO ---------- */
function gto(v){
  v=v||'gpe';
  const nav=sub([['gpe','Planning exercise'],['gpe2','Planning exercise 2'],['gpm','Model planning'],['lect','Lecturette'],['gd','Group discussion']],v,x=>gto(x),'gt');
  if(v==='gpe2'&&E4.gpe2)return frame('gto','GTO',banner('GTO planning exercise 2','Another practice scenario. Make your plan with clock times.','flag'),nav,acc([E4.gpe2],'g2-'),h('h3',{class:'iih'},'Your plan (4 minute timer)'),h('section',{class:'epage'},timerBar(240),(()=>{const ta=h('textarea',{class:'lined',rows:'12','aria-label':'Your plan',placeholder:'Write your plan with clock times...'});ta.value=ls('mc-issb-gpe2');ta.addEventListener('input',()=>ls('mc-issb-gpe2',ta.value));return ta})()));
  if(v==='gpm'){const g=h('div',{class:'thumbs'});for(let i=1;i<=16;i++){const u='images/issb/gpm'+pad(i)+'.jpg';g.appendChild(h('a',{class:'thumb',href:u,target:'_blank',rel:'noopener'},h('img',{src:u,alt:'Model planning page '+i,loading:'lazy'}),h('small',{},'Page '+i)))}
    return frame('gto','GTO',banner('Model planning','A worked island rescue planning exercise: boats, trucks, trains and timings. Tap a page to enlarge.','flag'),nav,g)}
  if(v==='lect')return frame('gto','GTO',banner('GTO tasks','Lecturette: 2 minutes to prepare, 3 minutes to speak.','flag'),nav,lectView());
  if(v==='gd')return frame('gto','GTO',banner('GTO tasks','Group discussion: conduct, rules and 50 practice topics.','flag'),nav,gdView());
  const G=D.gpe;
  const sc=h('div',{class:'rules'},
    h('section',{class:'rcard'},h('header',{},ic('flag',24),h('h3',{},'1. Operational briefing')),h('p',{},G.brief),...G.problems.map(p=>h('div',{class:'scn'},h('b',{},p[0]),h('p',{},p[1]))),h('p',{},h('b',{},'Primary mission: '),G.mission)),
    h('section',{class:'rcard'},h('header',{},ic('target',24),h('h3',{},'2. Routes and assets')),h('div',{class:'tw'},h('table',{class:'ftb'},h('thead',{},h('tr',{},['Route','Distance','Surface'].map(x=>h('th',{},x)))),h('tbody',{},...G.routes.map(r=>h('tr',{},r.map(c=>h('td',{},c))))))),h('p',{class:'fsub',style:'text-align:left'},G.note),h('h4',{},'Available assets'),h('ul',{},...G.assets.map(a=>h('li',{},a)))),
    h('section',{class:'rcard'},h('header',{},ic('clock',24),h('h3',{},'3. Deadlines and speeds')),h('div',{class:'tw'},h('table',{class:'ftb'},h('tbody',{},...G.deadlines.map(r=>h('tr',{},h('th',{},r[0]+' hrs'),h('td',{},r[1])))))),h('h4',{},'Movement speeds'),h('div',{class:'tw'},h('table',{class:'ftb'},h('tbody',{},...G.speeds.map(r=>h('tr',{},h('th',{},r[0]),h('td',{},r[1])))))),h('div',{class:'notebox'},h('b',{},'Why it is difficult'),h('p',{},G.trap))));
  const key='mc-issb-gpe';const ta=h('textarea',{class:'lined',rows:'12','aria-label':'Your plan',placeholder:'Write your plan with clock times...'});ta.value=ls(key);ta.addEventListener('input',()=>ls(key,ta.value));
  const calc=blocks([['note',['Planning arithmetic','60 km/h = 1 km per minute. 120 km/h = 2 km per minute. 240 km/h = 4 km per minute. Present your plan with clock times: "Sir, the first vehicle leaves at 0800 and reaches the 20 km point at 0805."']]]);
  frame('gto','GTO',banner('GTO planning exercise','Group Planning Exercise: a tight, two-problem scenario with a vehicle shuttle.','flag'),nav,sc,calc,h('h3',{class:'iih'},'Your plan (4 minute timer)'),h('section',{class:'epage'},timerBar(240),ta),
    h('p',{class:'locknote'},'In the real test the group plans together for 3 to 4 minutes and presents one plan. The other GTO tasks (Group Discussion, PGT, HGT, Command Task, FGT, Lecturette and the obstacles) are explained in the 4-Day guide.'));
}

/* ---------- topics ---------- */
function topics(){
  const mk=(t,l,rtl)=>h('section',{class:'sumbox'},h('h3',{},t+' ('+l.length+')'),h('ol',{},...l.map(x=>h('li',{dir:rtl?'auto':'ltr'},x))));
  frame('topics','Topics',banner('Topics from ISSB experiences','Topics candidates reported getting. Practise speaking and writing on each.','list'),
    h('div',{class:'sumcols'},mk('English topics',D.topics.en),mk('Urdu topics',D.topics.ur,true),mk('Essays (specifically)',D.topics.ess)));
}

function acc(secs,idp,open0){
  const w=h('div',{class:'acc gacc'});
  secs.forEach((s,n)=>{
    const d=h('details',{class:'adet gd',id:idp+n},h('summary',{},h('span',{},s.t)));
    let done=false;const fill=()=>{if(d.open&&!done){done=true;d.appendChild(blocks(s.b))}};d.addEventListener('toggle',fill);
    if(n===0&&open0!==false){d.open=true;fill()}
    w.appendChild(d);
  });return w;
}
function sdView(){
  const sh=h('div',{});
  const sec=(E.book_tests||[]).filter(x=>/Self-Description/.test(x.t));
  if(sec.length)sh.appendChild(blocks(sec[0].b));
  if(E3.merits){sh.appendChild(h('h3',{class:'iih'},'Merits you can use'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Write only what is really true for you. You will be asked about these in the interview.'));
    sh.appendChild(h('div',{class:'sumcols'},h('section',{class:'sumbox'},h('h3',{},'Merits'),h('ul',{},...E3.merits.map(x=>h('li',{},x)))),h('section',{class:'sumbox'},h('h3',{},'Demerits'),h('ul',{},...E3.demerits.map(x=>h('li',{},x))))))}
  return sh;
}
function sctDrill(items,title){
  const sh=h('section',{class:'epage'});const tm=h('span',{class:'tm'},'06:00');
  const bar=h('div',{class:'etimer big sticky'},h('span',{class:'tmi'},ic('clock',22)),tm);
  const tas=items.slice(0,26).map((x,i)=>h('div',{class:'oq'},h('label',{},(i+1)+'. '+x+' '),h('input',{type:'text',class:'watin','aria-label':'Complete: '+x,autocomplete:'off'})));
  frame('psy','Psychology tests',bar,h('h2',{class:'etitle'},title),...tas,h('div',{class:'enav'},h('button',{class:'btn ghost',type:'button',id:'sctd-back',on:{click:()=>psy('sct')}},'Quit'),h('button',{class:'btn',type:'button',id:'sctd-done',on:{click:()=>psy('sct')}},'Finish')));
  cd(360,s=>{tm.textContent=fmt(Math.max(0,s));bar.classList.toggle('low',s<=60&&s>0)},()=>{});
}
function sctView(){
  const sh=h('div',{});
  if(E4.sct_guide)sh.appendChild(acc([E4.sct_guide],'sg-'));
  if(E4.sct_tests){sh.appendChild(h('h3',{class:'iih'},'Timed SCT practice (6 minutes, 26 sentences)'));const row=h('div',{class:'filters sub'});
    E4.sct_tests.forEach((t,i)=>{[0,1].forEach(k=>{const part=t.slice(k*25,k*25+26);if(part.length>10)row.appendChild(h('button',{class:'chip',type:'button',id:'sct-t'+i+'-'+k,on:{click:()=>sctDrill(part,'Test '+(i+1)+(k?' part B':' part A'))}},'Test '+(i+1)+(k?'B':'A')))})});sh.appendChild(row)}
  if(E4.sct_sets){sh.appendChild(h('h3',{class:'iih'},'More solved sentences and practice sets'));sh.appendChild(h('div',{class:'acc gacc'},...E4.sct_sets.map((x,i)=>h('details',{class:'adet gd'},h('summary',{},h('span',{},(x.p?'Practice set ':'Solved set ')+(i+1))),h('div',{class:'abody'},h('ol',{class:'gq'},...x.i.map(q=>h('li',{},q))))))))}
  sh.appendChild(blocks((E.sct_b||[]).filter(b=>b[0]!=='h'||true)));
  if(E.sct_en){sh.appendChild(h('h3',{class:'iih'},'100 solved sentences'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Ideas only. Complete the stem in your own words.'));
    sh.appendChild(h('div',{class:'tw'},h('table',{class:'ftb t2'},h('tbody',{},...E.sct_en.map(r=>h('tr',{},h('th',{},r[0]+'. '+r[1]+' ...'),h('td',{},r[2])))))))}
  if(E.urdu_n){sh.appendChild(h('h3',{class:'iih'},'Urdu sentence completion'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Pages from the Urdu sentence completion set. Tap a page to enlarge.'));
    const g=h('div',{class:'thumbs'});for(let i=1;i<=E.urdu_n;i++){const u='images/issb/urdu'+pad(i)+'.jpg';g.appendChild(h('a',{class:'thumb',href:u,target:'_blank',rel:'noopener'},h('img',{src:u,alt:'Urdu SCT page '+i,loading:'lazy'}),h('small',{},'Page '+i)))}sh.appendChild(g)}
  if(E3.sctx_n){sh.appendChild(h('h3',{class:'iih'},'SCT practice sheets (English)'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Pages with many incomplete sentences. 26 sentences in 6 minutes. Tap a page to enlarge.'));
    const g=h('div',{class:'thumbs'});for(let i=1;i<=E3.sctx_n;i++){const u='images/issb/sctx'+pad(i)+'.jpg';g.appendChild(h('a',{class:'thumb',href:u,target:'_blank',rel:'noopener'},h('img',{src:u,alt:'SCT sheet '+i,loading:'lazy'}),h('small',{},'Sheet '+i)))}sh.appendChild(g);
    const g2=h('div',{class:'thumbs'});for(let i=1;i<=E3.sctx2_n;i++){const u='images/issb/sctz'+pad(i)+'.jpg';g2.appendChild(h('a',{class:'thumb',href:u,target:'_blank',rel:'noopener'},h('img',{src:u,alt:'SCT past paper '+i,loading:'lazy'}),h('small',{},'Past paper '+i)))}sh.appendChild(h('h3',{class:'iih'},'SCT past test pages'));sh.appendChild(g2)}
  return sh;
}
function rules(){frame('rules','Routine & rules',banner('Routine, rules and tests','How ISSB runs: terms, rules and the routine of every day.','doc'),acc([E4.intro,E4.call,E4.urdu_guide].filter(Boolean).concat(E.book_rules||[]),'ir-'))}
function intel(){
  const sh=h('div',{});
  sh.appendChild(acc((E.book_tests||[]).filter(s=>/Intelligence|Verbal|Mechanical/.test(s.t)),'ii-'));
  if(E.mat_n){sh.appendChild(h('h3',{class:'iih'},'Mechanical Aptitude Test: practice pages'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'The full practice paper as pages. The last pages hold the answer key (handwritten). Tap to enlarge.'));
    const g=h('div',{class:'thumbs'});for(let i=1;i<=E.mat_n;i++){const u='images/issb/mat'+pad(i)+'.jpg';g.appendChild(h('a',{class:'thumb',href:u,target:'_blank',rel:'noopener'},h('img',{src:u,alt:'MAT page '+i,loading:'lazy'}),h('small',{},'Page '+i)))}sh.appendChild(g)}
  frame('intel','Intelligence tests',banner('Intelligence tests','Verbal and non-verbal intelligence and the Mechanical Aptitude Test.','brain'),sh);
}
function lectView(){
  const L=E.lect||{outlines:[],cats:[],intro:[]};const sh=h('div',{});
  sh.appendChild(blocks(L.intro));
  sh.appendChild(h('h3',{class:'iih'},'Model outlines'));
  L.outlines.forEach((o,i)=>sh.appendChild(h('details',{class:'adet gd'},h('summary',{},h('span',{},(i+1)+'. '+o.t)),blocks([['sub','Introduction'],['p',o.i],['sub','Main body'],['p',o.m],['sub','Conclusion'],['p',o.c]]))));
  sh.appendChild(h('h3',{class:'iih'},'Practice topics'));
  sh.appendChild(h('div',{class:'sumcols'},...L.cats.map(c=>h('section',{class:'sumbox'},h('h3',{},c.t),h('ol',{},...c.l.map(x=>h('li',{},x)))))));
  if(E3.topics2){sh.appendChild(h('h3',{class:'iih'},'Topics reported by candidates ('+E3.topics2.length+')'));sh.appendChild(h('p',{class:'fsub',style:'text-align:left'},'Lecturette and group discussion topics are mostly the same. Prepare them for both.'));sh.appendChild(h('ol',{class:'gq'},...E3.topics2.map(x=>h('li',{},x))))}
  sh.appendChild(h('h3',{class:'iih'},'Practise now (2 minute prepare)'));
  sh.appendChild(h('section',{class:'epage'},timerBar(120)));
  return sh;
}
function gdView(){
  const G=E.gd||{b:[],topics:[]};const sh=h('div',{});
  sh.appendChild(blocks(G.b));
  if(E4.gd_guide)sh.appendChild(acc([E4.gd_guide],'gg-',false));
  sh.appendChild(h('h3',{class:'iih'},'Practice topics ('+G.topics.length+')'));
  sh.appendChild(h('ol',{class:'gq'},...G.topics.map(x=>h('li',{},x))));
  return sh;
}
function iv(){
  const secs=(E.iv||[]).concat(E4.iv_extra||[],E.book_int||[]);
  const sh=h('div',{});sh.appendChild(acc(secs,'iv-'));
  if(E.book_extra&&E.book_extra.length){sh.appendChild(h('h3',{class:'iih'},'More from candidates and the ISSB book'));sh.appendChild(acc(E.book_extra,'ie-',false))}
  frame('iv','Interview',banner('Interview preparation','Psychologist and Deputy President interviews.','mic'),sh);
}

function go(v){
  stopAll();
  if(v==='hub')return hub();
  if(v==='guide')return guide();
  if(v==='bio')return bio();
  if(v==='essay')return essayHome();
  if(v==='psy')return psy();
  if(v==='opi')return opi();
  if(v==='gto')return gto();
  if(v==='rules')return rules();
  if(v==='intel')return intel();
  if(v==='iv')return iv();
  if(v==='topics')return topics();
  return hub();
}
window.issbGo=go;
window.issbOpen=function(){go('hub')};
})();
