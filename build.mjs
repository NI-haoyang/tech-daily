import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=n=>readFileSync('src/'+n,'utf8');
const data=read('data.js');
const w=await import('data:text/javascript;base64,'+Buffer.from(data+'\nconst PAGE="";\n'+read('parsers.js')+'\n'+read('worker.js').replace('4300','12000')).toString('base64'));
const feeds=JSON.parse(readFileSync('public/feeds.json'));
await Promise.all(['git','weekly','space','anth','robot','code'].map(async id=>{
 const v=await (await w.default.fetch(new Request('https://localhost/api/'+id))).json();
 if(v.items.length)feeds[id]=v;
}));
if(!Object.keys(feeds).length)throw Error('No updates');
mkdirSync('public',{recursive:true});
const client=read('client.js').replace("fetch('/api/'+s+(manual?'?refresh=1':'')","fetch('feeds.json'+(manual?'?t='+Date.now():'')").replace('const v=await res.json();','const v=(await res.json())[s];')
.replace('if(busy)return;busy=true;status();',`if(busy)return;
 for(const s of keys)if(snapshot[s]?.updated>=feed[s].updated)feed[s]={...snapshot[s],stale:Date.now()-snapshot[s].updated>86400000};
 if(location.protocol==='file:'){render();if(manual)notice('离线副本，请打开网页版获取更新');return}
 busy=true;status();`)
.replace('stale:!!v.stale','stale:!!v.stale||Date.now()-v.updated>86400000')
.replace('每次打开检查一次，短时间内优先使用 20 分钟内的结果。点刷新可重新拉取。','每天早晚汇总，点刷新检查新版。');
const raw=JSON.stringify(feeds);
const html=read('shell.html').replace('/*style*/',()=>read('reader.css')).replace('/*reader*/',()=>data+'\nconst snapshot='+raw.replaceAll('<','\\u003c')+';\n'+client);
writeFileSync('public/index.html',html);
writeFileSync('public/feeds.json',raw);



