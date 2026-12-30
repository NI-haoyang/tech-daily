async function collect(id,hub=''){
 const p=parsers();
 const endpoints={
  weekly:[['Atom','https://www.ruanyifeng.com/blog/atom.xml',p.weeklyAtom],
          ['Markdown','https://raw.githubusercontent.com/ruanyf/weekly/master/README.md',p.weekly],
          ['网页',SOURCES.weekly[2],p.weeklySite]],
  git:[['网页',SOURCES.git[2],p.git],['网页','https://github.com/trending?since=daily',p.git]],
  space:[['API','https://huggingface.co/api/spaces?sort=trendingScore&direction=-1&limit=24&full=true',p.space],['网页',SOURCES.space[2],p.spacesPage]],
  anth:[['网页',SOURCES.anth[2],p.anth],['网页','https://www.anthropic.com/engineering/',p.anth]],
  robot:[['网页',SOURCES.robot[2],p.robot],['发布 API','https://api.github.com/repos/huggingface/lerobot/releases?per_page=12',t=>p.release(t,'robot')]],
  code:[['RSS','https://opencode.ai/changelog.xml',p.code],['网页',SOURCES.code[2],p.codePage],['发布 API','https://api.github.com/repos/anomalyco/opencode/releases?per_page=12',t=>p.release(t,'code')]]
 };
 // An optional RSSHub instance can supply two backup routes when direct collection fails.
 if(hub && /^https:\/\/[\w.-]+(:\d+)?\/?$/.test(hub)){
  for(const [key,path] of Object.entries({git:'/github/trending/daily/any',anth:'/anthropic/engineering'})){
   endpoints[key].push(['RSSHub',hub.replace(/\/$/,'')+path,t=>p.hub(t,key)]);
  }
 }
 const records=new Map(), methods=[];
 for(const [method,url,parse] of endpoints[id]){
  try{
   const r=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{'user-agent':'TechDaily/1.1 (+https://ni-haoyang.github.io/tech-daily/)','accept-language':'en-US,en;q=0.9'}});
   if(!r.ok){await r.body?.cancel();throw Error('HTTP '+r.status)}
   const data=await r.text();
   if(data.length>6000000)throw Error('size');
   const before=records.size;
   for(const row of parse(data)){
    if(!records.has(row.key))records.set(row.key,row);
    else if(method==='Markdown')records.get(row.key).url=row.url;
   }
   if(records.size>before)methods.push(method);
   if(records.size && (id!=='weekly'||records.size>=10||method!=='Atom'))break;
  }catch(e){console.warn(id,method,e.name)}
 }
 if(!records.size)return null;
 let items=[...records.values()];
 if(id==='weekly')items.sort((a,b)=>Number(b.key.split('/')[1])-Number(a.key.split('/')[1]));
 console.log(id,methods.join(' + '),Math.min(items.length,10));
 return {source:id,items:items.slice(0,10),updated:Date.now(),method:methods.join(' + ')};
}
export {collect,SOURCES,parsers};
