const $=s=>document.querySelector(s), menu=$('#menu'),viewer=$('#viewer')
const footerIcons=$('header .icons').cloneNode(true)
$('footer').prepend(footerIcons)
$('#open').onclick=()=>menu.showModal()
menu.onclick=()=>menu.close()
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.x'))viewer.close()}
function view(html){$('#inside').innerHTML=html;viewer.showModal()}
for(const link of document.querySelectorAll('.event-media a:not(.event-reel)')){
 link.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  const image=new Image()
  image.className='event-full'
  image.alt=link.querySelector('img').alt
  image.src=link.href
  $('#inside').replaceChildren(image)
  viewer.showModal()
 })
}
const hero=$('.hero')
hero.onclick=()=>hero.classList.toggle('alt')
let start
hero.ontouchstart=e=>start=e.touches[0]
hero.ontouchend=e=>{let t=e.changedTouches[0];if(Math.abs(t.clientX-start.clientX)>Math.max(50,Math.abs(t.clientY-start.clientY)))hero.click()}
function scrollHeader(){$('header').classList.toggle('solid',scrollY>30)}
window.addEventListener('scroll',scrollHeader);scrollHeader()
const dates=[
 ['2026-12-31','Miami','USA','Palm Tree Club Miami · NYE with FISHER','America/New_York'],
 ['2026-11-12','Toronto','Canada','Future with Rivo','America/Toronto'],
 ['2026-09-17','New York','USA','Gospël','America/New_York'],
 ['2026-09-11','Madrid','Spain','TIFI x F1 X The Coffee Party · Acid Bakehouse','Europe/Madrid'],
 ['2026-09-06','Toronto','Canada','Taraka with Gordo x Drake at Port Lands','America/Toronto'],
 ['2026-08-15','Pointe-Calumet','Canada','Beachclub with Levi','America/Toronto'],
 ['2026-05-23','Montréal','Canada','Palma · Canadian Grand Prix weekend','America/Toronto'],
 ['2025-08-09','Rhodes','Greece','NOR Club · Red Lights with VGS and Mike-T','Europe/Athens']
]
const filters=document.querySelectorAll('.filters button')
const tourDate=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',timeZone:'UTC'})
const localDates=new Map(dates.map(row=>[row[4],new Intl.DateTimeFormat('sv-SE',{timeZone:row[4]})]))
let tourState=''
function renderShows(){
 const now=new Date()
 const area=$('.filters [aria-pressed="true"]').textContent
 const upcoming=[],past=[]
 for(const row of dates){
  const [date,,country,,zone]=row
  const region=['Canada','USA'].includes(country)?'North America':'Europe'
  if(area!=='All'&&area!==region)continue
  const group=date>=localDates.get(zone).format(now)?upcoming:past
  group.push(row)
 }
 const state=area+':'+upcoming.length
 if(state===tourState)return
 tourState=state
 function group(label,rows){
  if(!rows.length)return ''
  return '<div class="tour-group"><h3 class="past">'+label+'</h3>'+rows.map(([iso,city,country,venue])=>{
   const day=tourDate.format(new Date(iso))
   return `<details><summary><b><time datetime="${iso}">${day}</time></b><div><b>${city}</b><span>${country}</span></div><em>Info</em></summary><p>${venue}<br>${day} ${iso.slice(0,4)} · ${city}, ${country}</p></details>`
  }).join('')+'</div>'
 }
 $('#shows').innerHTML=group('Upcoming shows',upcoming.reverse())+group('Past shows',past)
}
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',x===b))
 renderShows()
})
renderShows()
setInterval(renderShows,60000)
document.addEventListener('visibilitychange',renderShows)
const releases=[
['All I Need','TIFI & Singhara',1858945565,'track/5yh1aT2FLapFm70els0F3E','B0G59RYKMQ'],
['Fall For You','TIFI',1824421066,'track/1NZrLNZP6KmPnpEjcI7089','B0FGDWK7B3'],
['Shine Your Light','TIFI',1781541370,'track/4uuwvLnA3QSQNZdW9jec6N','B0DNXZ521X'],
['Up At Night','TIFI',1777424663,'track/2ePBw2xjNlssuf4ayHk9Fg','B0DLPB5MHQ'],
['All My Love','TIFI',1728236007,'track/2wMUaGVTJg1lbhuGo7mnA6','B0CTG7W93M'],
['Catch Your Breath','TIFI feat. Maybemahri',1694183710,'album/6gkScMIcgLMApDDeqvd4ej']]
const link=(url,name)=>`<a target="_blank" rel="noreferrer" href="${url}">${name}</a>`
const library=releases.map(([name,artist,id,spot,amazon])=>({name,artist,id,spot,amazon}))
let music=library
let selected=music[0].spot
const spotifyHost=$('#spotifyPlayer')
const envelopes=["0210641632631210021063162262020002016326246212002105515425412100210641632631210021063162262020002026336245455512105515426464641210641632630210021063162262020012036245255122002105515426412100210641632630210021073062262020012046245255555510006415416463631bc78dc77eb55ea33f937f874f834f646f787f768f648f449f47ae64bd44cd34cd77da75ea33f922f927f773f724f625f557f658f569f42ae26be64bd37cc31ca66db76e944f967f857f976f766f658f779f76af56ae55ad57bd76dc55db55ca56da77e823f833f756f866f647f647f469f659e56ae53bd47cd74dc36db43d836d863e821f712f646f755f516f317d259d54ad31bd11bc16cc63db31ea10111621611620000010451551541100011154153163636311006316316263621c766e876f755f635e568f758f569f67ad57ad65bc54cc44db57eb76ea56f955e966e766f645f657f568f658f549e34ac56bd65cc57cc44db57ea65e856e854d676f867f646f657e468f759e55ae55bb67bc76cb55db55ea57ea75f954f854e666f767f557f548f469f66ae43bd75bc67cb76db47da54ea57e965f746e745e545e526d317c218b248b428a2088108714864186107400730473416311620251324322420240033033332341032002213213123132310111311312222221111221221211111111131131121111111113113113111100101212212100100111211210210110011021121121011001112112112111210211121112111210121112112211221122113211321132103101421141004111411141124102410341134114410430043015411530053005211631172117212721372146114710561166216611751176118611851184018411a411a312a314a215a216a207a107811892188109800a702a721a611a501a412b412b324b315c326c317b228b217a66ab55ba44ca66ca46d965e844e844d786d757f657f547f568e659d45ad55aa76bc76ca55cb55e956e954e834f854e786e868e568e548e569e65ac46ab55a977ba65c956d954d856e864f745f654c676d668e558e559e67ad65bc56cc56cb76c965da45d954f957f764f745f6553585365655644454246436545564446b946ca66c845d865e846f866d535e667c678d659d449d44ad46bd65cb55db65cb97c867d745e744f756f767d536e657d788d759d44ac32ab35ab53ba32b921c866d867d844e733e656f767e557e578c569d65ad54ad44bd56cc65db55da54da76d766e733f745f756f667e438e448c56ad65ad45bd34cc56db65da55e955d866e866e744f657f757f758e549e459b56ad65bc55cc56cc57db65ea55e944d766e865e555f646f568f658d459e6643674376564634653357336526452555d786e755e646f537f468f649e44ad55ab67bc66cc44db44eb36ea64f944f844f766f656f536f438f569e55ae43ae33bc66cc65db43da23ea26f964f833f733e676f656f537f438f369e64ae42bd21ba46cb63db32ea11f917f862f722f614e546f646f517f319e26ae64bd41bd10cb15db62ea23e921e706f762f624f515d447f647f419f20ae26be63bd31cc10db06eb62ea20f900f826f863f614f506f458f649f41ae20ae16bd63cc30db10db06ea62f923f811f746f754f636f41000000000", "00000000bb33cc22da34ec67fb44f958f855d667f648f559e56ad44ae25be56ce44cc55cc22db45db45fb65f967f846f746e568f538f439e45ae45ad34ae36dc56cc33dd67da22d924ea66f945f735f879c5a9f67ae339e45be45bd23bd35dc45dc66cb57ca67d856d878d667c447c469a778a479846975786458458854587546356643353346477544453464357467578684346334634674566333533352345375545664445346656743454346434645763325323532353345334533363346233523352234124644541243225322523353235322532252125212522152115222411241133113322321131112111211121112111210011001001101011128524f825e779f647e669f56ad47bf46bb67cd35cd46cc46db55db34ea33f933f876f835f548f538f66ae46ae35be57cb88cc45cc33cb33ca35ea55fa35fa67f856f647e527e359f67ad33ae35cd66ba78cc34cc34da33da13e957e867f746f767f669e438e349f68be34be23bd35cb77db58eb67ea33ea56f845f746f767f548f449e45af56ae47cf44be24ce65dc55dc33db23ea56fa66f835f747f779f638f45af46be44bf34be34ce34dd33dc45dc67eb55fa44fa77f746f748f659f57af229f21af10bf00ce02de10dd00db11eb02fa11f903f967f716f517f408f309f22af21be10ce11ce02dd10ec00fb00fb12f912f804f867f517f418f309f20ae12ae21be00ce00dd02dc10eb10ea01f913f814f705f768f418f419e20ae10ac12ac21ab00b911b802b710a600a402931383147205644641143114200320031013110310021003111311021012101211211122112333210111101100110011011111111111111111111010001000001101100002322111110101000100011010010000000000001011000000000001111111112222100100100000000001011010000000000011011000000000001001000002222100100110001000000010010110001000011011000000000001101000002222100100100000000000010010000000000011000000000000001001000002222100100100000000000010010000000000011010000000000001001000003333100100101000100010011111210121012112211321033113311431154125424754575338611d936e936f978e624e647f548e57af45ac85ae45bd46bd45cc45cc46db55eb23e977f835f857e746f527f559f559f33bc57cd34bd33bc23cb34cb47dc66ea33f954f935e746e537e428f449f45ae44aa78bd45bc23cb34dc56da33ea22fa46fa76f747f657e538e429e45af33af22bb56cf46cc56cc45db45ea45e957fa78e8320000000000000000", "00000000000000001101000000000011111111111000000000000000000001111100000000000000000000000001111111111100001110000000000001111111111111111111100000000001111111100100001111111000000001111111111111101111111111100000111111110000110111111111000000122455555555566996666b5443345577987ca7b5577538c7766997567776657d79a7a86435b5b65668b6456556343a77d579456776a74545b32211111555666556665432ba88886666897575666554344667765777776667787887643444345776666566546665677544566545554444432221111111111111111111110111145bc35d855f765f43ad47cb83f634f458e63bc46e973f826f37ad75da43f755f647e34bc74d824f567f769d44ca45f933f447e65ad44e956f655f633255cb1100000000000016815834433a6c9e63bb35e873f637f36ac54da44e765f549e46cb54e835f678e86ae23da54f944f448e65bc44025513522642255db24f744f647f35cc54e942f535f44ae24db43f744f459f66bc32ea34f676f449e34db43f834f546f43bd35d953f646f569d53cc3302320210011000011100010000000011111111100000011111111100000011111111111001011111111110000011111111111110011111111111000012234555555456666666664344334547667877634676537777767766667776678777776534666666666754665653336766424456776555543322111213555555555555321d544445555554433333333333332322233322222222222122222222222227832a622b323c226a239812b532b425a69788795938272432111110120254e835f458e64bc43e866f775e439d45db43e756f767e54bc57d973f735f459e45ca45f864f438f57bc94d923f555f629d35da73e935f467e55bc530354f61000000000000117716626436ba7da43e635f568e53cb45e853f636f45ac44d956f764f438e48bb84e933f656f649d33da63e824136414513440354f636f34ae54db35f754f538f34bc44e923f645f549e45eb65f733f547f56bd35ea43f745f44ae33db42f835f447f34bd66f953f743046336411160374c545c448a54a725b644b336b338843a725b554a536a359742a743b645a56782696429653a356944773285339454923674475328412122012100000000000000000000000000000000000000"]
let spotifyAPI, controller, requested, fallbackTimer, pulseTimer, lastUpdate=0
const glow=document.createElement('div')
glow.className='sound-glow'
document.body.prepend(glow)
function silence(){
 clearInterval(pulseTimer)
 glow.classList.remove('lit')
}
function updateGlow(data){
 silence()
 if(data.isPaused||data.isBuffering||!Number.isFinite(data.position))return
 const levels=envelopes[library.findIndex(s=>s.spot===selected)]
 lastUpdate=performance.now()
 glow.classList.add('lit')
 function draw(){
  const elapsed=performance.now()-lastUpdate
  const ms=data.position+elapsed
  if(elapsed>4800||(data.duration&&ms>=data.duration))return silence()
  const bass=levels?parseInt(levels[Math.floor(ms/125)]||'6',16)/15:.5+.35*Math.sin(ms/400)
  glow.style.setProperty('--bass',bass)
  glow.style.setProperty('--drift',Math.sin(ms/3500)*6+'%')
 }
 pulseTimer=setInterval(draw,100)
 draw()
}
function mountSpotify(track){
 silence()
 clearTimeout(fallbackTimer)
 controller?.destroy?.()
 controller=null
 const key=requested=track.spot
 function fallback(){
  if(key!==requested)return
  const frame=document.createElement('iframe')
  frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write'
  frame.title='Spotify · '+track.name
  frame.src='https://open.spotify.com/embed/'+key+'?theme=0'
  spotifyHost.replaceChildren(frame)
 }
 if(!spotifyAPI){
  fallbackTimer=setTimeout(fallback,2500)
  return
 }
 const mount=document.createElement('div')
 spotifyHost.replaceChildren(mount)
 try{
  spotifyAPI.createController(mount,{uri:'spotify:'+key.replace('/',':'),theme:'dark',width:'100%',height:352},api=>{
   if(key!==requested)return
   controller=api
   const frame=spotifyHost.querySelector('iframe')
   if(frame)frame.title='Spotify · '+track.name
   api.addListener('playback_update',e=>{
    if(controller===api)updateGlow(e.data)
   })
  })
 }catch{fallback()}
}
window.onSpotifyIframeApiReady=api=>{
 spotifyAPI=api
 if(!spotifyHost.querySelector('iframe'))mountSpotify(music.find(t=>t.spot===selected)||music[0])
}
const sdk=document.createElement('script')
sdk.src='https://open.spotify.com/embed/iframe-api/v1'
sdk.async=true
document.head.append(sdk)
function showSpotify(track){
 selected=track.spot
 if(requested!==selected)mountSpotify(track)
 for(const btn of document.querySelectorAll('#picks .choose')){
  btn.setAttribute('aria-pressed',String(btn.dataset.track===selected))
 }
}
function renderMusic(){
 const tracks=music.slice(0,3)
 const cards=tracks.map(track=>{
  const known=library.find(item=>item.spot===track.spot)
  const {artist,id,amazon}=known||track
  const card=document.createElement('article')
  card.innerHTML='<button><img></button><div><h3></h3><div class="artist"></div><div class="links"></div></div>'
  const pic=card.querySelector('img')
  if(id||track.cover)pic.src=id?id+'.jpg':track.cover
  else brandAsset('emblem').then(url=>pic.src=url)
  pic.alt=track.name+' cover'
  pic.onerror=()=>{pic.onerror=null;brandAsset('emblem').then(url=>pic.src=url)}
  card.querySelector('h3').textContent=track.name
  card.querySelector('.artist').textContent=artist
  card.querySelector('.links').innerHTML=link('https://open.spotify.com/'+track.spot,'Spotify')+(id?link('https://music.apple.com/us/album/'+id,'Apple Music'):'')
  const btn=card.querySelector('button')
  btn.setAttribute('aria-label','View '+track.name)
  const details=card.lastElementChild.innerHTML
  const choice=document.createElement('button')
  choice.className='choose'
  choice.dataset.track=track.spot
  choice.setAttribute('aria-label','Select '+track.name)
  choice.onclick=()=>showSpotify(track)
  const info=card.lastElementChild
  info.querySelector('.links').remove()
  choice.append(...info.childNodes)
  info.replaceWith(choice)
  btn.onclick=()=>view(pic.outerHTML+details+(amazon?link('https://music.amazon.com/albums/'+amazon,'Amazon Music'):'')+(id===1858945565?link('https://www.youtube.com/watch?v=po7hz7Y3Ky0','YouTube'):id===1824421066?link('https://www.deezer.com/track/3441779241','Deezer'):''))
  return card
 })
 $('#picks').replaceChildren(...cards)
 showSpotify(tracks.find(x=>x.spot===selected)||tracks[0])
}
renderMusic()
let musicCheck=0
async function refreshMusic(){
 if(document.hidden||Date.now()-musicCheck<60000)return
 musicCheck=Date.now()
 try{
  const response=await fetch('/api/music',{cache:'no-store'})
  if(!response.ok)return
  const {latest}=await response.json()
  if(!Array.isArray(latest)||latest.length<3)return
  if(!latest.every(t=>/^(album|track)\/[a-zA-Z0-9]{22}$/.test(t.spot)))return
  if(JSON.stringify(latest)===JSON.stringify(music))return
  music=latest
  renderMusic()
 }catch{}
}
if(location.protocol!=='file:'){
 refreshMusic()
 setInterval(refreshMusic,900000)
 document.addEventListener('visibilitychange',refreshMusic)
}
$('#platforms').innerHTML=['Spotify','Apple Music','YouTube'].map(name=>link($('.icons [aria-label="'+name+'"]').href,name)).join('')+link('https://www.beatport.com/artist/tifi/1151920','Beatport')
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noreferrer'})
const tiles=$('.tiles')
const pinned='DdCjU_GKEn3'
const montreal={code:'DcMcf1xnTqS',kind:'Carousel',caption:'TIFI at Beachclub Montréal',image:'ig-DcMcf1xnTqS.jpg'}
const clips=new Set([pinned,montreal.code,'DhLlerwCvDz','DdE7cETCe85'])
// A narrow desktop window still requires hover for Socials.
const touchOnly=matchMedia('(pointer: coarse) and (hover: none) and (any-hover: none)')
const mobile=matchMedia('(max-width: 639px), (hover: none), (pointer: coarse)')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const playback=new Map()
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const control=playback.get(entry.target)
  if(!control)continue
  control.visible=entry.isIntersecting&&entry.intersectionRatio>=0.55
  if(!control.visible)control.dismissed=false
  control.sync()
 }
},{threshold:[0,0.55,1],rootMargin:'-64px 0px 0px 0px'})
function syncPreviews(){
 for(const [target,control] of playback){
  if(!target.isConnected){
   control.stop()
   observer.unobserve(target)
   playback.delete(target)
  }else control.sync()
 }
}
function bindPreview(card,target,start,stop,social=false){
 let delay=0,finish=0
 function cancelTimedPreview(){
  clearTimeout(delay);clearTimeout(finish)
  delay=finish=0
 }
 const state={visible:false,hover:false,focus:false,dismissed:false,stop(){cancelTimedPreview();stop()},
  sync(){
   const scrollPreview=social?touchOnly.matches&&navigator.maxTouchPoints>0:mobile.matches
   const auto=scrollPreview&&!reduced.matches&&state.visible
   if(document.hidden||menu.open||viewer.open||state.dismissed)return state.stop()
   if(state.hover||(!social&&state.focus)){
    cancelTimedPreview()
    return start()
   }
   if(!auto)return state.stop()
   // Let the artwork show before and after each mobile preview.
   if(delay||finish)return
   delay=setTimeout(()=>{
    delay=0
    start()
    finish=setTimeout(()=>{state.dismissed=true;state.stop()},5000)
   },social?0:1000)
  }
 }
 playback.set(target,state)
 observer.observe(target)
 card.onpointerenter=e=>{
  if(e.pointerType==='touch')return
  state.hover=true;state.dismissed=false;state.sync()
 }
 card.onpointerleave=()=>{state.hover=false;state.sync()}
 card.onfocus=()=>{state.focus=card.matches(':focus-visible');state.dismissed=false;state.sync()}
 card.onblur=()=>{state.focus=false;state.sync()}
 card.onkeydown=e=>{if(e.key==='Escape'){state.dismissed=true;state.stop()}}
 card.onclick=state.stop
}
for(const query of [mobile,touchOnly,reduced])query.addEventListener('change',syncPreviews)
document.addEventListener('visibilitychange',syncPreviews)
window.addEventListener('pageshow',syncPreviews)
document.addEventListener('touchend',syncPreviews,{passive:true})
const dialogWatcher=new MutationObserver(syncPreviews)
for(const dialog of [menu,viewer])dialogWatcher.observe(dialog,{attributes:true,attributeFilter:['open']})
function preview(a,code,container,social=false){
 const v=document.createElement('video')
 v.loop=true;v.muted=true;v.defaultMuted=true;v.playsInline=true
 v.preload='none';v.src=code+'.mp4'
 if(!social&&v.src.startsWith('http'))v.src+=code==='oxTQGdUesFo'?'?v=capri-hd1':'?v=anguilla-hd1'
 v.setAttribute('aria-hidden','true')
 if(!social)v.poster=container.querySelector('img').src
 container.append(v)
 let active=false
 function stop(){
  active=false
  a.classList.remove('playing')
  v.pause()
  if(v.readyState)v.currentTime=0
 }
 function start(){
  if(active)return
  active=true
  v.play().catch(()=>{if(v.paused)stop()})
 }
 v.onplaying=()=>{if(active)a.classList.add('playing');else stop()}
 bindPreview(a,container,start,stop,social)
 v.onerror=stop
}
const recap=$('.event-reel')
preview(recap,'madrid-race-weekend',recap,true)
recap.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 playback.get(recap).dismissed=true
 const film=document.createElement('video')
 film.className='event-full'
 film.src=recap.href
 film.poster=recap.querySelector('img').src
 film.controls=true
 film.playsInline=true
 film.setAttribute('aria-label','TIFI x F1 X The Coffee Party in Madrid')
 $('#inside').replaceChildren(film)
 viewer.addEventListener('close',()=>{film.pause();film.remove()},{once:true})
 viewer.showModal()
 film.play().catch(()=>{})
})
function displayPosts(posts){
 const featured=posts.find(p=>p.code===pinned)||initialPosts.find(p=>p.code===pinned)
 const excluded=new Set([pinned,montreal.code,'DhOSutknVkU'])
 const ordered=[featured,montreal,...posts.filter(p=>!excluded.has(p.code)).slice(0,4)]
 if(ordered.every((p,i)=>tiles.children[i]?.dataset.code===p.code))return
 const items=ordered.map(post=>{
  const a=document.createElement('a'),pic=new Image(),tag=document.createElement('span')
  a.dataset.code=post.code
  a.href='https://www.instagram.com/'+(post.kind==='Video'?'reel':'p')+'/'+post.code+'/'
  a.target='_blank';a.rel='noreferrer'
  pic.src=post.image;pic.alt=post.caption||'TIFI on Instagram'
  tag.className='type';tag.setAttribute('aria-hidden','true')
  tag.innerHTML='<svg viewBox="0 0 24 24">'+(post.kind==='Video'?'<path fill="white" d="M6 4v16l14-8z"/>':'<rect x="3" y="7" width="14" height="14" rx="3"/><path d="M7 3h11q3 0 3 3v11"/>')+'</svg>'
  a.append(pic)
  if(clips.has(post.code))preview(a,post.code,a,true)
  if(post.kind!=='Photo')a.append(tag)
  if(post.code===pinned)a.className='pinned'
  return a
 })
 tiles.replaceChildren(...items)
 syncPreviews()
}
displayPosts(initialPosts)
let lastCheck=0
async function refreshFeed(){
 if(document.hidden||Date.now()-lastCheck<60000)return
 lastCheck=Date.now()
 try{
  const response=await fetch('/api/social',{cache:'no-store'})
  if(!response.ok)return
  const {posts}=await response.json()
  if(posts.length!==6||!posts.every(p=>/^[-_a-zA-Z0-9]{8,18}$/.test(p.code)&&p.image==='/social/'+p.code+'.jpg'))return
  await Promise.all(posts.map(p=>{const img=new Image();img.src=p.image;return img.decode()}))
  displayPosts(posts)
 }catch{}
}
if(location.protocol!=='file:'){
 refreshFeed()
 setInterval(refreshFeed,900000)
 document.addEventListener('visibilitychange',refreshFeed)
}


const localCovers=new Set(['45gxNbXWguI','nwXkHEbh4n4','oxTQGdUesFo','ouWEw75SAso','ArdzKHcUeWM','8h44GTyrh8Q'])
let catalog=savedSets, lastSetCheck=0
const filmedSets=new Set(['45gxNbXWguI','oxTQGdUesFo'])
const coffeeId='ArdzKHcUeWM'
function setPreview(card,id){
 const frame=card.querySelector('.still')
 if(filmedSets.has(id))return preview(card,id,frame)
 const board=new Image()
 board.alt=''
 board.className='set-board'
 const src=id===coffeeId?'coffee-preview.jpg':'/api/preview/'+id
 let running=false,loaded=false,timer=0
 function start(){
  if(running)return
  running=true
  if(loaded)play()
  else board.src=src
 }
 function play(){
  if(!running||timer)return
  let n=0
  function advance(){
   if(!card.isConnected||document.hidden){stop();return}
   board.style.setProperty('--x',-(n%3)*100+'%')
   board.style.setProperty('--y',-Math.floor(n/3)*100+'%')
   n=(n+1)%9
  }
  frame.classList.add('watching')
  advance()
  timer=setInterval(advance,540)
 }
 function stop(){
  running=false
  clearInterval(timer)
  timer=0
  frame.classList.remove('watching')
 }
 board.onload=()=>{
  if(board.naturalWidth!==960||board.naturalHeight!==540)return
  loaded=true
  frame.append(board)
  play()
 }
 board.onerror=stop
 bindPreview(card,frame,start,stop)
}
function showSets(){
 const coffee=catalog.find(x=>x.id===coffeeId)||savedSets.find(x=>x.id===coffeeId)
 const picks=[...catalog].filter(x=>x.id!=='nwXkHEbh4n4'&&x.id!==coffeeId).sort((a,b)=>b.time-a.time).slice(0,2)
 picks.splice(1,0,coffee)
 if(picks.every(({id,title},i)=>$('#videos').children[i]?.href.endsWith('='+id)&&$('#videos').children[i]?.textContent===title))return
 const cards=picks.map(({id,title})=>{
  const card=document.createElement('a')
  card.href='https://www.youtube.com/watch?v='+id
  card.target='_blank'
  card.rel='noreferrer'
  card.innerHTML='<div class="still"><img alt=""></div><div><span></span></div>'
  const pic=card.querySelector('img')
  pic.src=localCovers.has(id)?id+'.jpg':'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'
  if(localCovers.has(id)&&pic.src.startsWith('http'))pic.src+='?v=yt-cover1'
  pic.onerror=()=>{
   pic.onerror=null
   pic.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'
  }
  setPreview(card,id)
  card.querySelector('span').textContent=title
  return card
 })
 $('#videos').replaceChildren(...cards)
 syncPreviews()
}
showSets()
async function updateSets(){
 if(document.hidden||Date.now()-lastSetCheck<60000)return
 lastSetCheck=Date.now()
 try{
  const result=await fetch('/api/sets',{cache:'no-store'})
  if(!result.ok)return
  const {sets}=await result.json()
  if(sets?.length>=3&&sets.every(x=>/^[\w-]{11}$/.test(x.id))&&JSON.stringify(sets)!==JSON.stringify(catalog)){
   catalog=sets
   showSets()
  }
 }catch{}
}
if(location.protocol!=='file:'){
 updateSets()
 setInterval(updateSets,900000)
 document.addEventListener('visibilitychange',updateSets)
}

// Motion is decorative. Content and navigation work without it.
const finePointer=matchMedia('(hover:hover) and (pointer:fine)')
function resetPortrait(){
 hero.style.removeProperty('--mx')
 hero.style.removeProperty('--my')
}
hero.addEventListener('pointermove',e=>{
 if(!finePointer.matches||reduced.matches||e.pointerType==='touch')return
 const b=hero.getBoundingClientRect()
 hero.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5)*-2+'%')
 hero.style.setProperty('--my',((e.clientY-b.top)/b.height-.5)*-2+'%')
})
hero.addEventListener('pointerleave',resetPortrait)
let scrollFrame=0
function shiftPortrait(){
 scrollFrame=0
 if(!reduced.matches)hero.style.setProperty('--scroll',Math.min(60,Math.max(0,scrollY*.095))+'px')
}
window.addEventListener('scroll',()=>{
 if(!scrollFrame)scrollFrame=requestAnimationFrame(shiftPortrait)
},{passive:true})
shiftPortrait()
for(const button of document.querySelectorAll('.icons a,.round,.submission a,.sticky a,.filters button')){
 button.classList.add('magnet')
 button.addEventListener('pointermove',e=>{
  if(reduced.matches||!finePointer.matches||e.pointerType==='touch')return
  const b=button.getBoundingClientRect()
  const pull=n=>Math.max(-5,Math.min(5,n*.24))
  button.style.translate=pull(e.clientX-b.left-b.width/2)+'px '+pull(e.clientY-b.top-b.height/2)+'px'
 })
 const reset=()=>button.style.removeProperty('translate')
 for(const name of ['pointerleave','pointercancel','click','blur'])button.addEventListener(name,reset)
}
if(!reduced.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const item=entry.target
   reveal.unobserve(item)
   if(!reduced.matches&&entry.boundingClientRect.top>0){
    const delay=item.matches('.tiles a,#videos a,#picks article,details')?Array.from(item.parentElement.children).indexOf(item)*55:0
    item.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:660,delay,easing:'cubic-bezier(.18,.75,.23,1)',fill:'backwards'})
   }
  }
 },{rootMargin:'0px 0px -3% 0px'})
 const watch=()=>document.querySelectorAll('section.wrap>h2,section.wrap>.row,.line,.tiles a,#videos a,#picks article,#shows details,#spotifyPlayer,.filters').forEach(el=>{
  if(el.dataset.reveal)return
  el.dataset.reveal='1'
  reveal.observe(el)
 })
 watch()
 const updates=new MutationObserver(watch)
 for(const id of ['.tiles','#picks','#videos'])updates.observe($(id),{childList:true})
}
// Sample only the T from the cleaned lockup. Erase each small patch as its
// particles lift away, keeping the untouched edge sharp at device resolution.
function dissolveMark(curtain,logo,finish){
 const w=Math.round(Math.min(470,Math.max(228,innerWidth*.32))*.9)
 const scale=Math.min(2,devicePixelRatio||1)
 const mask=document.createElement('canvas')
 mask.width=Math.round(w*scale)
 mask.height=Math.round(mask.width*.56*logo.naturalHeight/logo.naturalWidth)
 const ink=mask.getContext('2d')
 ink.drawImage(logo,mask.width*.22,0,mask.width*.56,mask.height)
 ink.globalCompositeOperation='source-in'
 ink.fillStyle='white'
 ink.fillRect(0,0,mask.width,mask.height)
 const pixels=ink.getImageData(0,0,mask.width,mask.height).data
 const canvas=document.createElement('canvas')
 canvas.width=mask.width*2
 canvas.height=mask.width
 const ctx=canvas.getContext('2d')
 ctx.scale(scale,scale)
 ctx.translate(w*.5,(w-mask.height/scale)/2)
 ctx.fillStyle='white'
 const dust=[]
 const step=Math.max(2,Math.round(w*scale/150))
 for(let y=0;y<mask.height;y+=step){
  for(let x=0;x<mask.width;x+=step){
   const alpha=pixels[4*(y*mask.width+x)+3]/255
   if(alpha<.1)continue
   const u=x/mask.width,v=y/mask.height
   const noise=.042*Math.sin(v*12+u*9)+.11*Math.random()
   dust.push({x,y,alpha,at:560+690*(1-u+.11*v+noise),
    dx:w*(.08+.37*Math.random()),dy:w*(Math.random()*.32-.28),
    size:step/scale*(.35+.8*Math.random()),life:400+Math.random()*350})
  }
 }
 dust.sort((a,b)=>a.at-b.at)
 curtain.append(canvas)
 const start=performance.now()
 let released=0
 function draw(now){
  if(!curtain.isConnected)return
  // Keep the entrance brisk and stretch only the particle dissolve.
  const elapsed=now-start
  const t=elapsed<=560?elapsed:560+(elapsed-560)/1.4
  if(t>=2100||reduced.matches)return finish()
  while(released<dust.length&&dust[released].at<=t){
   const p=dust[released++]
   ink.clearRect(p.x,p.y,step,step)
  }
  ctx.clearRect(-w,-w,w*3,w*2)
  ctx.globalAlpha=Math.max(0,Math.min(1,(1400-t)/160))
  ctx.drawImage(mask,0,0,w,mask.height/scale)
  for(let i=0;i<released;i++){
   const p=dust[i],a=(t-p.at)/p.life
   if(a>=1)continue
   const s=p.size*(1-a*.85)
   ctx.globalAlpha=.72*p.alpha*(1-a*a)
   ctx.fillRect(p.x/scale+p.dx*a*(.5+.5*a),p.y/scale+p.dy*a-0.06*w*a*a,s,s)
  }
  requestAnimationFrame(draw)
 }
 curtain.classList.add('dissolving')
 draw(start)
}

function intro(){
 if(reduced.matches||(location.hash&&location.hash!=='#home')||scrollY>15)return
 const curtain=document.createElement('div')
 curtain.className='intro'
 curtain.setAttribute('aria-hidden','true')
 document.body.append(curtain)
 function finish(){
  curtain.remove()
  for(const event of ['pointerdown','wheel','keydown','scroll'])window.removeEventListener(event,finish)
 }
 for(const event of ['pointerdown','wheel','keydown','scroll'])window.addEventListener(event,finish,{once:true,passive:true})
 setTimeout(finish,3700)
 brandAsset('logo').then(src=>{
  if(!curtain.isConnected)return
  const symbol=new Image()
  symbol.src=src
  symbol.alt=''
  return symbol.decode().then(()=>{
   if(curtain.isConnected)dissolveMark(curtain,symbol,finish)
  })
 }).catch(finish)
}
intro()

const exposure=document.createElement('span')
exposure.className='exposure'
exposure.setAttribute('aria-hidden','true')
for(const photo of hero.querySelectorAll('img')){
 const layer=photo.cloneNode(false)
 layer.alt=''
 exposure.append(layer)
}
hero.append(exposure)
let releaseTrail
function trail(x,y,hold=180){
 if(reduced.matches)return
 hero.style.setProperty('--trail-x',x+'%')
 hero.style.setProperty('--trail-y',y+'%')
 hero.classList.add('trail')
 clearTimeout(releaseTrail)
 releaseTrail=setTimeout(()=>hero.classList.remove('trail'),hold)
}
hero.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||!finePointer.matches)return
 const b=hero.getBoundingClientRect()
 trail(5+8*(1-(e.clientX-b.left)/b.width),3*((e.clientY-b.top)/b.height-.5))
})
hero.addEventListener('click',()=>trail(hero.clientWidth<640?15:11,-1,840))
if(!location.hash||location.hash==='#home'){
 setTimeout(()=>{if(scrollY<30)trail(hero.clientWidth<640?14:10,-1,650)},1100)
}
