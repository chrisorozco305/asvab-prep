// Run node build.cjs to refresh the portable offline app.
const fs = require('node:fs')
const read = name => fs.readFileSync(name,'utf8')
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="style\.css(?:\?[^"]+)?">/,()=>'<style>'+read('style.css')+'</style>')
  .replace(/<script src="([\w.-]+)(?:\?[^"]+)?"><\/script>/g,(_,name)=>'<script>'+read(name)+'</script>')
  .replaceAll('buddy.svg','data:image/svg+xml;base64,'+fs.readFileSync('buddy.svg').toString('base64'))
fs.writeFileSync('ASVAB Prep.html',html)
