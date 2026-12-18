const sections={
GS:['General Science',15,12],
AR:['Arithmetic Reasoning',15,55],
WK:['Word Knowledge',15,9],
PC:['Paragraph Comprehension',10,27],
MK:['Mathematics Knowledge',15,31],
EI:['Electronics Information',15,10],
AI:['Auto Information',10,7],
SI:['Shop Information',10,6],
MC:['Mechanical Comprehension',15,22],
AO:['Assembling Objects',15,18]}
const keys=Object.keys(sections), core=['AR','WK','PC','MK'], main=document.querySelector('main'), modal=document.querySelector('dialog')
const ids=k=>bank[k].map((_,i)=>k+i), all=keys.flatMap(ids), key=id=>id.slice(0,2), question=id=>bank[key(id)][+id.slice(2)]
let data={saved:[],history:[],run:null},page='Dashboard',afqt=false,filter='',query='',resultIndex=0,wrongOnly=false
const storage='asvab-prep-v1'
function warn(){document.querySelector('#alert').textContent='Browser storage unavailable. Progress may be lost when this page closes.'}
try{Object.assign(data,JSON.parse(localStorage.getItem(storage)))}catch{warn()}
if(data.run&&!data.run.edition){
 for(const row of data.run.rows){
   if(row.a!=null)continue
   if(!row.updated&&window.originalItems[row.id])delete row.pick
   row.updated=true
 }
}
function persist(){try{localStorage.setItem(storage,JSON.stringify(data))}catch{warn()}}
function shuffle(arr){arr=[...arr];for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
// Keep one least-recently-assigned queue across full tests, drills and reviews.
// Replay previous sessions once for users upgrading from the smaller bank.
function remember(list){
 const moved=new Set(list)
 data.rotation=data.rotation.filter(id=>!moved.has(id)).concat([...moved])
}
if(!data.rotation){
 data.rotation=[]
 for(const r of [...data.history].reverse())remember(r.rows.map(x=>x.id))
 if(data.run)remember(data.run.rows.map(x=>x.id))
}
function draw(code,count=sections[code][1]){
 const previous=data.rotation.filter(id=>key(id)===code)
 const seen=new Set(previous)
 const fresh=shuffle(ids(code).filter(id=>!seen.has(id)))
 const pools=[fresh]
 // After the first pass, mix older questions so each repeat set is different.
 // Keep recent sets out and always include the oldest eligible item.
 if(fresh.length<count){
   const older=previous.slice(0,Math.max(count,Math.ceil(previous.length/2)))
   pools.push([older[0],...shuffle(older.slice(1))])
 }
 const family=id=>question(id).family||id
 // Spread the two puzzle formats evenly. Reserve space for large families
 // before they could crowd the last remaining set of fresh questions.
 if(code==='AO'){
   const byType=[[],[]]
   for(const id of fresh)byType[Number(id.slice(2))%2].push(id)
   if(byType[1].length>byType[0].length||byType[1].length===byType[0].length&&Math.random()<.5)byType.reverse()
   fresh.length=0
   while(byType.some(group=>group.length))for(const group of byType)if(group.length)fresh.push(group.pop())
 }else if(fresh.length>count){
   const rounds=Math.ceil(fresh.length/count)
   const sizes=new Map()
   for(const id of fresh)sizes.set(family(id),(sizes.get(family(id))||0)+1)
   fresh.sort((a,b)=>Number(sizes.get(family(b))>=rounds)-Number(sizes.get(family(a))>=rounds))
 }
 const chosen=[],used=new Set()
 for(const pool of pools)while(pool.length&&chosen.length<count){
   // Favor larger families proportionally without drawing siblings together.
   let index=pool.findIndex(id=>!used.has(family(id)))
   if(index<0){used.clear();index=0}
   const [id]=pool.splice(index,1)
   chosen.push(id);used.add(family(id))
 }
 return shuffle(chosen)
}
const btn=(label,action,cls='',extra='')=>`<button class="${cls}" onclick="${action}" ${extra}>${label}</button>`
const primary=(label,action,extra='')=>btn(label+icon('arrow'),action,'primary',extra)

const score=rows=>Math.round(rows.filter(x=>x.a===1).length/rows.length*100)+'%'
const misses=r=>r.rows.filter(x=>x.a!==1)
const duration=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const when=r=>new Date(r.date).toLocaleString(undefined,{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
function go(p){
 modal.close();page=p;filter=query='';window.scrollTo(0,0)
 const nav=['Dashboard','Guide','Question bank','Score history','Saved']
 main.className=p==='Dashboard'?'hall':''
 document.querySelector('header').innerHTML=`<div>${btn(brandMark,"go('Dashboard')",'brand')}<nav>${nav.map((v,i)=>{
  const active=page===v||p==='Results'&&i===3
  return btn((['Study hall','Guide','Bank','History','Saved'][i])+(active?underline:''),`go('${v}')`,active?'active':'',active?'aria-current="page"':'')
 }).join('')}</nav><div class="utilities">${btn('Aa','readingOptions()','reading','aria-label="Reading settings" title="Reading settings"')}${btn(icon('help')+'<span>Help</span>','help()','help','aria-label="About this simulator"')}</div></div>`
 if(p==='Dashboard')home()
 else if(p==='Score history')historyPage()
 else if(p==='Test')test()
 else if(p==='Results')results()
 else if(p==='Guide')guideHome()
 else library()
}
function home(){
 let run=data.run
 main.innerHTML=`${run?`<div class="resume panel row"><div><b>${run.title} in progress</b><small>${run.rows.filter(x=>x.a!=null).length} of ${run.rows.length} submitted · ${run.timed?'Timer continues during this section':'Study mode'}</small></div>${primary('Resume',"go('Test')")}</div>`:''}
 <section class="hero">
 <div class="copy">
 <h1 class="title">Full-length<br>practice <em>test<svg viewBox="0 0 180 20" preserveAspectRatio="none"><path d="M1 12Q80-3 179 7L170 10L178 14Q78 9 5 20Z" fill="#ffcd43"/></svg></em></h1>
 <div class="facts">10 sections<i></i>135 questions<i></i>3 hr 17 min</div>
 <div class="heroActions"><button class="primary" onclick="setup('full')">Start full test <svg viewBox="0 0 24 20"><path d="M2 10h20M15 3l7 7-7 7"/></svg></button><button class="link" onclick="help()">How scoring works</button></div><div class="guideEntry">${btn('Open study guide',"go('Guide')",'link')}<small>${guideCount()} / ${pathIds.length} checks passed</small></div>
 </div>
 <img class="art" src="buddy.svg" alt="A smiling blue schoolbook strides forward carrying a pencil.">
 </section>
 <div class="subjectsHeading"><h2>Practice by subject</h2><div class="tabs">${['All subjects','AFQT only'].map((s,i)=>btn(s,`afqt=${!!i};home()`,afqt===!!i?'current':'',`aria-pressed="${afqt===!!i}"`)).join('')}</div></div>
 ${afqt?`<div class="row panel resume"><div><b>AFQT practice</b><small>Study five questions from each of the four AFQT sections.</small></div>${primary('Start 20',"setup('AFQT practice',core.flatMap(k=>draw(k,5)))")}</div>`:''}
 <div id="subjects">${(afqt?core:keys).map(k=>{
 const [name,n,m]=sections[k],last=data.history.find(r=>r.rows.some(x=>key(x.id)===k))
 return btn(`<span class="num">${String(keys.indexOf(k)+1).padStart(2,'0')}</span><span class="subname">${name}</span><span class="detail">${n} questions <b>·</b> ${m} min${last?'<small>Last score '+score(last.rows.filter(x=>key(x.id)===k))+'</small>':''}</span>${icon('arrow')}`,`setup('${k}')`,'subject')
 }).join('')}</div>
 <footer>${btn('Browse all '+all.length.toLocaleString('en-US')+' questions ↗',"go('Question bank')",'link')}Independent ASVAB practice ${btn('Share app','shareApp(this)','link')}</footer>`
}
function dialog(title,body){
 modal.setAttribute('aria-label',title)
 modal.innerHTML=`<div class="row"><h2>${title}</h2>${btn(icon('close'),'modal.close()','','aria-label="Close"')}</div>${body}`
 modal.showModal()
}
function help(){
 dialog('About ASVAB Prep',`<p>Use scratch paper and skip the calculator. The full test follows the <a target="_blank" href="https://www.officialasvab.com/applicants/what-to-expect/">official CAT-ASVAB section order and limits</a> without extra tryout items.</p><p>Practice questions are original and randomly selected. The real CAT adjusts difficulty as you answer. This simulator uses fixed sets and counts blanks as incorrect.</p><p>Your percentage is the share you got right. Official ASVAB standard scores and AFQT percentiles require different scoring. <a target="_blank" href="https://www.officialasvab.com/applicants/scores/">Learn about official scores</a>.</p><p>Progress and saved questions stay in this browser on this device. Clearing site data removes them.</p>`)
}
function setup(k,custom){
 const full=k==='full',s=sections[k],title=custom?k:full?'Full practice test':s[0],n=custom?custom.length:full?135:s[1]
 dialog(title,`<p>${n} question${n===1?'':'s'}${custom?'':full?' · 10 timed sections · 3 hr 17 min maximum':' · '+s[2]+' min in timed mode'}</p>
 ${custom?'':`<small>Drawing from ${(full?all.length:bank[k].length).toLocaleString()} questions. Each section uses new questions first, then brings back the oldest ones.</small>`}
 ${custom?'':`<label><input type="radio" name="mode" value="timed" ${full?'checked':''}><div><b>Timed test</b><small>Answers lock on submission. Review explanations at the end. The section clock keeps running if you leave.</small></div></label>`}
 <label><input type="radio" name="mode" value="study" ${!full?'checked':''}><div><b>Study mode</b><small>Take your time and see a worked explanation after each answer.</small></div></label>
 ${data.run?'<p class="red">Starting replaces your unfinished '+data.run.title+' session.</p>':''}
 ${primary(data.run?'Replace and start':'Begin session','begin()')}`)
 window.begin=()=>{
 const timed=modal.querySelector(':checked').value==='timed'
 const list=custom?shuffle(custom):(full?keys:[k]).flatMap(code=>draw(code))
 if(!custom||k==='AFQT practice')remember(list)
 data.run={edition:2,title,timed,rows:list.map(id=>({id,order:shuffle([1,2,3,4])})),i:0,deadline:timed?Date.now()+sections[key(list[0])][2]*60000:null}
 persist();go('Test')
 }
}
function bookmark(id){return btn(icon('save'),`toggleSave('${id}',this)`,data.saved.includes(id)?'marked':'',`aria-label="Save question" aria-pressed="${data.saved.includes(id)}"`)}
function toggleSave(id,el){
 const saved=data.saved.includes(id)
 data.saved=saved?data.saved.filter(x=>x!==id):[...data.saved,id];persist()
 el.classList.toggle('marked',!saved);el.setAttribute('aria-pressed',!saved)
 if(page==='Saved')listQuestions()
}
function promptHTML(id,q=question(id)){
 return `<h3>${q[0].split('\n\n').map((p,i,a)=>i<a.length-1?'<span class="passage">'+p+'</span>':p).join('')}</h3>${q[6]?'<div class="diagram">'+q[6]+'</div>':''}`
}
function choices(row,review,q=question(row.id)){
 return `<div class="choices ${key(row.id)==='AO'?'objects':''}">${row.order.map((a,i)=>btn(`<b>${'ABCD'[i]}</b>${q[a]}`,`pick(${a})`,review?(a===1?'correct':a===row.a?'incorrect':''):row.pick===a?'selected':'',review?'disabled':'aria-pressed="'+(row.pick===a)+'"')).join('')}</div>`
}
function explain(row,actions=''){
 const body=row.id==='AR0'?'<strong>Find the distance in one hour.</strong><div class="math">168 ÷ 3 = 56 mph</div><strong>Multiply by the travel time.</strong><div class="math">56 × 5 = 280 miles</div>':question(row.id)[5]
 return `<div class="explain worked"><b>${row.a===1?'Correct':row.a===0?'Unanswered':row.a?'Incorrect':'Answer'} · ${'ABCD'[row.order.indexOf(1)]} is right</b><div>${body}</div></div>`+actions+sourcePanel(row.id)
}
function test(){
 const r=data.run,x=r.rows[r.i],k=key(x.id),s=sections[k]
 if(r.wait){
 main.innerHTML=`<article class="panel"><div class="eyebrow">${r.timeout?'TIME EXPIRED':'SECTION COMPLETE'}</div><h2>Up next · ${s[0]}</h2><p>${s[1]} questions · ${s[2]} minutes. The clock starts when you begin this section.</p>${primary('Begin section','startSection()')}</article>`;return
 }
 if(!r.timed&&['Custom practice','Missed questions'].includes(r.title)&&!x.seen){remember([x.id]);x.seen=true;persist()}
 const rows=r.timed?r.rows.filter(y=>key(y.id)===k):r.rows, pos=rows.indexOf(x)+1,review=x.a!=null
 const actions=`<div class="row actions">${btn('Save & exit',"go('Dashboard')","link")}${primary(review?(r.i===r.rows.length-1?'View results':'Next question'):r.timed?'Submit answer':'Check answer',review?'advance()':'submitAnswer()',!review&&!x.pick?'disabled':'')}</div>`
 main.innerHTML=`<article class="panel"><div class="row"><div class="eyebrow"><span>${r.timed?'Timed test':'Study mode'}</span><div>${s[0]}</div></div>${r.timed?'<b id="timer"></b>':''}</div>
 <div class="row questionNumber"><b><span>${String(pos).padStart(2,'0')}</span> / ${String(rows.length).padStart(2,'0')}</b>${bookmark(x.id)}</div>
 <progress aria-label="Question progress" value="${pos}" max="${rows.length}"></progress>
 ${promptHTML(x.id)}${choices(x,review)}${review?explain(x,actions):actions}</article>`
 tick()
}
function startSection(){
 let r=data.run;r.wait=false;r.deadline=Date.now()+60000*sections[key(r.rows[r.i].id)][2];persist();test()
}
function pick(a){
 const r=data.run,x=r.rows[r.i];if(x.a!=null)return
 x.pick=a;persist();test()
}
function submitAnswer(){
 if(tick())return
 const r=data.run,x=r.rows[r.i];if(!x.pick||x.a!=null)return
 x.a=x.pick
 if(r.timed)advance()
 else {persist();test();document.querySelector('.actions').scrollIntoView({block:'nearest'})}
}
function advance(timeout=false){
 const r=data.run,k=key(r.rows[r.i].id);r.i++
 if(r.i===r.rows.length){
 r.date=Date.now();data.history.unshift(r);data.run=null;persist();showResult(0);return
 }
 if(r.timed&&key(r.rows[r.i].id)!==k){r.wait=true;r.timeout=timeout}
 persist();window.scrollTo(0,0);test()
}
function tick(){
 const r=data.run;if(!r?.timed||r.wait||page!=='Test')return
 const sec=Math.ceil((r.deadline-Date.now())/1000)
 if(sec<=0){
 const k=key(r.rows[r.i].id)
 do {r.rows[r.i].a=0;r.i++}while(r.rows[r.i]&&key(r.rows[r.i].id)===k)
 r.i--;advance(true);return true
 }
 document.querySelector('#timer').textContent=duration(sec)
}
setInterval(tick,500)
document.addEventListener('keydown',e=>{
 if(page!=='Test'||modal.open||data.run.wait||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return
 const x=data.run.rows[data.run.i],i='abcd'.indexOf(e.key.toLowerCase())
 if(i>=0)pick(x.order[i])
 if(e.key==='Enter'&&e.target===document.body){e.preventDefault();if(x.a!=null)advance();else submitAnswer()}
})

