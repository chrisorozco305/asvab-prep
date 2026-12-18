// Apply reading preferences before the stylesheet paints the first screen.
const readingKey='asvab-reading-v1'
const readingChoices={
 theme:{paper:'Paper',dim:'Dim',night:'Night'},
 size:{normal:'Default',large:'Large',larger:'Larger'}
}
function setReading(name,value,save=true){
 const root=document.documentElement
 if(!root||!Object.hasOwn(readingChoices[name],value))return
 root.dataset[name]=value
 if(save){
  const {theme,size}=root.dataset
  try{localStorage.setItem(readingKey,JSON.stringify({theme,size}))}catch{warn()}
 }
}
{
 let prefs
 try{prefs=JSON.parse(localStorage.getItem(readingKey))}catch{}
 setReading('theme',prefs?.theme||'paper',false)
 setReading('size',prefs?.size||'normal',false)
}
function readingOptions(){
 const options=(name,label)=>`<fieldset><legend>${label}</legend><div>${Object.entries(readingChoices[name]).map(([value,text])=>
  `<label><input type="radio" name="${name}" value="${value}" ${document.documentElement.dataset[name]===value?'checked':''} onchange="setReading(this.name,this.value)">${text}</label>`
 ).join('')}</div></fieldset>`
 dialog('Reading settings',options('theme','Theme')+options('size','Study text size')+
  '<p class="readingSample">A van travels 168 miles in 3 hours. At the same speed, how far will it travel in 5 hours?</p>'+
  btn('Done','modal.close()','primary'))
}
