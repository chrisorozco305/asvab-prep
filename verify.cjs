// Run node build.cjs && node verify.cjs
const vm=require('node:vm')
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync('ASVAB Prep.html','utf8')
const saved={history:[{rows:[{id:'MK0'},{id:'WK0'}]}],run:{rows:[{id:'GS1'}]}}
const env=vm.createContext({window:{},document:{querySelector(){},addEventListener(){}},localStorage:{getItem:()=>JSON.stringify(saved)},setInterval(){},assert})
for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
 if(script.includes('function historyPage'))continue
 vm.runInContext(script,env)
 if(env.window.bank)env.bank=env.window.bank
}
const bank=env.bank
let total=0
for(const [code,rows] of Object.entries(bank)){
 const prompts=new Set()
 assert.equal(env.window.study[code].length,rows.length)
 assert.equal(env.window.questionLocations[code].length,rows.length)
 for(const [i,r] of rows.entries()){
  const name=code+i
  const [topic,title,link]=env.window.study[code][i]
  assert(topic&&title&&new URL(link).protocol==='https:',name)
  assert.match(env.window.questionLocations[code][i],/^[\w-]+\.js#L\d+$/)
  assert(env.sourcePanel(name).includes('Question source')||code==='AO',name)
  assert(r.length>=6&&r.length<=7&&r.slice(0,6).every(s=>typeof s==='string'&&s.trim()),name)
  assert(r[5].length>=20,name)
  assert(!/NaN|undefined|Infinity/.test(r.join(' ')),name)
  const normalize=s=>s.toLowerCase().replace(/−/g,'-').trim()
  const p=normalize(r[0]).replace(/[\d,.]+/g,'#')+(r[6]||'')
  assert(!prompts.has(p),name+' duplicate '+r[0])
  prompts.add(p)
  assert.equal(new Set(r.slice(1,5).map(normalize)).size,4,name)
 }
 console.log(code,rows.length)
 total+=rows.length
}
assert.equal(total,1130)
vm.runInContext(`
assert.equal(data.rotation.join(','),'MK0,WK0,GS1')
for(let trial=0;trial<50;trial++){
 data.rotation=[]
 const seen=new Set()
 let last=[]
 for(let round=0;round<14;round++){
  let list=[]
  for(const code of keys){
   const chosen=draw(code)
   assert.equal(chosen.length,sections[code][1])
   assert(chosen.every(id=>key(id)===code&&question(id)))
   if(round<8){
    assert.equal(new Set(chosen.map(id=>question(id).family||id)).size,chosen.length)
    if(code==='AO')assert([7,8].includes(chosen.filter(id=>+id.slice(2)%2).length))
   }
   const unused=ids(code).filter(id=>!seen.has(id))
   assert.equal(chosen.filter(id=>!seen.has(id)).length,Math.min(unused.length,chosen.length))
   list.push(...chosen)
  }
  assert.equal(new Set(list).size,135)
  assert(!list.some(id=>last.includes(id)))
  list.forEach(id=>seen.add(id))
  if(round<8)assert.equal(seen.size,135*(round+1))
  last=list
  remember(list)
 }
 assert.equal(seen.size,all.length)
}
`,env)
console.log(total,'questions. 700 simulated exams passed.')

