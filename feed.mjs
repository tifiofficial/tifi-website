export function parse(html){
 const matches=html.matchAll(/"contextJSON"\s*:\s*("(?:[^"\\]|\\.)*")/g)
 for(const match of matches){
  const c=JSON.parse(JSON.parse(match[1])).context
  if(c?.username!=='tifiofc'||!c.graphql_media?.length) continue
  const posts=c.graphql_media.map(({shortcode_media:p})=>{
   const image=p.display_resources?.[0]?.src||p.display_url
   const url=new URL(image)
   if(url.protocol!=='https:'||!/(\.cdninstagram\.com|\.fbcdn\.net)$/.test(url.hostname)||!/^[-_a-zA-Z0-9]{8,18}$/.test(p.shortcode))throw Error('Unexpected media')
   return {code:p.shortcode,time:p.taken_at_timestamp,kind:p.is_video?'Video':p.__typename==='GraphSidecar'?'Carousel':'Photo',caption:(p.edge_media_to_caption?.edges?.[0]?.node.text||'').slice(0,280),image}
  })
  return posts.sort((a,b)=>b.time-a.time).slice(0,6)
 }
 throw Error('No profile posts')
}

export function parseSets(xml,previous=[]){
 if(!xml.includes('<yt:channelId>UCoqKSHTk_TJ3Re6zG0aFpuw</yt:channelId>'))throw Error('Unexpected channel')
 const entries=xml.split('<entry>').slice(1)
 if(!entries.length)throw Error('No uploads')
 const uploads=entries.map(entry=>{
  const id=entry.match(/<yt:videoId>([^<]+)</)?.[1]
  const title=(entry.match(/<title>([^<]+)</)?.[1]||'').replace(/&(amp|apos|quot|lt|gt|#39);/g,(_,k)=>({amp:'&',apos:"'",quot:'"',lt:'<',gt:'>','#39':"'"})[k]).replace(/\s+/g,' ').trim()
  const time=Date.parse(entry.match(/<published>([^<]+)</)?.[1])
  const views=Number(entry.match(/<media:statistics[^>]*views="(\d+)"/)?.[1]||0)
  if(!/^[\w-]{11}$/.test(id||'')||!Number.isFinite(time)||!title)throw Error('Invalid entry')
  return {id,title,time,views,short:entry.includes('/shorts/'+id)}
 })
 const cutoff=Math.min(...uploads.map(x=>x.time))
 const sets=uploads.filter(x=>!x.short&&!/#shorts?\b|\bvlog\b|\bteaser\b|\btrailer\b|\bremix\b|\bvisualizer\b/i.test(x.title)&&/\b(set|mix|livestream|live|djset|session|sessions|b2b)\b/i.test(x.title))
 const retained=previous.filter(p=>p.time<cutoff&&!uploads.some(x=>x.id===p.id))
 return [...sets,...retained].sort((a,b)=>b.time-a.time).slice(0,100)
}

export function spotifyMusic(html){
 const encoded=html.match(/<script[^>]+id="initialState"[^>]*>([^<]+)<\/script>/)?.[1]
 if(!encoded)throw Error('Artist metadata unavailable')
 const state=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(encoded.trim()),c=>c.charCodeAt(0))))
 const d=state.entities.items['spotify:artist:4L8fJ5OPgCKDm19iNjVk7U'].discography
 function format(entry){
  const [,kind,id]=entry.uri.split(':')
  if(!['album','track'].includes(kind)||!/^\w{22}$/.test(id)||!entry.name)throw Error('Invalid record')
  const sources=(entry.albumOfTrack||entry).coverArt.sources
  const cover=sources.filter(s=>/^https:\/\/i\.scdn\.co\/image\/[a-zA-Z0-9]+$/.test(s.url)).sort((a,b)=>b.width-a.width)[0]?.url
  return {name:entry.name,spot:kind+'/'+id,artist:entry.artists?.items.map(a=>a.profile.name).join(' & ')||'TIFI',cover}
 }
 const tracks=d.topTracks.items.map(t=>t.track)
 const popular=tracks.map(format).slice(0,3)
 const seen=new Set()
 const latest=[]
 const releases=[d.latest,...d.singles.items.map(i=>i.releases.items[0]),...d.albums.items.map(i=>i.releases.items[0])].filter(r=>r?.uri&&r?.name)
 releases.sort((a,b)=>(b.date?.year||0)-(a.date?.year||0))
 for(const album of releases){
  const key=album.name.trim().toLowerCase()
  if(seen.has(key))continue
  seen.add(key)
  const track=tracks.find(t=>t.albumOfTrack.uri===album.uri&&t.name.toLowerCase()===key)
  latest.push(format(track||album))
 }
 if(latest.length<3||popular.length<3)throw Error('Incomplete catalog')
 return {popular,latest}
}

export function boardUrl(html,id){
 const match=html.match(/"playerStoryboardSpecRenderer":\s*\{\s*"spec":\s*("(?:[^"\\]|\\.)*")/)
 if(!match)return null
 const [base,...levels]=JSON.parse(match[1]).split('|')
 const index=levels.findIndex(level=>level.startsWith('320#180#')&&level.split('#').slice(3,5).join('#')==='3#3')
 if(index<0)return null
 const parts=levels[index].split('#')
 if(Number(parts[2])<9)return null
 const sheet=Number(parts[2])>=18?'1':'0'
 const url=new URL(base.replace('$L',index).replace('$N',parts[6].replace('$M',sheet)))
 if(url.origin!=='https://i.ytimg.com'||!url.pathname.startsWith('/sb/'+id+'/'))return null
 return url.href+'&sigh='+parts[7]
}
