// Each grid letter identifies one rigid piece. The equal-area alternatives
// have been checked by exhaustive placement of all four rotations per piece.
(() => {
  const grids = [
    ["AAAB./A.BBB/..CCC","###../#####/..###","####./#.#.#/.####","####./#####/..#.#"],
    ["AABB./ACCB./AC.BB","#.##./#####/##.##","####./#.###/##.##","####./#####/#..##"],
    ["AAB../.ABBB/.ACCC/...CC","###../..###/.####/.#.##","####./.####/..###/...##","###../#####/.####/....#"],
    [".AA./AABB/CCB./.CBB",".#../####/####/.###",".##./###./###./####",".###/####/##../.###"],
    ["AAA../.ABBB/.ACB./..CCC","##.../.####/####./..###","###../####./.###./..###","####./.####/.###./...##"],
    [".ABBB/AA.BC/.ADDC/.DDCC",".##.#/##.##/.####/#####",".####/##.##/#.###/.####",".####/##.##/.####/##.##"],
    ["AAA.B/A.BBB/CCCBD/.CDDD","##..#/#####/#####/.####","#####/#.###/.####/.####","###.#/#####/#####/.#.##"],
    ["..AA./BB.AA/B.CCC/BDDC./..DD.","..##./..###/#.###/####./#.##.","..##./.####/#..##/####./#.##.","..##./.####/#.###/###.#/..##."],
    ["AABBB/.A.BC/DAACC/DDD.C","###.#/##.##/#####/###.#","#####/.####/.####/###.#","#####/.####/#####/#.#.#"],
    [".AAB./AA.BB/CDBB./CDDD./CC.D.",".##../##.##/####./#####/##.#.",".###./##.##/#.##./####./##.##",".###./#####/####./####./.#.#."]
  ];
  const tips = [
    "Lay the straight bar across the bottom right. The T sits on it with its stem pointing up. The L extends left across the top and down at the far end.",
    "Fit the small L under the top left corner piece. The stepped piece wraps around the right side, leaving a one-square gap in the middle of the bottom row.",
    "Start with the long L on the left, with its short end pointing left at the top. Fit the next L against its right side, then tuck the five-square piece underneath.",
    "Put the zigzag along the upper left and the five-square piece on the right. The remaining L fills the lower left with its short end pointing down.",
    "Set the longer T at the upper left and the shorter T one row lower on its right. Both stems point down. Fit the L underneath the shorter T.",
    "Place a sideways T on the left with its stem pointing left. The other T runs along the upper right and the zigzag fits at the bottom beside the L. Leave one enclosed square empty.",
    "Put the short L in the upper left and the five-square piece on the right. The T points down on the lower left and the remaining L runs along the bottom with its tip up.",
    "The two zigzags sit at the top and bottom. Point the T down between them and set the L on the left with its short arm at the top.",
    "The bent five-square piece starts at the top left and steps down toward the center. Nest the T in the upper right with its stem down. The L fills the lower left and the sideways T points left on the right edge.",
    "Start with the zigzag at the top left, then set the five-square piece against it on the right. The L fills the lower left and the remaining piece forms a horizontal step down to the right."
  ];
  const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="currentColor">${body}</svg>`;
  const cells = s => s.split('/').flatMap((row,y) => [...row].map((c,x) => [x,y,c]).filter(t => t[2] !== '.'));
  function block(points, cx, cy, scale, angle) {
    const xs = points.map(p=>p[0]), ys = points.map(p=>p[1]);
    const mid = a => (Math.min(...a)+Math.max(...a)+1)/2;
    const path = points.map(([x,y]) => 'M'+x+' '+y+'h1v1h-1z').join('');
    return `<path transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale}) translate(${-mid(xs)} ${-mid(ys)})" d="${path}"/>`;
  }
  function puzzle([s,...others], i) {
    const parts = cells(s);
    const ids = [...new Set(parts.map(p=>p[2]))].sort();
    if(i%2) ids.reverse();
    const width = ids.length === 3 ? 100 : 76;
    const maxSpan = Math.max(...ids.flatMap(c=>[0,1].map(axis=>{
      const coordinates=parts.filter(p=>p[2]===c).map(p=>p[axis])
      return Math.max(...coordinates)-Math.min(...coordinates)+1
    })))
    const scale = Math.min(20,(Math.min(width,94)-12)/maxSpan)
    const diagram = svg(width*ids.length,94,ids.map((c,j)=>block(parts.filter(t=>t[2]===c), width*(j+.5),47,scale,90*((i+3*j+1)%4))).join(''));
    const answers = [s,...others].map(str=>svg(150,108,block(cells(str),75,54,19,0)));
    const solution = svg(150,108,parts.map(([x,y,c])=>`<rect x="${26+x*19}" y="${6+y*19}" width="19" height="19" fill="${['#148061','#a35315','#3755af','#8c408e'][c.charCodeAt(0)-65]}"/>`).join(''));
    const colors = ['green','orange','blue','purple']
    const guide = tips[i] || 'Use the colored solution as a map. From left to right, position the pieces as follows. '+ids.map((id,j)=>{
      const group = parts.filter(p=>p[2]===id)
      const row = Math.min(...group.map(p=>p[1]))-Math.min(...parts.map(p=>p[1]))+1
      const col = Math.min(...group.map(p=>p[0]))-Math.min(...parts.map(p=>p[0]))+1
      const angle = (4-(i+3*j+1)%4)%4
      return `For ${colors[id.charCodeAt(0)-65]}, ${turnText[angle]} and align its top edge to row ${row} and left edge to column ${col}.`
    }).join(' ')
    return ["Which silhouette can you build using every piece once? You may rotate pieces, but cannot flip or overlap them.", ...answers, guide+'<div style="width:160px;margin:10px auto">'+solution+'</div>', diagram];
  }

  // Two asymmetric plates and a rigid bent wire. The two marked edges
  // must face inward to meet the horizontal ends of the wire.
  const plates = [
    "M-21 -21H8L21 -8V21H-21Z",
    "M-21 -21H21V21H-9L-21 9V-21Z",
    "M-21 -21H21V8H9V21H-21Z",
    "M-21 -21H-16V-10H-6V-21H21V21H-21Z",
    "M-21 -21H21V21H16L10 9L4 21H-21Z",
    "M-21 -21H21V21H-21V16H-8V5H-21Z",
    "M-21 -21H21V-16L8 -10L21 -4V21H-21Z",
    "M-21 -21H21V6Q21 21 6 21H-21Z",
    "M-8 -21H21V21H-7L-21 7V-8H-8Z",
    "M-21 -21H6V-7H21V21H-21V14L-9 9L-21 4Z",
    "M-21 -21H-15V-8H-5V-21H21V7L7 21H-21Z"
  ];
  const plate = (id,x,y,turn) => `<path transform="translate(${x} ${y}) rotate(${turn*90})" d="${plates[id]}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
  const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="3.1"/>`;
  const label = (x,y,c) => `<text x="${x}" y="${y+5}" text-anchor="middle" font-family="Arial" font-size="14" font-weight="bold">${c}</text>`;
  const sides = ['right','bottom','left','top'];
  const turnText = ['leave it as shown','turn it 90° clockwise','turn it 180°','turn it 90° counterclockwise'];
  function joint([a,b,r,t,dy],i) {
    const left = (4-r)%4, right = (6-t)%4;
    const marked = (id,x,k,c) => {
      const dx=[1,0,-1,0][k], dy=[0,1,0,-1][k];
      return plate(id,x,53,0)+dot(x+21*dx,53+21*dy)+label(x+34*dx,53+34*dy,c);
    };
    const bends = [`h21v${2*dy}`,`h39v${2*dy}`,`h16v${dy}h30v${dy}`,`h14l34 ${2*dy}`,`h18l13 ${dy}v${dy}`,`h14v${dy}l34 ${dy}`]
    const wire = (x,y) => `<path d="M${x-31} ${y-dy}${bends[i%6]}H${x+31}" fill="none" stroke="currentColor" stroke-width="2.6"/>`+dot(x-31,y-dy)+dot(x+31,y+dy);
    const diagram = svg(300,106,marked(a,48,left,'A')+wire(150,53)+label(119,53-dy-Math.sign(dy)*14,'A')+label(181,53+dy+Math.sign(dy)*14,'B')+marked(b,252,right,'B'));
    const answer = (u,v) => svg(156,100,plate(a,26,50-dy,u)+plate(b,130,50+dy,v)+wire(78,50));
    const altA=(r+1+i%3)%4, altB=(t+1+Math.floor(i/3)%3)%4
    return ["Keep the wire fixed. Which figure joins the matching dots A to A and B to B by rotating the pieces without flipping them?",
      answer(r,t),answer(altA,t),answer(r,altB),answer(altA,altB),
      `A is on the ${sides[left]} edge. To make it face right, ${turnText[r]}. B is on the ${sides[right]} edge. To make it face left, ${turnText[t]}. Track the cutouts as you turn each piece.`+
      '<div style="width:160px;margin:10px auto">'+svg(156,100,'<g color="#148061">'+plate(a,26,50-dy,r)+'</g><g color="#3755af">'+plate(b,130,50+dy,t)+'</g>'+wire(78,50))+'</div>',diagram];
  }
  const joints = [
    [0,2,1,2,14],[2,1,3,1,-16],[1,0,2,3,18],[4,2,0,1,-14],[0,3,3,0,19],
    [3,4,2,2,-17],[2,4,1,3,16],[4,1,2,1,-19],[3,0,1,1,17],[1,3,3,2,-15]
  ];
  // Equal-area silhouettes, screened by enumerating rotations and translations.
  grids.push(
    ["BCCC./BBD../AAD../ADD../.....","####./#.#../###../###../.#...","####./###../###../#.#../..#..","#.##./####./###../###../....."],
    ["ACCC./A..../A..../BDD../BBDD.","####./#..#./#..../###../.###.","####./##.../#..../#.#../####.","#####/#..../#..../###../###.."],
    [".CCC./.A.../.AD../BADD./BBD..","####./.#.../.##../#.##./###..",".###./.##../.#.../####./###..",".###./.##../.##../#.##./###.."],
    ["...D./BDDDC/BBCCC/.AA../.AA..","...#./##.##/#####/.##../.###.","...#./#####/####./###../.##..","...#./#####/#####/###../..#.."],
    ["..D../.DDDC/..BDC/..BAC/..BAA","..##./.####/..###/...##/..###","..#../.####/..###/..###/.##.#","..#../.####/...##/.####/..###"],
    ["....A/BBBAA/..AAD/...CD/..CCD","..#.#/.####/..###/...##/..###","...##/#####/..#.#/...##/..###","....#/#####/..###/..##./..###"],
    ["....A/...AA/..DBB/.DDDB/.CCCB","...##/...##/..###/.##.#/.####","....#/...##/.###./.####/.####","....#/...##/..##./.####/#####"],
    ["..BBB/..CAA/.CCAA/..D../DDD..","..#.#/.####/.####/..#../###..","..###/..###/.###./..#../####.","..#.#/..###/.####/..#.#/###.."],
    ["..AAA/.CCBA/CCBBB/.DD../DDD..","...##/.####/#####/.##../####.",".####/.####/#####/..#../###..",".####/.####/####./.##../###.."],
    ["...../C..A./CCAA./BCAD./BBBDD","...../#..#./#.##./#####/#####","...../#.##./####./###../#####","...../##.#./####./###../#####"],
    [".DDDC/...DC/....C/..BAA/.BBBA",".####/..###/....#/..###/..###",".####/.#.##/....#/..###/..###","####./...##/....#/..###/.####"],
    ["DCC../DCCC./D.BB./..BBA/..BAA","###../#.##./#.##./#.###/..###","###../##.#./####./..###/..###","###../####./#.##./...##/.####"],
    ["..BAC/BBBAC/.DDAC/.DD../.....",".####/#####/.###./.##../.....","..#.#/#####/.####/###../.....","..###/###.#/.####/.##../..#.."],
    ["...../..BB./D.CBB/DDCAB/DDCAA","...../..###/#.#.#/#####/#####","...../#.##./#.###/###.#/#####","...../..###/#.###/#.###/#####"],
    ["A..../AAC../A.C../BBCD./.BDD.","#..../####./#.#../#.##./.###.","#..../###../#..#./####./.###.","##.../###../#.#../#.##./.###."],
    ["AAC../AACC./A..../BBDD./BBDDD","##.../####./#..../#####/#####","###../.###./#..#./####./#####","###../####./#..#./.###./#####"],
    ["DBB../DBBA./DDBA./.C.AA/.CCC.","###../.###./####./##.##/.###.","###../####./####./##.##/.##..","####./####./####./...##/.###."],
    [".BAA./BBDAA/.BDD./CCCDD/.CC..",".####/#####/.###./####./.##..",".###./#.###/####./#####/.##..","####./.####/.###./#####/.##.."],
    [".BAAA/.BBBA/CCC../DC.../DDD..",".#.##/.####/###.#/##.../###..",".####/.##.#/####./##.../###..",".####/.####/.##../##.../####."],
    ["..BAA/.BBAA/....A/.DCCC/.DDCC","..###/.####/...##/.####/..###","..#.#/.####/..#.#/.####/.####","..###/.##.#/..#.#/.####/.####"],
    ["DDCC./.DDCC/.BBB./.AAB./AAAB.","####./.####/.##../.###./#####","####./.####/.###./#.##./####.","####./.####/.###./.####/##.#."],
    ["..BA./..BAA/.DB../.DC../DDCCC","..##./..###/.##../.###./##.##","..##./..###/###../.#.../#####","..##./...##/.###./.##../#####"],
    [".BBAA/..BBA/.DDDC/...CC/.....",".####/..###/.##.#/...##/....#","..###/..###/.####/...##/....#",".####/..###/.####/..#.#/....."],
    ["AABBB/AABCC/.ADC./..DDD/...D.","#.###/#####/.###./.####/...#.","#.###/#####/.####/..###/...#.","#####/##.##/####./..###/...#."],
    ["CCAAB/CCAAB/CDDDB/.DD../.....",".####/#####/#####/.##.#/.....","#####/#####/##.##/.##../..#..","#####/###.#/#####/###../....."],
    ["DDD../DC.../CC.../CBBAA/BBAAA","###../##.../###../##.##/#####","####./##.../##.../#####/###.#","####./##.../##.../#####/.####"],
    ["CCCDD/CB.DD/ABBB./AA.B./.AA..",".####/##.##/####./####./.##..","#####/##.#./#####/##.#./.##..","#.###/##.##/####./##.##/.##.."],
    ["...D./AACD./ACCD./AC.../BBB..","...#./####./.###./##.#./###..","...../#####/####./##.../###..","..##./##.#./####./##.../###.."],
    ["..CB./..CB./..CBB/..AAA/.DDD.","..##./..##./...##/.####/.###.",".###./...#./..###/..###/.###.","..##./..##./.###./..###/.###."],
    ["AA.../A..../B...D/BB.CD/.BCCD","##.../#..../##..#/##..#/.####","#..../#..../#...#/##.##/#####","###../#..../#...#/##.##/.###."],
    ["DDCCC/D.CC./DD.B./..BBB/..AAA","####./#.##./##.#./#.###/..###","#####/#.##./#..#./.####/..###","#####/#.###/##.#./..###/...##"],
    [".AABB/CAAAB/C..../CD.../DD...",".####/####./#..../###../##...",".####/###.#/#...#/##.../##...",".###./#####/#.#../##.../##..."],
    [".B.DD/BBBDC/ABCCC/AAC../A....",".#..#/#####/#####/###../#.#..","##.##/#####/#####/###../.....",".#..#/#####/#####/###.#/#...."],
    ["..BBB/DDAA./D..AA/...CC/..CCC","..###/####./#..##/..##./..###","..###/####./##.##/...##/...##","..###/####./#..##/#...#/..###"],
    ["...../CC.B./CCBBB/DDDAB/DDAAA","#..../##.#./####./#####/#####","...#./##.#./#####/#####/####.","...../##.##/#####/####./#####"],
    ["...../DDDCC/DDCCA/BBBCA/.BAAA","...#./####./#####/#####/.####","...../##.##/#####/#####/#####","..#../#.###/#####/#####/.####"],
    ["CBBAA/CB.A./CC.../DD.../DD...","#####/.#.#./##.../###../##...","#####/#..#./##.../##.../###..","#####/##.#./###../##.../#...."],
    ["..DDD/..DCD/..CCC/.AAA./BBBA.",".####/..##./..###/.###./####.","..###/..###/..#.#/####./####.","..##./..###/..###/####./####."],
    [".CABB/CCAAB/CCD.B/.DD../.DD..",".####/##.##/###.#/.##../.###.",".####/#####/##..#/.###./.##..",".####/#####/###.#/..##./.##.."],
    ["...../CCCA./DDDAA/...BA/...BB","...../####./#####/..#.#/...##","...../##.#./#####/#..##/...##","...../#.##./#####/..###/...##"]
  )
  for(let j=0;j<40;j++){
    const group = Math.floor(j/5)
    const newer = 5+j%5, other = (j*3+group)%10
    const a = group%2 ? other : newer
    const b = group%2 ? newer : other
    joints.push([a,b,(j+group)%4,(j+Math.floor(j/4)+2)%4,(13+(j*3)%7)*(j%2?-1:1)])
  }
  grids.push(
    [".AADD/AA.DD/CA.D./CBBB./C....",".####/##..#/##.#./####./#..#.",".#.##/##.##/##.#./####./#..#.","#####/##.##/##.#./###../#...."],
    ["AAA../ABC../BBCCC/...DD/....D","###../###../.####/.#.##/....#","#.##./###../#####/...##/....#","##.../###../#####/.#.##/....#"],
    ["..AA./...AB/.CCCB/.CDBB/..DDD","..##./..###/.####/.####/..#.#","..##./...##/#####/.##.#/..###","..##./.#.##/.###./.####/..###"],
    [".DD../CD.../CBBB./CBAAA/....A",".#.../##.../####./#####/...##","###../.#.../####./#####/....#",".##../##.#./####./##.##/....#"],
    ["ABBB./AADDD/AC..D/CC..D/C....","#####/.####/##..#/##..#/#....","####./#.###/##..#/##..#/##...","####./#####/##.##/##.../#...."],
    ["...D./..DD./...CC/AABBC/AABCC","...#./..##./#..##/#####/##.##","...#./..###/...##/#####/.####","...#./..##./..###/##.##/#####"],
    [".D.../DDD../AA..C/ABB.C/.BBBC",".#.../###../###.#/###.#/..###",".#.../###../##..#/#.#.#/#####",".#.../###../.#.##/###.#/.####"],
    ["A..../AADD./AAD../BBDDC/BBBCC","#..../#####/###../#####/.####","#..#./####./###../.####/#####","#..../#####/###../#####/##.##"],
    ["AAAC./BACC./B.C../BDD../..D..",".###./####./###../###../..#..","####./###../#.#../###../.##..","####./###../#.##./###../..#.."],
    ["...DC/..DDC/....C/B.AAA/BBA..","...#./..###/....#/#####/###..","...##/..##./...##/#.###/###..","...#./..###/....#/#.###/####."]
  )
  for(let j=0;j<10;j++){
    joints.push([j%2?j:10,j%2?10:j,(j*3+1)%4,(j+2)%4,(15+j%5)*(j%2?-1:1)])
  }
  window.bank.AO = grids.flatMap((g,i)=>[joint(joints[i],i),puzzle(g,i)]);
})();
