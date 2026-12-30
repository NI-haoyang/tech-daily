function reader(){
'use strict';
const el=id=>document.getElementById(id), keys=Object.keys(SOURCES);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 all:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 bookmark:'<path d="M6 4.5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/>',
 refresh:'<path d="M20 4v6h-6M4 20v-6h6M19.5 9a8 8 0 0 0-15-1m0 7a8 8 0 0 0 15 1"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 robot:'<rect x="4" y="7" height="13" width="16" rx="4"/><path d="M12 7V3m-1 0h2M9 12v2m6-2v2m-13-2v3m20-3v3"/>',
 git:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.56.1.77-.25.77-.54v-2c-3.12.7-3.8-1.34-3.8-1.34-.51-1.32-1.24-1.66-1.24-1.66-1.03-.72.08-.71.08-.71 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.25 3.3.96.1-.73.4-1.24.72-1.53-2.51-.28-5.14-1.26-5.14-5.6 0-1.23.43-2.24 1.16-3.02-.12-.29-.51-1.43.11-2.98 0 0 .95-.3 3.1 1.15 1.82-.5 3.76-.5 5.6 0 2.13-1.45 3.07-1.15 3.07-1.15.64 1.55.24 2.69.13 2.98a4.3 4.3 0 0 1 1.16 3.02c0 4.35-2.64 5.31-5.16 5.6.4.35.77 1.04.77 2.1v3.01c0 .29.21.64.77.54A11.5 11.5 0 0 0 12 .7"/>',
 anth:'<path d="M4 18 9 6l5 12M6 14h6m1-8 5 12" stroke-width="2.5"/>',
 code:'<path d="M5 5h14v14H5z" stroke-width="2.7"/><path d="M9 10h6v6H9z" opacity=".6" fill="currentColor" stroke="none"/>',
 play:'<path fill="currentColor" d="m6 4 13 8-13 8z"/>'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="ico '+n+'-ico '+(n==='bookmark'?'bookmark':'')+'">'+paths[n]+'</svg>';
const logo=s=>'<span class="logo '+s+'" aria-hidden="true">'+(s==='space'?'🤗':s==='weekly'?'阮':icon(s))+'</span>';
const name=s=>s==='all'?'全部动态':s==='later'?'稍后读':SOURCES[s][0];
const clock=t=>new Date(t).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'});
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('techdaily-public-'+k))||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('techdaily-public-'+k,JSON.stringify(v));return true}catch{return false}};
let selected='all',limit=12,busy=false,tm,heroDismissed=load('guideHidden',false);
const feed={},read=new Set(load('read',[])),later=load('later',{}),featured=baseFeed.robot[1];
const valid=(v,s)=>{try{const u=new URL(v.url);return !!v.title&&v.key.startsWith(s+'/')&&v.s===s&&u.protocol==='https:'&&['github.com','www.anthropic.com','huggingface.co','opencode.ai','www.ruanyifeng.com'].includes(u.hostname)}catch{return false}};
for(const s of keys){const old=load(s,{});feed[s]=old.items?.length&&old.items.every(x=>valid(x,s))?{...old,stale:true}:{items:baseFeed[s],stale:true,updated:0}}
let map=new Map(), visible=[];
function notice(t){el('toast').textContent=t;el('toast').className='show';clearTimeout(tm);tm=setTimeout(()=>{el('toast').className=''},2600)}
function toggleLater(x){
 const has=Boolean(later[x.key]);if(has)delete later[x.key];else later[x.key]={...x,saved:Date.now()};
 notice(save('later',later)?has?'已移出稍后读':'已加入稍后读':'收藏仅本次打开有效');render();
}
function setRead(x,flag){
 if(flag)read.add(x.key);else read.delete(x.key);
 save('read',[...read].slice(-2500));
}
function source(x){
 const f=feed[x.s],back=f.items.some(y=>y.key===x.key);
 const a=[SOURCES[x.s][0]];
 if(x.date)a.push(x.date.slice(5).replace('-',' 月 ')+' 日'+(x.date.slice(0,4)!==String(new Date().getFullYear())?' · '+x.date.slice(0,4):''));
 if(['git','space'].includes(x.s))a.push(x.key.split('/')[1]);
 if(x.meta&&['git','space'].includes(x.s))a.push(x.meta);
 return '<div class="source">'+logo(x.s)+'<b>'+esc(a.shift())+'</b>'+a.map(t=>'<i>·</i><small>'+esc(t)+'</small>').join('')+(back&&f.stale&&!busy?'<span class="tag">'+(f.updated?'缓存':'精选')+'</span>':'')+'</div>';
}
const link=(x,text,cls='')=>'<a class="'+cls+'" href="'+esc(x.url)+'" data-open="'+esc(x.key)+'" rel="noopener noreferrer" target="_blank">'+esc(text)+'</a>';
const btn=(act,key,title,icons,cls)=>'<button class="'+cls+'" data-'+act+'="'+esc(key)+'" title="'+title+'" aria-label="'+title+'">'+icon(icons)+'</button>';
const saveBtn=x=>btn('save',x.key,later[x.key]?'移出稍后读':'加入稍后读','bookmark','save'+(later[x.key]?' active':''));
function row(x){
 const seen=read.has(x.key),tip=x.body||x.meta||SOURCES[x.s][3];
 return '<article class="story'+(seen?' read':'')+'">'+source(x)+'<div class="tools">'+btn('read',x.key,seen?'标为未读':'标为已读','check',seen?'done':'')+saveBtn(x)+'</div><h2>'+link(x,x.title)+'</h2><p>'+esc(tip)+'</p></article>';
}
function guide(){
 return '<section class="feature">'+el('drawing').innerHTML+'<div class="info"><div class="badge">'+icon('play')+'动手体验 · LeRobot</div><h2>'+link(featured,featured.title)+'</h2><p>给仿真机械臂一个指令，看看它如何观察场景、规划动作。打开浏览器就能试。</p><div class="actions">'+link({...featured,url:'https://huggingface.co/spaces/lerobot/steer-a-robot'},'开始体验','primary')+link(featured,'读原理','inline')+'</div></div>'+btn('hide','guide','收起推荐','close','save')+'</section>'
}
function status(){
 const n=keys.filter(k=>!feed[k].stale).length,old=keys.filter(k=>feed[k].updated).map(k=>feed[k].updated);
 el('refresh').disabled=busy;
 el('sync').innerHTML=icon('time')+(busy?'正在获取动态…':n?clock(Math.max(...old))+' 已更新 · '+n+'/6':old.length?'上次更新 '+clock(Math.max(...old)):'查看来源状态')+(!busy&&n<6?'<i>'+((6-n)+' 个来源显示缓存或精选')+'</i>':'');
 el('sync').title='查看各来源的更新状态';
}
function render(){
 const q=el('search').value.trim().toLowerCase(),unread=el('unread').checked;
 const lists=Object.fromEntries(keys.map(s=>[s,feed[s].items]));
 const all=[],order=['robot','code','weekly','git','anth','space'];
 for(let j=0;j<Math.max(...keys.map(k=>lists[k].length));j++)for(const s of order)if(lists[s][j])all.push(lists[s][j]);
 const saved=Object.values(later).filter(x=>keys.includes(x.s)&&valid(x,x.s)).sort((a,b)=>b.saved-a.saved);
 map=new Map([...saved,featured,...all].map(r=>[r.key,r]));
 const groups={all,later:saved,...lists};
 const match=x=>(!unread||!read.has(x.key))&&(!q||[x.title,x.body,x.meta,x.key,...SOURCES[x.s]].join(' ').toLowerCase().includes(q));
 visible=groups[selected].filter(match);
 const button=s=>'<button data-tab="'+s+'" class="navrow'+(s===selected?' active':'')+'" aria-pressed="'+(s===selected)+'">'+(s==='all'||s==='later'?icon(s==='all'?'all':'bookmark'):logo(s))+'<span>'+name(s)+'</span><span class="count">'+groups[s].filter(match).length+'</span></button>';
 const pos=el('nav').scrollLeft;
 el('nav').innerHTML=button('all')+button('later')+'<div class="navlabel">订阅来源</div>'+keys.map(button).join('');
 el('nav').scrollLeft=pos;
 el('title').textContent=q?'搜索结果':name(selected);
 el('total').textContent=visible.length+' 条';
 el('banner').innerHTML=selected==='all'&&!q&&!unread&&!heroDismissed?guide():'';
 el('feed').innerHTML=visible.slice(0,limit).map(row).join('')||'<section class="empty"><h3>'+(q?'没有找到相关内容':unread?'这里没有未读内容':'还没有收藏')+'</h3><p>'+(q?'试试其他关键词，或在全部来源中搜索。':unread?'关掉只看未读，随时回来重温。':'点文章右侧的书签，就能在这里找到它。')+'</p><button data-reset="true" class="secondary">查看全部动态</button></section>';
 const more=visible.length>limit;
 el('more').hidden=!more;el('more').textContent='再看 '+Math.min(12,visible.length-limit)+' 条';
 const note=selected==='later'?'稍后读仅保存在当前浏览器':visible.length?'已显示全部内容':'';
 el('endnote').textContent=more?'':note;status();
}
function detail(){
 let html='<h2 id="dtitle">来源与更新</h2><p>每天早晚采集。点击来源可查看原站，右侧显示采集方式和最近成功时间。</p>';
 for(const s of keys){
 const f=feed[s],stamp=f.updated?new Date(f.updated).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):EDITION;
 html+='<a class="summaryRow" href="'+SOURCES[s][2]+'" target="_blank" rel="noopener noreferrer"><b>'+logo(s)+name(s)+'</b><span class="meta">'+(f.method?esc(f.method)+'<br>':'')+(busy?'检查中':(f.stale?(f.updated?'缓存 ':'精选 '):'同步 ')+stamp)+'</span></a>';
 }
 html+='<p class="meta">时间为北京时间。若来源暂时不可用，将展示上次的内容或标有日期的精选。文章保留原文语言，部分条目带中文导读。书签和阅读进度保存在当前浏览器。</p><button class="secondary" data-restore="true">显示机械臂体验</button>';
 el('panel').innerHTML=html;
}
function subscriptions(){
 const base='https://ni-haoyang.github.io/tech-daily/';
 const channel=(id,label,path)=>'<div class="subrow"><a href="'+base+path+'" target="_blank" rel="noopener">'+(id?logo(id):'')+esc(label)+'</a><button data-copy="'+base+path+'" aria-label="复制'+esc(label)+'订阅地址">复制链接</button></div>';
 el('panel').innerHTML='<h2 id="dtitle">订阅技术日刊</h2><p>复制链接，粘贴到 Folo 等阅读器的订阅栏。订阅全部动态，或只选感兴趣的栏目。</p>'+
 channel('','全部动态','rss.xml')+'<div class="subhead">按栏目订阅</div>'+
 keys.map(s=>channel(s,name(s),'feeds/'+s+'.xml')).join('')+
 '<div class="subfoot"><a class="secondary" href="subscriptions.opml" download="技术日刊.opml">下载 OPML</a><span>一次导入六个栏目</span></div>'+
 '<div id="copyResult" role="status"></div>';
}
async function copyFeed(button){
 const url=button.dataset.copy, result=el('copyResult');
 try{
  await navigator.clipboard.writeText(url);
  result.textContent='已复制，可粘贴到阅读器';
  for(const b of el('panel').querySelectorAll('[data-copy]'))b.textContent=b===button?'已复制':'复制链接';
 }catch{
  result.innerHTML='请手动复制下方链接<input readonly aria-label="订阅地址">';
  const input=result.querySelector('input');input.value=url;input.focus();input.select();
 }
}
async function update(manual=false){
 if(busy)return;
 busy=true;status();
 for(const s of keys){
  if(snapshot[s]?.updated>=feed[s].updated)feed[s]={...snapshot[s],stale:!!snapshot[s].stale||Date.now()-snapshot[s].updated>86400000};
 }
 render();
 let data;
 try{
  const res=await fetch('feeds.json'+(manual?'?t='+Date.now():''),{cache:'no-store',signal:AbortSignal.timeout(16500)});
  if(res.ok)data=await res.json();
 }catch{}
 for(const s of keys){
  const v=data?.[s];
  if(v?.source===s && Array.isArray(v.items)&&v.items.length&&v.items.every(x=>valid(x,s))&&v.updated>=feed[s].updated){
   feed[s]={...v,stale:!!v.stale||Date.now()-v.updated>86400000};save(s,feed[s]);
  }else if(!data)feed[s].stale=true;
 }
 busy=false;render();if(el('details').open&&!el('copyResult'))detail();
 if(manual){const n=keys.filter(s=>!feed[s].stale).length;notice(n===6?'六个来源均已同步':n?'已同步 '+n+' 个来源，其余保留原内容':'已保留上次的内容')}
}
function go(t){
 selected=t;limit=12;el('search').value='';el('unread').checked=false;render();
 document.querySelector('[data-tab="'+t+'"]')?.scrollIntoView({inline:'nearest',block:'nearest'});
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(d.copy)copyFeed(b);
 else if(d.tab)go(d.tab);
 else if(d.reset)go('all');
 else if(d.save){toggleLater(map.get(d.save))}
 else if(d.read){setRead(map.get(d.read),!read.has(d.read));render()}
 else if(d.open&&map.has(d.open)){setRead(map.get(d.open),true);setTimeout(render,50)}
 else if(d.hide){heroDismissed=true;save('guideHidden',true);render()}
 else if(d.restore){heroDismissed=false;save('guideHidden',false);el('details').close();go('all')}
});
el('spin').innerHTML=icon('refresh');el('refresh').onclick=()=>update(true);el('more').onclick=()=>{limit+=12;render()};
el('subscribe').onclick=()=>{subscriptions();el('details').showModal();el('details').scrollTop=0};
el('sync').onclick=()=>{detail();el('details').showModal()};el('close').innerHTML=icon('close');el('close').onclick=()=>el('details').close();
el('details').onclick=e=>{if(e.target===el('details'))el('details').close()};
el('unread').onchange=()=>{limit=12;render();window.scrollTo(0,0)};
el('search').oninput=()=>{if(el('search').value.trim()&&selected!=='later')selected='all';limit=12;render();window.scrollTo(0,0)};
document.addEventListener('keydown',e=>{if(el('details').open)return;if(e.key==='/'&&document.activeElement!==el('search')){e.preventDefault();el('search').focus()}});
el('date').textContent=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Shanghai'});
const shortSearch=matchMedia('(max-width:560px)');function sizeSearch(){el('search').placeholder=shortSearch.matches?'搜索动态':'搜索文章、项目或来源'} sizeSearch();shortSearch.addEventListener('change',sizeSearch);render();update();
}
reader();
