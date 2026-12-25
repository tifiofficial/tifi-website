import {parse,parseSets,spotifyMusic,boardUrl} from '../../../feed.mjs'
import saved from '../../../fallback.json'
const now=()=>Date.now()
const cache={'Cache-Control':'public, max-age=0, s-maxage=900, stale-while-revalidate=86400'}
async function get(url){
 const res=await fetch(url,{redirect:'error',next:{revalidate:900},signal:AbortSignal.timeout(8500)})
 if(!res.ok)throw Error('Provider status '+res.status)
 return res
}
async function images(url){
 const res=await get(url)
 if(!res.headers.get('content-type')?.startsWith('image/jpeg'))return new Response(null,{status:415})
 const data=await res.arrayBuffer()
 if(data.byteLength>3000000)return new Response(null,{status:413})
 return new Response(data,{headers:{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=3600,s-maxage=86400'}})
}
async function profile(){
 return parse(await (await get('https://www.instagram.com/tifiofc/embed/')).text())
}
async function sets(){
 return parseSets(await (await get('https://www.youtube.com/feeds/videos.xml?channel_id=UCoqKSHTk_TJ3Re6zG0aFpuw')).text(),saved.sets)
}
export async function GET(request,context){
 const {path}=await context.params
 const [feed,key]=path
 const ok=data=>Response.json({...data,updated:now()},{headers:cache})
 const missing=()=>new Response(null,{status:404})
 try{
  if(path.length===1){
   if(feed==='music')return ok(spotifyMusic(await (await get('https://open.spotify.com/artist/4L8fJ5OPgCKDm19iNjVk7U')).text()))
   if(feed==='sets')return ok({sets:await sets()})
   if(feed==='social'){
    const posts=await profile()
    if(posts.length!==6)throw Error('Incomplete posts')
    return ok({posts:posts.map(p=>({...p,image:'/social/'+p.code+'.jpg'}))})
   }
  }
  if(path.length===2&&feed==='image'&&/^[-_a-zA-Z0-9]{8,18}\.jpg$/.test(key)){
   const item=(await profile()).find(p=>p.code+'.jpg'===key)
   if(item)return await images(item.image)
  }
  if(path.length===2&&feed==='preview'&&/^[\w-]{11}$/.test(key)&&(await sets()).some(s=>s.id===key)){
   const url=boardUrl(await (await get('https://www.youtube.com/watch?v='+key)).text(),key)
   if(url)return await images(url)
  }
  return missing()
 }catch{
  if(path.length===1&&saved[feed]&&Object.hasOwn(saved,feed))return Response.json({[feed==='music'?'latest':feed==='social'?'posts':'sets']:saved[feed],fallback:true},{headers:{'Cache-Control':'public,s-maxage=120'}})
  return new Response(null,{status:503})
 }
}
