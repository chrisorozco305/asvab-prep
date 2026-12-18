// Pin question links to the reviewed question bank, independently of UI releases.
// To publish a new bank, commit its source first and update the revision below.
const fs=require('node:fs'), vm=require('node:vm'), {execFileSync}=require('node:child_process')
const revision='2409fb3e220b4dc0a6c63f333dfebba9c7ba7544'
const bank={},context=vm.createContext({window:{bank},bank}),origins={}
const index=fs.readFileSync('index.html','utf8')
for(const [,file] of index.matchAll(/<script src="([\w.-]+)"/g)){
 if(file==='archive.js')break
 if(file==='reading.js')continue
 const src=execFileSync('git',['show',revision+':'+file],{encoding:'utf8'})
 const lines=src.split('\n')
 vm.runInContext(src,context)
 for(const [code,rows] of Object.entries(bank)){
  const positions=origins[code]??=[]
  for(let i=positions.length;i<rows.length;i++){
   const prompt=rows[i][0]
   let line=lines.findIndex(s=>s.includes(JSON.stringify(prompt).slice(1,-1))||s.includes(prompt.replaceAll('\n','\\n')))
   if(code==='AO')line=lines.findIndex(s=>s.includes(i%2?'function puzzle(':'function joint('))
   if(line<0)throw Error(code+i+' '+prompt)
   positions.push(file+'#L'+(line+1))
  }
 }
}
fs.writeFileSync('origins.js','window.questionRevision='+JSON.stringify(revision)+'\nwindow.questionLocations='+JSON.stringify(origins)+'\n')
