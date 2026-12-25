// Render the two original brand lockups at native resolution for the site and press kit.
function renderBrand(source,paper){
 const canvas=document.createElement('canvas')
 canvas.width=source.naturalWidth
 canvas.height=source.naturalHeight
 const ctx=canvas.getContext('2d')
 ctx.drawImage(source,0,0)
 if(paper)ctx.drawImage(source,1190,480,54,34,1130,480,54,34)
 else ctx.clearRect(1299,479,82,46)
 return canvas.toDataURL('image/png')
}
const brandImages={}
function brandAsset(name){
 if(!brandImages[name])brandImages[name]=new Promise((resolve,reject)=>{
  const img=new Image()
  img.onload=()=>resolve(renderBrand(img,name==='emblem'))
  img.onerror=reject
  img.src=window.localBrand?.[name]||name+'.png'
 })
 return brandImages[name]
}
brandAsset('logo').then(src=>{
 const logo=document.querySelector('.logo')
 logo.src=src
 const symbol=logo.cloneNode(false)
 symbol.alt=''
 symbol.className='logo-symbol'
 logo.parentElement.classList.add('logo-stack')
 logo.before(symbol)
 document.querySelector('link[rel="icon"]').href=src
})
