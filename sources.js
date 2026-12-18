// The match labels describe evidence in public examples, never a frequency table.
const official='https://www.officialasvab.com/'
const repo='https://github.com/chrisorozco305/asvab-prep'
const publicApp='https://chrisorozco305.github.io/asvab-prep/'
async function shareApp(button){
 if(navigator.share){
  try {await navigator.share({title:'ASVAB Prep',url:publicApp});return}
  catch(e){if(e.name==='AbortError')return}
 }
 try{
  await navigator.clipboard.writeText(publicApp)
  button.textContent='Link copied'
  setTimeout(()=>button.textContent='Share app',2400)
 }catch{
  dialog('Share ASVAB Prep','<p>Copy this public link. Scores and saved questions stay in your browser.</p><input aria-label="Share link" style="width:100%" readonly value="'+publicApp+'" onclick="this.select()">')
  modal.querySelector('input').select()
 }
}
const questionCode=id=>key(id)+'-'+String(+id.slice(2)+1).padStart(3,'0')
const samples=k=>official+sections[k][0].toLowerCase().replaceAll(' ','-')+'-'+k.toLowerCase()+'/'
window.study.AO=bank.AO.map((_,i)=>i%2
 ?['Fitting rotated pieces','ASVAB Prep · Silhouette checks',repo+'/blob/'+window.questionRevision+'/verify-objects.cjs']
 :['Matching marked points','ASVAB Prep · Connector checks',repo+'/blob/'+window.questionRevision+'/verify-objects.cjs'])
const overlaps={
 GS:{'Atmospheric gases':[2],'Density':[12],'Freezing':[3],'Temperature conversion':[56]},
 AR:{'Constant rates':[0,8,25,50,68,75,81,124,128,137,139,142,143],'Percentage changes':[1,10,11,19,23,36,48,59,86,116,126,132,134,140],'Fractions of a group':[21,29]},
 MK:{'Volume':[17,77,86],'Ratios':[39],'Algebraic simplification':[4,9,24]},
 EI:{'Current in circuits':[1,28,69,74,96,99],'Diodes':[36,37,39],'Alternating current':[6,27]},
 AI:{'Shock absorbers':[7],'Spark plugs':[12,13],'Engine cooling':[4,26,27,79]},
 SI:{'Saws and grain direction':[1,25],'Clamps':[43],'Sanding':[6]},
 MC:{'Friction':[15,28,45,52,61,62,79,111],'Gears':[1,21,38,55,72,85,86,102,104],'Center of gravity':[6,89,112]}
}
function evidenceFor(k,i){
 if(k==='WK')return 'Choosing a synonym'
 if(k==='PC')return 'Interpreting a passage'
 if(k==='AO')return window.study.AO[i][0]
 return Object.entries(overlaps[k]||{}).find(([,indexes])=>indexes.includes(i))?.[0]
}
function sourceLink(url,label){
 return `<a target="_blank" rel="noopener noreferrer" href="${url.replaceAll('&','&amp;').replaceAll('"','&quot;')}">${label.replaceAll('&','&amp;').replaceAll('<','&lt;')} ↗</a>`
}
function sourcePanel(id){
 const k=key(id),i=+id.slice(2),[topic,title,url]=window.study[k][i]
 const code=questionCode(id)
 const match=evidenceFor(k,i)
 const location=repo+'/blob/'+window.questionRevision+'/'+window.questionLocations[k][i]
 const guide=k==='PC'?'Use the passage above to check the answer.':(k==='AO'?'Solution check · ':'Study reference · ')+sourceLink(url,title)
 const evidence=match?'The public examples also cover '+match.toLowerCase()+'.':'This fits the section description. We haven’t identified a close public example.'
 return `<aside class="sources">
 <div class="row"><b>${topic}</b><span>${code}</span></div>
 <p>Original AI-written practice question · ${sourceLink(location,k==='AO'?'Puzzle generator':'Question source')}</p>
 <div class="studyRef">${guide}</div>
 <p><strong>${match?'Official sample overlap':'Section match'}</strong> · ${evidence} ${sourceLink(samples(k),'Compare official samples')}</p>
 <small>Expect ${sections[k][1]} scored questions in ${sections[k][0]}. The odds of this specific item are unknown. ${sourceLink(official+'applicants/cat-asvab/','How the CAT selects questions')}</small>
 <details><summary>Study priority and sources</summary>
 <p>${core.includes(k)?'Prioritize this section for the AFQT. ':'Use your section scores to decide how much time to spend here. '}Sample overlap tells you a skill is illustrated publicly. It cannot tell you how often it appears on a real exam. ${sourceLink(official+'applicants/scores/','Official scoring guide')}</p>
 <p>These questions were created for this app. Study references were added later. The ASVAB program does not supply live exam questions to prep services. ${sourceLink(official+'applicants/asvab-test-preparation-disclaimer/','Official guidance')}</p>
 ${sourceLink(repo+'/issues/new?title='+encodeURIComponent('Review '+code),'Report an issue with '+code)}
 </details></aside>`
}
