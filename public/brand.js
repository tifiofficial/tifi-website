// Artwork fallback and the first letter of the white wordmark.
function brandAsset(name){
 return Promise.resolve(name==='logo'?'tifi-t.png':'tifi-white.png')
}
