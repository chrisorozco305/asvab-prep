// Check each provided target against every translation and quarter-turn of each piece.
const assert=require('node:assert/strict')
const fs=require('fs');global.window=global;bank={};eval(fs.readFileSync('objects.js','utf8').replace('window.bank.AO =','global.grids=grids;global.joints=joints;global.cells=cells;window.bank.AO ='))
function fits(s,t){
 const pts=cells(s), goal=cells(t), loc=(x,y)=>x+10*y
 let board=new Set(goal.map(([x,y])=>loc(x,y)))
 const shapes=[...new Set(pts.map(p=>p[2]))].map(c=>pts.filter(p=>p[2]===c))
 for(let shape of shapes){
 let seen=new Set([shape[0]])
 for(let [x,y] of seen)for(let p of shape)if(Math.abs(p[0]-x)+Math.abs(p[1]-y)===1)seen.add(p)
 if(seen.size!==shape.length)throw Error('Disconnected '+s)
 }
 function solve(i){
 if(i===shapes.length)return board.size===0
 let a=shapes[i]
 for(let j=0;j<4;j++){
 a=a.map(([x,y])=>[y,-x])
 for(let [x,y] of goal){
 let pos=a.map(([u,v])=>loc(u+x-a[0][0],v+y-a[0][1]))
 if(!pos.every(h=>board.has(h)))continue
 pos.forEach(h=>board.delete(h))
 if(solve(i+1))return true
 pos.forEach(h=>board.add(h))
 }
 }
 return false}
 return solve(0)
}

assert.equal(grids.length,60)
assert.equal(joints.length,60)
for(const [i,g] of grids.entries()){
 assert.deepEqual(g.map(t=>fits(g[0],t)),[true,false,false,false], 'Silhouette '+i)
 assert.equal(new Set(g.map(t=>cells(t).length)).size,1)
 const row=bank.AO[2*i+1]
 const solution=[...row[5].matchAll(/<rect x="(\d+)" y="(\d+)"/g)].map(m=>[(+m[1]-26)/19,(+m[2]-6)/19])
 assert.deepEqual(solution,cells(g[0]).map(p=>p.slice(0,2)))
}
for(let i=0;i<60;i++){
 const row=bank.AO[i*2]
 const dots=[...row[6].matchAll(/<circle cx="(\d+)" cy="(\d+)"/g)].map(m=>[+m[1],+m[2]])
 const offset=[[dots[0][0]-48,dots[0][1]-53],[dots[3][0]-252,dots[3][1]-53]]
 const choices=row.slice(1,5).map(fig=>[...fig.matchAll(/rotate\((\d+)\)/g)].map((m,k)=>{
  let [x,y]=offset[k]
  for(let angle=0;angle<Number(m[1]);angle+=90)[x,y]=[-y,x]
  return x===(k===0?21:-21)&&y===0
 }))
 assert.deepEqual(choices,[[true,true],[false,true],[true,false],[false,false]],'Connector '+i)
 const sides=offset.map(([x,y])=>x>0?'right':x<0?'left':y>0?'bottom':'top')
 assert(row[5].includes('A is on the '+sides[0]+' edge'))
 assert(row[5].includes('B is on the '+sides[1]+' edge'))
}
console.log('Checked all 60 silhouette puzzles and 60 connector puzzles.')

