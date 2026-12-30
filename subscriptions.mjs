import {writeFileSync,mkdirSync} from 'node:fs';
const base='https://ni-haoyang.github.io/tech-daily/';
const xml=s=>String(s??'').replace(/[^\u0009\u000a\u000d\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu,'')
 .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const declaration='<?xml version="1.0" encoding="UTF-8"?>\n';
const date=t=>new Date(t).toUTCString();
export function writeSubscriptions(feeds,sources){
 const all=[],outlines=[];
 mkdirSync('public/feeds',{recursive:true});
 function rss(path,label,rows){
  const content=rows.slice().sort((a,b)=>b.firstSeen-a.firstSeen).map(x=>{
   const source=sources[x.s][0],u=new URL(x.url);
   if(u.protocol!=='https:'||!['github.com','www.anthropic.com','huggingface.co','opencode.ai','www.ruanyifeng.com'].includes(u.hostname))throw Error('Unexpected URL');
   const title=xml((path==='rss.xml'?'【'+source+'】':'')+x.title);
   return '<item><title>'+title+'</title><link>'+xml(x.url)+'</link>'+
    '<guid isPermaLink="false">'+base+'items/'+xml(x.key)+'</guid>'+
    '<category>'+xml(source)+'</category><pubDate>'+date(x.firstSeen)+'</pubDate>'+
    '<description>'+xml(xml(x.body||x.meta||sources[x.s][3]))+'</description></item>';
  }).join('\n');
  writeFileSync('public/'+path,declaration+'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n'+
   '<title>'+xml(label)+'</title><link>'+base+'</link><atom:link href="'+base+path+'" rel="self" type="application/rss+xml"/>'+
   '<language>zh-cn</language><description>技术日刊 · AI、开源与机器人，每天早晚更新</description>\n'+content+'\n</channel></rss>');
 }
 for(const s of Object.keys(sources)){
  const label='技术日刊 · '+sources[s][0],path='feeds/'+s+'.xml';
  const rows=feeds[s].items;
  if(!rows.length)throw Error('Empty channel '+s);
  all.push(...rows);
  rss(path,label,rows);
  outlines.push('<outline type="rss" text="'+xml(label)+'" title="'+xml(label)+'" xmlUrl="'+base+path+'" htmlUrl="'+base+'"/>');
 }
 rss('rss.xml','技术日刊',all);
 writeFileSync('public/subscriptions.opml',declaration+'<opml version="2.0"><head><title>技术日刊</title></head><body>\n'+outlines.join('\n')+'\n</body></opml>');
}
