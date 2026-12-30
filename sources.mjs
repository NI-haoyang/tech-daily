import {readFileSync} from 'node:fs';
export const read=n=>readFileSync(new URL('./src/'+n,import.meta.url),'utf8');
// Share the same source definitions with the inline browser reader.
const moduleText=['data.js','parsers.js','worker.js'].map(read).join('\n');
export const {collect,SOURCES,parsers}=await import('data:text/javascript;base64,'+Buffer.from(moduleText).toString('base64'));
export async function refresh(old,hub=''){
 const feeds={};
 await Promise.all(Object.keys(SOURCES).map(async s=>{
  let next=await collect(s,hub);
  if(!next && !old[s]?.items?.length)throw Error('Missing source: '+s);
  if(!next)next={...old[s],stale:true};
  const previous=new Map((old[s]?.items||[]).map(x=>[x.key,x]));
  for(const x of next.items){
   const prev=previous.get(x.key);
   x.firstSeen=prev?.firstSeen || (prev?old[s].updated:next.updated);
  }
  feeds[s]=next;
 }));
 return feeds;
}
