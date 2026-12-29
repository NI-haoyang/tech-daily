function runtime(){
const p=parsers();
const endpoints={
 weekly:[['https://raw.githubusercontent.com/ruanyf/weekly/master/README.md',p.weekly],[SOURCES.weekly[2],p.weeklySite]],
 git:[[SOURCES.git[2],p.git],['https://github.com/trending?since=daily',p.git]],
 space:[['https://huggingface.co/api/spaces?sort=trendingScore&direction=-1&limit=24&full=true',p.space],[SOURCES.space[2],p.spacesPage]],
 anth:[[SOURCES.anth[2],p.anth],['https://www.anthropic.com/engineering/',p.anth]],
 robot:[[SOURCES.robot[2],p.robot],['https://api.github.com/repos/huggingface/lerobot/releases?per_page=12',t=>p.release(t,'robot')]],
 code:[['https://opencode.ai/changelog.xml',p.code],[SOURCES.code[2],p.codePage],['https://api.github.com/repos/anomalyco/opencode/releases?per_page=12',t=>p.release(t,'code')]]
};
async function requestList(id) {
 const failures=[];
 for(const [url,parse] of endpoints[id]) {
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),4300);
  try {
   const r=await fetch(url,{headers:{'user-agent':'TechBriefReader/1.0 (+personal reading list)','accept':'*/*','accept-language':'en-US,en;q=0.9'},signal:controller.signal});
   if(!r.ok){failures.push(r.status);await r.body?.cancel();continue}
   const data=await r.text();
   if(data.length>6000000){failures.push('size');continue}
   const items=parse(data);
   if(items.length){console.log('fetch',id,items.length,new URL(url).hostname);return {items,updated:Date.now(),source:id}}
   failures.push('format');
  }catch(e){failures.push(e.name||'request');}finally{clearTimeout(timer)}
 }
 console.warn('feed unavailable',id,failures.join(','));
 return null;
}
const headers={'content-type':'application/json; charset=utf-8','cache-control':'private, no-store','x-content-type-options':'nosniff'};
async function feed(id,u,ctx){
 const store=globalThis.caches?.default, key=new Request(u.origin+'/cache/reader-v3/'+id);
 let prev;
 try{prev=await (await store?.match(key))?.json()}catch{}
 if(prev?.items?.length && !u.searchParams.has('refresh')&&Date.now()-prev.updated<1200000)return Response.json(prev,{headers});
 const now=await requestList(id);
 if(now&&store&&ctx?.waitUntil){
  try{ctx.waitUntil(store.put(key,Response.json(now,{headers:{'cache-control':'public, max-age=86400'}})).catch(()=>{}))}catch{}
 }
 return Response.json(now || (prev?{...prev,stale:true}:{source:id,stale:true,items:[]}),{headers});
}
return {
 async fetch(req,env,ctx){
  const u=new URL(req.url);
  if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
  const code=u.pathname.match(/^\/api\/(weekly|git|space|anth|robot|code)$/)?.[1];
  if(code)return feed(code,u,ctx);
  if(u.pathname==='/favicon.ico')return new Response(null,{status:204});
  if(!['/','/index.html'].includes(u.pathname))return new Response('Not found',{status:404});
  return new Response(PAGE,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'private, no-cache','referrer-policy':'no-referrer','x-content-type-options':'nosniff'}});
 }
};
}
export default runtime();
