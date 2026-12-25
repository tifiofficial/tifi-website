export default {
 poweredByHeader:false,
 async rewrites(){return [
 {source:'/',destination:'/index.html'},
 {source:'/social/:image',destination:'/api/image/:image'}
 ]},
 async redirects(){return Object.entries({contact:'contact',music:'music',videos:'sets','press-kit':'contact',venues:'tour'}).map(([from,to])=>({source:'/'+from+'/:rest*',destination:'/#'+to,permanent:false}))}
}
