function historyPage(){
 main.innerHTML=`<h2>Score history</h2><p>Practice accuracy · Saved in this browser</p>`+(data.history.length?data.history.map((r,i)=>btn(`<div><strong>${r.title}</strong><small>${when(r)} · ${r.timed?'Timed':'Study'} · ${r.rows.length-misses(r).length}/${r.rows.length} correct</small></div><b>${score(r.rows)}</b>${icon('right')}`,`showResult(${i})`,'panel section attempt')).join(''):`<article class="panel"><h3>No completed sessions yet</h3><p>Finish a section or full test to see your results here.</p>${primary('Choose a section',"go('Dashboard')")}</article>`)
}
function showResult(i){resultIndex=i;wrongOnly=false;go('Results')}
function results(){
 const r=data.history[resultIndex],missed=misses(r),blank=r.rows.filter(x=>!x.a).length
 const groups=keys.map(k=>[k,r.rows.filter(x=>key(x.id)===k)]).filter(g=>g[1].length)
 main.innerHTML=`<article class="panel report"><div class="eyebrow">${r.timed?'Timed test':'Study mode'} · ${when(r)}</div>
 <div class="scoreline"><div><h2>${r.title}</h2><h1><span>${score(r.rows)}</span> <em>accuracy</em></h1></div><img class="mark" alt="" src="buddy.svg"></div>
 <p>${r.rows.length-missed.length} correct / ${r.rows.length} questions${blank?' · '+blank+' unanswered':''}</p>
 ${groups.map(([k,rows])=>`<div class="breakdown">${sections[k][0]}<b>${rows.filter(x=>x.a===1).length}/${rows.length} · ${score(rows)}</b><div class="meter"><i style="width:${score(rows)}"></i></div></div>`).join('')}
 ${recommendation(groups,r)}
 <div class="row actions">${btn('Score history',"go('Score history')",'link')}${missed.length?primary('Retry missed','retry()'):primary('Practice again',"go('Dashboard')")}</div></article>
 <div class="row heading"><h2>Answer review</h2>${missed.length?btn(wrongOnly?'Show all':'Missed only','wrongOnly=!wrongOnly;results()','link'):''}</div>
 ${r.rows.map((x,i)=>wrongOnly&&x.a===1?'':reviewCard(x,i,true,!r.edition&&!x.updated)).join('')}`
}
function recommendation(groups,r){
 const accuracy=g=>g[1].filter(x=>x.a===1).length/g[1].length
 const [k,rows]=groups.slice().sort((a,b)=>accuracy(a)-accuracy(b))[0]
 const focus=r.rows.filter(x=>core.includes(key(x.id)))
 const summary=core.every(k=>groups.some(g=>g[0]===k))?`<p>Accuracy across the four AFQT sections was <b>${score(focus)}</b>. This is a practice percentage, not an AFQT percentile.</p>`:''
 if(groups.length<2||!misses(r).length)return summary
 return summary+`<div class="explain"><b>Focus on ${sections[k][0]} next</b><div>You got ${rows.filter(x=>x.a===1).length} of ${rows.length} right. Review the explanations below, then try another set.</div>${btn('Practice this section',`setup('${k}')`,'link')}</div>`
}
function retry(){setup('Missed questions',misses(data.history[resultIndex]).map(x=>x.id))}
function reviewCard(x,i,graded,legacy=false){
 const old=legacy&&window.originalItems[x.id]
 const body=old?`${promptHTML(x.id,old)}<details><summary>Review original choices and updated explanation</summary>${choices(x,true,old)}<p>This question has been revised since your attempt. Your original score is unchanged. Here is the current version.</p>${promptHTML(x.id)}${choices({...x,a:null},true)}${explain({...x,a:null})}</details>`:`${promptHTML(x.id)}<details><summary>${graded?'Review answer':'Show choices and explanation'}</summary>${choices(x,true)}${explain(x)}</details>`
 return `<section class="panel item"><div class="row"><b class="eyebrow">${i+1} · ${sections[key(x.id)][0]}${graded?(x.a===1?' · Correct':x.a?' · Incorrect':' · Unanswered'):''}</b>${bookmark(x.id)}</div>${body}</section>`
}
let freshOnly=false
function library(){
 freshOnly=false
 main.innerHTML=`<h2>${page==='Saved'?'Saved questions':page}</h2><p>Open an answer to see its source, study references and official sample comparison.</p><div class="row tools"><input type="search" placeholder="Search questions or IDs like GS-003" aria-label="Search questions" oninput="query=this.value.toLowerCase();listQuestions()"><select aria-label="Section" onchange="filter=this.value;listQuestions()"><option value="">All sections</option>${keys.map(k=>`<option value="${k}">${sections[k][0]}</option>`).join('')}</select></div><div id="questions"></div>`
 listQuestions()
}
function visibleIds(){
 const used=new Set(data.rotation)
 return (page==='Saved'?data.saved:all).filter(id=>(!freshOnly||!used.has(id))&&(!filter||key(id)===filter)&&(question(id)[0].toLowerCase().includes(query)||questionCode(id).toLowerCase()===query.trim()))
}
function listQuestions(limit=30){
 let list=visibleIds()
 document.querySelector('#questions').innerHTML=(page==='Saved'?'':`<div class="row"><div class="switch">${btn('All questions','freshOnly=false;listQuestions()',freshOnly?'':'on')}${btn('Unused only','freshOnly=true;listQuestions()',freshOnly?'on':'')}</div></div>`)+(list.length?`<div class="row heading"><b>${list.length} question${list.length===1?'':'s'}</b>${primary('Practice these',"setup('Custom practice',visibleIds())")}</div><div id="cards"></div>`:`<p>${page==='Saved'&&!data.saved.length?'Use the bookmark on any question to save it here.':'No questions match. Try another filter or search.'}</p>`)
 if(list.length)moreCards(0,limit)
}
function moreCards(start,count=30){
 const list=visibleIds(),end=start+count
 document.querySelector('#more')?.remove()
 document.querySelector('#cards').insertAdjacentHTML('beforeend',list.slice(start,end).map((id,i)=>reviewCard({id,order:shuffle([1,2,3,4])},start+i,false)).join('')+(list.length>end?btn('Show more',`moreCards(${end})`,'link','id="more"'):''))
}
go(location.hash==='#guide'?'Guide':'Dashboard')
