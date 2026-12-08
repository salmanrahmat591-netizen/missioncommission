/* Initial Interview section: forms, leadership, essays, interview guide, experiences. Loaded after app.js. */
(function(){
const D=window.II; if(!D) return;
let ivs=[];
function stopTimers(){ivs.forEach(clearInterval);ivs=[]}
const P={
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 pen:'<path d="m4 20 1-4L16 5l3 3L8 19z"/><path d="m14 7 3 3"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>',
 users:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 1.5 6 5"/>',
 shield:'<path d="M12 2.5 4.5 5.5v6c0 4.6 3.1 8.2 7.5 10 4.4-1.8 7.5-5.4 7.5-10v-6z"/><path d="m8.8 12 2.4 2.4 4.2-4.6"/>',
 flag:'<path d="M5 21V3M5 4h12l-2 4 2 4H5"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
 anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M6 12H4c0 5 3.6 9 8 9s8-4 8-9h-2M8 12h8"/>',
 plane:'<path d="M2 14l8-2-3-8h2l6 8 6-2c1 0 2 1 0 2l-6 2 3 6h-2l-6-6-8 2z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'
};
function ic(n,s){const d=document.createElement('span');d.className='iic';d.innerHTML='<svg viewBox="0 0 24 24" width="'+(s||26)+'" height="'+(s||26)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.doc)+'</svg>';return d}
const dirOf=s=>/[؀-ۿ]/.test(s)?'rtl':'ltr';

let cur='hub';
const TABS=[['forms','Form filling','doc'],['lead','Leadership','star'],['essays','Essay writing','pen'],['guide','Interview','mic'],['exps','Experiences','chat']];
function backTo(){return cur==='hub'?home:()=>iiGo('hub')}
function frame(view,sub,...body){
  stopTimers(); cur=view;
  const chips=[h('button',{class:'chip',type:'button',id:'back-courses',on:{click:home}},'All courses'),
    ...TABS.map(t=>h('button',{class:'chip',type:'button',id:'ii-tab-'+t[0],'aria-pressed':view===t[0]||view.indexOf(t[0])===0,on:{click:()=>iiGo(t[0])}},t[1]))];
  const ai=accessInfo('interview');
  if(ai.left!=null)chips.push(h('span',{class:'label accl on',id:'acc-left'},'Access: '+ai.left+' days left'));
  mount(masthead(sub||'Initial Interview',backTo()),wmark(),h('div',{class:'filters'},...chips),...body);
}
function banner(title,text,icn){return h('div',{class:'iibn'},h('div',{class:'iibn-i'},ic(icn||'star',34)),h('div',{},h('h2',{},title),text?h('p',{},text):null))}

/* ---------- hub ---------- */
function hub(){
  const tiles=[
   ['forms','Form filling','Bio data form, preliminary selection form and personal checklist. Blank, no timer.','doc'],
   ['lead','Qualities of leadership','Leadership questions and scenarios from your files, arranged by theme.','star'],
   ['essays','Essay writing','Rules and method, summary of all essays, English and Urdu portions with a 15 minute timer.','pen'],
   ['guide','Interview','Question bank, answering frameworks, soft skills, Pakistan affairs and more.','mic'],
   ['exps','Initial interview experiences','All '+D.exps.length+' candidate experiences from the PDF.','chat']];
  const g=h('div',{class:'iigrid'});
  tiles.forEach((t,n)=>g.appendChild(h('button',{class:'iitile',type:'button',id:'ii-go-'+t[0],style:'animation-delay:'+(n*0.06)+'s',on:{click:()=>iiGo(t[0])}},
    h('span',{class:'iitn'},String(n+1)),ic(t[3],34),h('b',{},t[1]),h('small',{},t[2]))));
  frame('hub','Initial Interview',banner('Initial Interview','Everything for the initial interview day in one place. Pick a portion.','shield'),g);
}

/* ---------- forms ---------- */
const ph={};
function fld(label,o){o=o||{};return h('label',{class:'ff'+(o.w?' w'+o.w:'')},h('span',{},label),o.area?h('textarea',{rows:o.rows||2}):h('input',{type:o.type||'text',autocomplete:'off'}))}
function num(n,label,o){return fld((n?n+'. ':'')+label,o)}
function box13(label){
  const wrap=h('div',{class:'cnic'});
  const ins=[];for(let i=0;i<13;i++){const x=h('input',{type:'text',inputmode:'numeric',maxlength:'1','aria-label':label+' digit '+(i+1)});ins.push(x);
    x.addEventListener('input',()=>{x.value=x.value.replace(/\D/g,'');if(x.value&&ins[i+1])ins[i+1].focus()});
    x.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!x.value&&ins[i-1])ins[i-1].focus()});wrap.appendChild(x)}
  return h('div',{class:'ff wfull'},h('span',{},label),wrap);
}
function cb(label){return h('label',{class:'cbx'},h('input',{type:'checkbox'}),label)}
function fgrid(...k){return h('div',{class:'fgrid2'},...k)}
function sheet(title,sub,...k){return h('section',{class:'fsheet'},h('h3',{},title),sub?h('p',{class:'fsub'},sub):null,...k)}
function tbl(head,rows,first){
  return h('div',{class:'tw'},h('table',{class:'ftb'},h('thead',{},h('tr',{},head.map(x=>h('th',{},x)))),
    h('tbody',{},rows.map(r=>h('tr',{},r.map((c,i)=>h('td',{},typeof c==='string'&&(i>0||!first)?h('input',{type:'text','aria-label':head[i]}):c)))))));
}
function eduTable(){
  const rowEdu=[['a','Matric,O Level'],['b','FA,FSc,ICom,ISC,D Com,DAE,A Lvl'],['c','BA,BSc,BCS,BE,B.Com,BS Hon'],['d','MA,MSc,MCS,M.Com,MBA']];
  const rows=rowEdu.map(r=>[r[0],h('div',{class:'cbs'},...r[1].split(',').map(cb)),'x','x','x','x']);
  rows.push(['e',h('div',{},'Others ',h('input',{type:'text','aria-label':'Others'})),'x','x','x','x']);
  return h('div',{class:'tw'},h('table',{class:'ftb'},h('thead',{},h('tr',{},['Ser','Education','Total Mks','Obtained Mks','%age','Year of passing'].map(x=>h('th',{},x)))),
    h('tbody',{},rows.map(r=>h('tr',{},r.map((c,i)=>h('td',{},c==='x'?h('input',{type:'text','aria-label':'marks'}):c)))))));
}
function bioForm(){
  const q=['What have you learnt from your parents?','Your teenage biggest problem?','What makes you happy?','Do you feel people are trustworthy?','Your best friend\'s bad habit that irritates you?','Do you have any special fear?','Where do you see your self after five years?','Have you ever taken advantage of some one?','How do you respond when you get criticism?','Who in your life can you really depend on?','Is there anything / any incident of concern in your life that has affected your personality and you would like to share during the interview?'];
  return [sheet('Bio Data Form','AS & RC. Photo box and office fields are left as on the form.',
    h('div',{class:'photo'},'PHOTO'),
    fgrid(fld('Course'),fld('Applicant ID'),fld('Roll No')),
    num(1,'Name',{w:'full'}),box13('2. CNIC number of the candidate'),
    fgrid(num(3,'Candidate\'s present status / Profession'),num(4,'Identification marks')),
    num(5,'Father\'s name',{w:'full'}),num(6,'Father\'s profession with designation',{w:'full'}),
    h('p',{class:'fsub'},'If retired from Army:'),fgrid(fld('Army No'),fld('Rank'),fld('Svc / Corps'),fld('Date of discharge')),
    fgrid(num(7,'Mother\'s name'),num(8,'Mother\'s occupation')),
    fgrid(num(9,'Monthly income / Socio economic status'),num(10,'Family structure (Joint / Nuclear)')),
    fgrid(num(11,'Are your parents living together? Yes / No'),fld('If No then mention the reason')),
    num(12,'Domestic problems (if any)',{w:'full'}),
    fgrid(num(13,'Religion'),num(14,'Sect'),num(15,'Date of birth'),num(16,'Place of birth'),num(17,'Rural / Urban'),num(18,'Tehsil'),num(19,'District / City'),num(20,'Province'),num(21,'Distt of domicile')),
    h('h4',{},'22. Education qualification. Please tick the respective box.'),eduTable(),
    fgrid(num(23,'Name of school'),num(24,'Name of college')),
    num(25,'Permanent address',{w:'full'}),num(26,'Present postal address',{w:'full'}),
    h('h4',{},'27. Contacts'),fgrid(fld('Cell'),fld('Landline'),fld('E-mail ID',{type:'email'})),
    h('h4',{},'28. Hobbies'),fgrid(fld('a.'),fld('b.'),fld('c.')),
    num(29,'Family psychiatric problem (if any)',{w:'full'})),
   sheet('30. Questions',null,...q.map((x,i)=>fld(String.fromCharCode(97+i)+'. '+x,{area:true,rows:2,w:'full'}))),
   sheet('31 to 33',null,
    h('h4',{},'31. Merits and demerits'),tbl(['Questions','Merits','Demerits'],[['a. Self','x','x'],['b. Parents','x','x'],['c. Best friend','x','x'],['d. Siblings','x','x']],true),
    h('h4',{},'32. Previous candidate'),h('p',{class:'fsub'},'a. Appearance at AS&RC'),tbl(['Ser','Course','AS&RC','Result'],[['(1)','x','x','x'],['(2)','x','x','x'],['(3)','x','x','x']],true),
    h('p',{class:'fsub'},'b. Appearance at ISSB'),tbl(['Ser','Course','ISSB Centre','Result'],[['(1)','x','x','x'],['(2)','x','x','x']],true),
    fld('c. Declared medically unfit by AMB, CMB or any other Medical Board',{w:'full'}),
    h('p',{class:'fcert'},'33. It is certified that above mentioned particulars are correct, to the best of my knowledge. In case any discrepancy / fake / wrong information, candidate may be rendered ineligible.'),
    fgrid(fld('Date'),fld('Signature of candidate')))].map((s,i)=>{for(const el of s.querySelectorAll('td')){if(!el.firstChild)el.appendChild(h('input',{type:'text'}))}return s});
}
function prelimForm(){
  const e4=tbl(['','Obtained / Total marks','Percentage (%)','Division obtained','Year in which passed'],[['a. Matric','x','x','x','x'],['b. FA / FSc','x','x','x','x'],['c. BA / BSc','x','x','x','x'],['d. MA / MSc','x','x','x','x']],true);
  return [sheet('Preliminary selection at AS&RC for commission in the Army, i.e. PMA Long Course','Form PAFY-2048',
    h('div',{class:'stamp'},h('b',{},'Test date'),fld('Online'),fld('Physical'),fld('Medical')),
    fgrid(fld('Course No'),fld('Roll No')),h('h4',{},'PART-I (to be completed by the candidate)'),
    num(1,'Name in full (BLOCK LETTERS) as given in Matric certificate',{w:'full'}),num(2,'Father\'s name in full',{w:'full'}),num(3,'Date of birth (as given in Matric certificate)',{w:'full'}),
    h('h4',{},'4. Educational qualifications (testimonials to be attached)'),e4,
    fgrid(num(5,'Nationality'),num(6,'Marital status'),num(7,'Province of domicile')),num(8,'Present postal address',{area:true,rows:2,w:'full'}),
    h('h4',{},'9. I certify that I was not previously:'),
    h('ul',{class:'fcl'},h('li',{},'a. Twice rejected or screened out by ISSB or Central Selection Board for E Cadet only.'),h('li',{},'b. Declared medically unfit by a medical board / appeal medical board.'),h('li',{},'c. Dismissed / discharged from any services training institution, nor I had resigned therefrom.'),h('li',{},'d. That I did not appear in any selection centre for this particular course.')),
    box13('CNIC No'),fgrid(fld('E-Mail',{type:'email'}),fld('Mob No',{type:'tel'})),fgrid(fld('Dated'),fld('Signature of candidate'))),
   sheet('PART-II (office use)',null,fld('10. Certified that the above applicant is eligible / ineligible for ______ Course',{w:'full'}),fld('11. He is allotted Roll No',{w:'full'}))].map(s=>s);
}
function checklist(){
  return [sheet('Personal Checklist',null,
    h('h4',{},'1. Close relatives abroad'),tbl(['','Name','Country'],[['a.','x','x'],['b.','x','x'],['c.','x','x'],['d.','x','x']],true),
    h('h4',{},'2. Any Shaheed in your family?'),fld('a. Details',{w:'full'}),fld('b. Place of Shahadat',{w:'full'}),fld('c. Year of Shahadat',{w:'full'}),
    fld('3. Any relative serving at any of the ISSBs?',{w:'full'}),
    h('div',{class:'ff wfull'},h('span',{},'4. Are you a smoker?'),h('div',{class:'cbs'},h('label',{class:'cbx'},h('input',{type:'radio',name:'smk'}),'Yes'),h('label',{class:'cbx'},h('input',{type:'radio',name:'smk'}),'No'))),
    fld('a. If Yes, how many cigarettes do you smoke per day?',{w:'full'}),
    fld('5. How much pocket money do you get per month and where do you spend it?',{w:'full',area:true}),
    h('div',{class:'ff wfull'},h('span',{},'6. Have you ever suffered from stammering or speech problems?'),h('div',{class:'cbs'},h('label',{class:'cbx'},h('input',{type:'radio',name:'stm'}),'Yes'),h('label',{class:'cbx'},h('input',{type:'radio',name:'stm'}),'No'))),
    fld('a. If Yes, please specify',{w:'full'}),
    fld('7. Is any of your parents divorced / separated / remarried? Please specify',{w:'full',area:true}))];
}
function forms(i){
  i=i||0;
  const names=['Bio Data Form','Preliminary Selection (PMA LC)','Personal Checklist'];
  const sh=[bioForm,prelimForm,checklist][i]();
  const tabs=h('div',{class:'filters sub'},...names.map((n,k)=>h('button',{class:'chip',type:'button',id:'form-'+k,'aria-pressed':k===i,on:{click:()=>forms(k)}},n)),
    h('button',{class:'chip prn',type:'button',id:'form-print',on:{click:()=>window.print()}},'Print / Save as PDF'));
  frame('forms','Form filling',banner('Form filling','Blank forms with no timer. Fill them in on screen, or print them. Nothing is saved or sent.','doc'),tabs,h('div',{class:'forms'},...sh),
    h('p',{class:'locknote'},'The office-use result slip (Passed / Failed, Medically fit / unfit) from your scan is not included.'));
}

/* ---------- leadership ---------- */
function lead(){
  const L=D.lead;
  const pill=h('div',{class:'pillars'},...L.pillars.map((p,i)=>h('div',{class:'pillar',style:'animation-delay:'+i*0.07+'s'},h('b',{},p[0]),h('span',{},p[1]))));
  const cl=h('div',{class:'lclusters'});
  L.clusters.forEach((c,n)=>{
    cl.appendChild(h('section',{class:'lcl'},h('header',{},ic(c.ic,28),h('h3',{},c.t),h('span',{class:'lcn'},String(c.q.length))),
      h('ol',{},...c.q.map(x=>h('li',{},x)))));
  });
  const sc=h('div',{class:'lscn'},...L.scn.map(s=>h('div',{class:'scn'},h('b',{},s[0]),h('p',{},s[1]))));
  const tp=h('div',{class:'chipsrow'},...L.topics.map(t=>h('span',{class:'tpc'},t)));
  frame('lead','Qualities of leadership',banner('Qualities of leadership','Questions and scenarios on leadership from your interview guide, grouped by theme. Answer each in your own words with a real example.','star'),
    pill,cl,h('h3',{class:'iih'},'Leadership scenarios'),sc,h('h3',{class:'iih'},'Leadership essay and discussion topics'),tp);
}

/* ---------- essays ---------- */
function essHub(){
  const tiles=[['rules','Rules and method','How to write the essay, layout and time','book'],['sum','Summary of all essays','Only the headings, English and Urdu','list'],['en','English essays',D.en.length+' topics, 2 pages each, 15 min timer','pen'],['ur','Urdu essays',D.ur.length+' topics, 2 pages each, 15 min timer','pen'],['lay','Suggested layouts',D.lay.length+' topic layouts','doc'],['smp','Model essays',D.samples.length+' English essays to read','book']];
  const g=h('div',{class:'iigrid'});
  tiles.forEach((t,n)=>g.appendChild(h('button',{class:'iitile',type:'button',id:'es-'+t[0],style:'animation-delay:'+n*0.05+'s',on:{click:()=>essView(t[0])}},h('span',{class:'iitn'},String(n+1)),ic(t[3],32),h('b',{},t[1]),h('small',{},t[2]))));
  return g;
}
function essTabs(a){
  const t=[['hub','Essay home'],['rules','Rules'],['sum','Summary'],['en','English'],['ur','Urdu'],['lay','Layouts'],['smp','Model essays']];
  return h('div',{class:'filters sub'},...t.map(x=>h('button',{class:'chip',type:'button',id:'esb-'+x[0],'aria-pressed':a===x[0],on:{click:()=>essView(x[0])}},x[1])));
}
function essView(v,arg){
  v=v||'hub';
  if(v==='hub')return frame('essays','Essay writing',banner('Essay writing','Rules, summary and writing pages. Each essay has 2 empty pages and a 15 minute timer.','pen'),essHub());
  if(v==='rules')return rulesV();
  if(v==='sum')return sumV();
  if(v==='en'||v==='ur')return listV(v);
  if(v==='lay')return layV();
  if(v==='smp')return smpV();
  if(v==='write')return writeV(arg[0],arg[1]);
}
function rulesV(){
  const w=h('div',{class:'rules'});
  D.rules.forEach(r=>{
    const c=h('section',{class:'rcard'},h('header',{},ic(r.ic,24),h('h3',{},r.t)));
    (r.p||[]).forEach(x=>c.appendChild(h('p',{},x)));
    if(r.b)c.appendChild(h('ul',{},...r.b.map(x=>h('li',{},x))));
    if(r.n)c.appendChild(h('ol',{},...r.n.map(x=>h('li',{},x))));
    if(r.layout)c.appendChild(h('div',{class:'lay'},...r.layout.map((x,i)=>h('div',{class:'layrow'},h('b',{},x[0]),h('span',{},x[1])))));
    if(r.rows)c.appendChild(h('div',{class:'lay'},...r.rows.map(x=>h('div',{class:'layrow'},h('span',{},x[0]),h('b',{},x[1])))));
    if(r.mm)c.appendChild(h('div',{class:'mm'},...r.mm.map(x=>h('div',{class:'mmr'},h('b',{},x[0]),h('span',{},x[1])))));
    w.appendChild(c);
  });
  frame('essays-rules','Essay writing',banner('Rules and method','From your essay writing PDFs.','book'),essTabs('rules'),w);
}
function sumV(){
  const q=h('input',{class:'srch',type:'search',placeholder:'Search essay headings',id:'ess-search','aria-label':'Search essay headings'});
  const mk=(lang,title,list)=>{
    const box=h('section',{class:'sumbox'},h('h3',{},title+' ('+list.length+')'));
    const ol=h('ol',{});list.forEach((t,i)=>{const li=h('li',{'data-t':t.toLowerCase()},h('button',{type:'button',class:'sl',dir:dirOf(t),on:{click:()=>essView('write',[lang,i])}},t));ol.appendChild(li)});
    box.appendChild(ol);return box;
  };
  const c=h('div',{class:'sumcols'},mk('en','English essays',D.en),mk('ur','Urdu essays',D.ur));
  q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();c.querySelectorAll('li').forEach(li=>{li.style.display=!v||li.dataset.t.includes(v)?'':'none'})});
  frame('essays-sum','Essay writing',banner('Summary of all essays','Headings only. Tap one to open its 2 writing pages.','list'),essTabs('sum'),q,c);
}
function listV(lang){
  const list=lang==='en'?D.en:D.ur;
  const q=h('input',{class:'srch',type:'search',placeholder:'Search essays',id:'ess-search','aria-label':'Search essays'});
  const g=h('div',{class:'elist'});
  list.forEach((t,i)=>g.appendChild(h('button',{class:'ecard',type:'button',dir:dirOf(t),'data-t':t.toLowerCase(),on:{click:()=>essView('write',[lang,i])}},h('span',{class:'en'},String(i+1)),h('b',{},t),h('small',{},'2 pages · 15 min each'))));
  q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();g.querySelectorAll('.ecard').forEach(c=>{c.style.display=!v||c.dataset.t.includes(v)?'':'none'})});
  frame('essays-'+lang,'Essay writing',banner(lang==='en'?'English essays':'Urdu essays',list.length+' topics. Tap a heading to open its pages.','pen'),essTabs(lang),q,g);
}
function layV(){
  const w=h('div',{class:'acc'});
  D.lay.forEach(L=>{
    const d=h('details',{class:'adet'},h('summary',{},L.t));
    const body=h('div',{class:'abody'});
    let ul=null;
    L.l.forEach(x=>{
      if(x[0]==='b'||x[0]==='b2'){if(!ul){ul=h('ul',{});body.appendChild(ul)}ul.appendChild(h('li',{class:x[0]==='b2'?'l2':''},x[1]))}
      else{ul=null;body.appendChild(x[0]==='h'?h('h4',{},x[1]):h('p',{},x[1]))}
    });
    d.appendChild(body);w.appendChild(d);
  });
  frame('essays-lay','Essay writing',banner('Suggested essay layouts','Outlines for '+D.lay.length+' topics.','doc'),essTabs('lay'),w);
}
function smpV(){
  const w=h('div',{class:'acc'});
  D.samples.forEach((s,i)=>w.appendChild(h('details',{class:'adet'},h('summary',{},(i+1)+'. '+s.t),h('div',{class:'abody'},h('p',{},s.x)))));
  frame('essays-smp','Essay writing',banner('Model essays','English model essays (about 12 to 14 lines each) from the Mission Commission guide. For reading and ideas.','book'),essTabs('smp'),w);
}
function timerBox(secs){
  let left=secs,iv=null;
  const disp=h('span',{class:'tm'},fmt(left));
  const st=h('button',{class:'btn',type:'button'},'Start');
  const rs=h('button',{class:'btn ghost',type:'button'},'Reset');
  const box=h('div',{class:'etimer'},h('span',{class:'tmi'},ic('clock',20)),disp,st,rs);
  function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
  function stop(){if(iv){clearInterval(iv);ivs=ivs.filter(x=>x!==iv);iv=null}st.textContent=left===secs||left===0?'Start':'Resume'}
  function tick(){
    if(!document.body.contains(box)){stop();return}
    left--;disp.textContent=fmt(left);
    box.classList.toggle('low',left<=60&&left>0);
    if(left<=0){left=0;stop();box.classList.add('done');disp.textContent='00:00';st.textContent='Start';try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
  }
  st.addEventListener('click',()=>{
    if(iv){stop();return}
    if(left<=0){left=secs;box.classList.remove('done','low')}
    iv=setInterval(tick,1000);ivs.push(iv);st.textContent='Pause';
  });
  rs.addEventListener('click',()=>{stop();left=secs;disp.textContent=fmt(left);box.classList.remove('done','low');st.textContent='Start'});
  return box;
}
function writeV(lang,i){
  const list=lang==='en'?D.en:D.ur, title=list[i];
  const pages=[1,2].map(p=>{
    const key='mc-ess-'+lang+'-'+i+'-'+p;
    const ta=h('textarea',{class:'lined',rows:'18',dir:lang==='ur'?'rtl':'ltr','aria-label':'Essay page '+p,placeholder:'Write here...'});
    const saved=LS.get(key);if(saved)ta.value=saved;
    ta.addEventListener('input',()=>LS.set(key,ta.value));
    return h('section',{class:'epage',id:'epage-'+p},
      h('header',{},h('span',{class:'epn'},'Page '+p+' of 2'),h('span',{class:'elg'},lang==='en'?'English':'Urdu')),
      h('h2',{class:'etitle',dir:dirOf(title)},title),timerBox(900),ta);
  });
  const nav=h('div',{class:'enav'},
    h('button',{class:'btn ghost',type:'button',id:'ess-prev',on:{click:()=>essView('write',[lang,(i+list.length-1)%list.length])}},'← Previous'),
    h('button',{class:'btn ghost',type:'button',id:'ess-all',on:{click:()=>essView(lang)}},'All '+(lang==='en'?'English':'Urdu')+' essays'),
    h('button',{class:'btn ghost',type:'button',id:'ess-next',on:{click:()=>essView('write',[lang,(i+1)%list.length])}},'Next →'));
  frame('essays-write','Essay writing',essTabs(lang),h('p',{class:'locknote'},'Essay '+(i+1)+' of '+list.length+'. Your writing is kept only on this device.'),...pages,nav);
}

/* ---------- interview guide ---------- */
function blocks(bs){
  const out=h('div',{class:'gb'});let ul=null,ol=null;
  bs.forEach(x=>{
    const t=x[0];
    if(t==='n'){if(!ol){ol=h('ol',{class:'gq'});out.appendChild(ol)}ul=null;ol.appendChild(h('li',{},x[1]));return}
    if(t==='b'){if(!ul){ul=h('ul',{class:'gl'});out.appendChild(ul)}ol=null;ul.appendChild(h('li',{},x[1]));return}
    ul=null;ol=null;
    if(t==='h')out.appendChild(h('h4',{},x[1]));
    else if(t==='sub')out.appendChild(h('p',{class:'gsub'},x[1]));
    else if(t==='p')out.appendChild(h('p',{},x[1]));
    else if(t==='scn')out.appendChild(h('div',{class:'scn'},h('b',{},x[1][0]),h('p',{},x[1][1])));
    else if(t==='links')out.appendChild(h('div',{class:'glinks'},...x[1].map(l=>h('a',{href:l[1],target:'_blank',rel:'noopener noreferrer'},l[0]))));
    else if(t==='table')out.appendChild(h('div',{class:'tw'},h('table',{class:'ftb'},h('thead',{},h('tr',{},['Area','What to look for','Score / 5'].map(z=>h('th',{},z)))),h('tbody',{},...x[1].map(r=>h('tr',{},h('td',{},h('b',{},r[0])),h('td',{},r[1]),h('td',{},h('input',{type:'text',maxlength:'1',class:'sc','aria-label':r[0]+' score'}))))))));
    else if(t==='table2')out.appendChild(h('div',{class:'tw'},h('table',{class:'ftb t2'},h('tbody',{},...x[1].map(r=>h('tr',{},h('th',{},r[0]),h('td',{},r[1])))))));
    else if(t==='qa2')out.appendChild(h('div',{class:'qa'},h('div',{class:'qq'},ic('mic',20),h('b',{},x[1][0])),h('div',{class:'qs'},h('span',{},'Answer'),x[1][1])));
    else if(t==='qa')out.appendChild(h('div',{class:'qa'},h('div',{class:'qq'},ic('mic',20),h('b',{},x[1][0])),h('div',{class:'qf'},h('span',{},'Strategy'),x[1][1]),h('div',{class:'qs'},h('span',{},'Sample answer'),x[1][2])));
    else if(t==='note')out.appendChild(h('div',{class:'notebox'},h('b',{},x[1][0]),h('p',{},x[1][1])));
    else if(t==='tbl')out.appendChild(h('div',{class:'tw'},h('table',{class:'ftb'},h('thead',{},h('tr',{},x[1][0].map(z=>h('th',{},z)))),h('tbody',{},...x[1][1].map(r=>h('tr',{},r.map((c,i)=>h('td',{},i===0?h('b',{},c):c))))))));
    else if(t==='blank'){for(let k=0;k<x[1];k++)out.appendChild(h('input',{type:'text',class:'blk','aria-label':'Line '+(k+1)}))}
    else if(t==='field')out.appendChild(fld(x[1],{w:'full'}));
  });
  return out;
}
function guide(){
  const all=[...D.mc.map(s=>Object.assign({grp:'mc'},s)),...D.guide.map(s=>Object.assign({grp:'g'},s))];
  const w=h('div',{class:'acc gacc'});
  all.forEach((s,n)=>{
    const sum=h('summary',{},ic(s.ic||'doc',22),h('span',{},s.t));
    const d=h('details',{class:'adet gd',id:'gd-'+n},sum);
    let done=false;
    d.addEventListener('toggle',()=>{if(d.open&&!done){done=true;d.appendChild(blocks(s.b))}});
    w.appendChild(d);
  });
  frame('guide','Interview',banner('Interview','Mission Commission guide plus the Officer Interview Preparation guide. Tap a section to open it.','mic'),w);
}

/* ---------- experiences ---------- */
function exps(){
  const q=h('input',{class:'srch',type:'search',placeholder:'Search experiences (Rawalpindi, essay, Col...)',id:'exp-search','aria-label':'Search experiences'});
  const w=h('div',{class:'acc'});
  D.exps.forEach(e=>{
    const first=((e.t.find(t=>t.r==='n')||e.t[0]||{x:['']}).x.find(x=>x.length>6)||'').slice(0,70);
    const d=h('details',{class:'adet ex'},h('summary',{},h('span',{class:'exn'},'No '+e.n),h('span',{class:'exs'},first)));
    let done=false;
    d.addEventListener('toggle',()=>{
      if(!d.open||done)return;done=true;
      const b=h('div',{class:'abody ebody'});
      e.t.forEach(t=>{
        if(t.r==='n')b.appendChild(h('div',{class:'enote'},...t.x.map(x=>h('p',{dir:'auto'},x))));
        else b.appendChild(h('div',{class:'bub '+t.r},h('b',{},t.w),...t.x.map(x=>h('p',{dir:'auto'},x))));
      });
      d.appendChild(b);
    });
    d.dataset.t=(first+' '+e.t.map(t=>t.x.join(' ')).join(' ')).toLowerCase();
    w.appendChild(d);
  });
  q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();w.querySelectorAll('details').forEach(d=>{d.style.display=!v||d.dataset.t.includes(v)?'':'none'})});
  frame('exps','Experiences',banner('Initial interview experiences',D.exps.length+' experiences from the PDF, in the candidates\' own words. Numbering follows the PDF, which goes from no 30 to no 41.','chat'),q,w);
}

function go(view,arg){
  if(view==='hub')return hub();
  if(view==='forms')return forms(arg);
  if(view==='lead')return lead();
  if(view==='essays')return essView('hub');
  if(view==='guide')return guide();
  if(view==='exps')return exps();
  return hub();
}
window.IIK={ic,banner,blocks,fld,cbx:cb,tbl,sheet,fgrid,box13,dirOf,num,eduTable};
window.iiGo=go;
window.iiOpen=function(){go('hub')};
})();
