function parsers(){
 const clean = (s='',n=230)=>String(s).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi,'$1')
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ')
  .replace(/<[^>]{1,2048}>/g,' ').replace(/&(amp|lt|gt|quot|apos|nbsp|#x[\da-f]+|#\d+);/gi,(_,a)=>{
   const b={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};if(b[a])return b[a];
   const c=parseInt(a.slice(a[1]==='x'?2:1),a[1]==='x'?16:10);
   return Number.isInteger(c)&&c>0&&c<1114112?String.fromCodePoint(c):' ';
  }).replace(/<[^>]{1,512}>/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
 const cat=/uncensored|\bnsfw\b|sex(y|ual)?\b|gambling|sports.bet|adult.only|nude|nudity|bikini|undress|erotic|phishing|red.team|offensive.security|malware|exploit kit|crypto.trading|casino|poker|博彩|色情|下注|脱衣|外挂|赌博|成人内容/i;
 const anchors=h=>h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi);
 const field=(s,n)=>clean(s.match(new RegExp('<'+n+'\\b[^>]*>([\\s\\S]*?)<\\/'+n+'>','i'))?.[1]||'');
 const todate=s=>{let d=typeof s==='number'?s:Date.parse(s);return Number.isFinite(d)?new Date(d).toISOString().slice(0,10):''};
 const day=s=>{const a=[...s.matchAll(/\b(?:[A-Z][a-z]{2,8} \d{1,2}, \d{4}|\d{4}-\d\d-\d\d)\b/g)];return a.length?todate(a.at(-1)[0]):''};
 function unique(rows){
  const out=new Map();
  for(const r of rows){if(!r||!r.title||cat.test([r.title,r.key,r.body].join(' ')))continue;
   const prev=out.get(r.key); if(!prev)out.set(r.key,r);
   else {if(!prev.date && r.date)prev.date=r.date;if(prev.title.length<5 && r.title.length>prev.title.length)prev.title=r.title;}
  }
  return [...out.values()].slice(0,10);
 }
 return {
  weeklyAtom:xml=>unique(Array.from(xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi),([,entry])=>{
   const link=entry.match(/<link\b[^>]*\bhref=["']https?:\/\/www\.ruanyifeng\.com\/blog\/(20\d\d\/\d\d\/weekly-issue-(\d+)\.html)["']/i);
   const t=field(entry,'title').match(/科技爱好者周刊\s*[（(]第\s*(\d+)\s*期[)）]\s*[：:]\s*(.+)/);
   if(!link||!t||link[2]!==t[1])return;
   return item('weekly',t[1],t[2],field(entry,'summary'),todate(Date.parse(field(entry,'published'))+28800000),'','https://www.ruanyifeng.com/blog/'+link[1]);
  })),
  hub:(xml,source)=>unique(Array.from(xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi),([,entry])=>{
   const url=field(entry,'link');
   const id=source==='git'?url.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1]:
      url.match(/^https:\/\/www\.anthropic\.com\/(?:research|engineering)\/([\w-]+)\/?$/)?.[1];
   if(!id)return;
   const title=source==='git'?id.split('/')[1]:field(entry,'title');
   if(title)return item(source,id,title,source==='git'?field(entry,'description'):'',todate(field(entry,'pubDate')),'',url);
  })),
  weekly:txt=>[...txt.matchAll(/第\s*(\d+)\s*期[：:]\s*\[([^\]\n]+)\]\((?:\.\/)?docs\/issue-\d+\.md\)/g)].slice(0,10).map(([,id,name])=>item('weekly',id,clean(name),'阮一峰整理的每周技术见闻、开源工具和学习资源。')),
  weeklySite:h=>unique(Array.from(anchors(h),m=>{
   const u=m[1].match(/(?:^|\/)(20\d\d)\/(\d\d)\/weekly-issue-(\d+)\.html/);
   if(!u)return;let t=clean(m[2]).replace(/^.*?第\s*\d+\s*期[)）]?[：:]\s*/,'');if(!t||/继续阅读/.test(t))return;
   const d=h.slice(Math.max(0,m.index-150),m.index).match(/(\d{4})年(\d{1,2})月\s*(\d{1,2})日[^日]{0,80}$/);
   return item('weekly',u[3],t,'每周的技术观察、新工具和开源项目。',d?[d[1],d[2].padStart(2,'0'),d[3].padStart(2,'0')].join('-'):'','',SOURCES.weekly[2]+u[1]+'/'+u[2]+'/weekly-issue-'+u[3]+'.html');
  })),
  git:h=>unique(Array.from(h.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi),([,html])=>{
   const id=html.match(/<h[123]\b[^>]*>[\s\S]*?href=["']\/([\w.-]+\/[\w.-]+)["']/i)?.[1]; if(!id)return;
   const body=field(html,'p'),stars=clean(html,4000).match(/([\d,]+)\s+stars?\s+today/i)?.[1]||'';
   const lang=clean(html.match(/itemprop=["']programmingLanguage["'][^>]*>([^<]+)/)?.[1]||'');
   return item('git',id,id.split('/')[1],body,'',[lang,stars&&'今日新增 '+stars+' 星'].filter(Boolean).join(' · '));
  })),
  space:t=>unique(JSON.parse(t).filter(x=>!x.private&&!x.disabled&&!x.cardData?.notForAllAudiences).map(x=>{
   if(!/^[\w.-]+\/[\w.-]+$/.test(x.id)||cat.test((x.tags||[]).join(" ")))return;
   const info=x.cardData||{};return item('space',x.id,clean(info.title||x.title||x.id.split('/')[1].replace(/[-_]/g,' '),100),clean(info.short_description||x.shortDescription||info.description||''),'',[x.sdk,Number.isFinite(x.likes)?x.likes.toLocaleString("en-US")+' 赞':''].filter(Boolean).join(' · '));
  })),
  spacesPage:h=>unique(Array.from(anchors(h),m=>{
   const id=m[1].match(/^\/spaces\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];if(!id)return;const b=clean(m[2]);if(cat.test(b))return;
   return item('space',id,id.split('/')[1].replace(/[-_]/g,' '),field(m[2],'p')||b.replace(/^Running(?: on Zero)?\s*(?:Agents|MCP)?\s*(?:Featured)?\s*[\d.,k]*/i,''));
  })),
  anth:h=>unique(Array.from(anchors(h),m=>{
   const a=m[1].match(/^(?:https:\/\/www\.anthropic\.com)?\/(engineering|research)\/([\w-]+)\/?$/);if(!a)return;
   let bl=clean(m[2],900),title=field(m[2],'h3')||field(m[2],'h2')||field(m[2],'h4')||bl.replace(/^[A-Z][a-z]{2,8} \d+, \d{4}\s*/,'');
   if(!title||title.length<5||/^(read more|see all|all research|all articles|image$)/i.test(title))return;
   let date=day(bl)||day(clean(h.slice(Math.max(0,m.index-180),m.index)));
   return item('anth',a[2],title.slice(0,135),field(m[2],'p'),date,'','https://www.anthropic.com/'+a[1]+'/'+a[2]);
  })).sort((a,b)=>a.date&&b.date?b.date.localeCompare(a.date):0),
  robot:h=>unique(Array.from(anchors(h),m=>{
   const id=m[1].match(/^(?:https:\/\/huggingface\.co)?\/blog\/lerobot\/([\w.-]+)\/?$/)?.[1];if(!id)return;
   const title=field(m[2],'h3')||field(m[2],'h4')||clean(m[2]).replace(/\s+(?:(?:about |over )?\d+ (?:day|hour|minute|month|week)s? ago|[A-Z][a-z]{2} \d+|•).*$/,'');
   if(title.length<6||/^(article|articles|view all|read more)$/i.test(title))return;
   return item('robot',id,title,field(m[2],'p'),(m[2].match(/datetime=["'](\d{4}-\d\d-\d\d)/)?.[1]||''));
  })),
  code:h=>unique(Array.from(h.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi),([,s])=>{
   const id=(field(s,'link')+' '+field(s,'title')).match(/\bv?\d+\.\d+\.\d+\b/)?.[0];if(!id)return;
   const t=field(s,'title').replace(/^(?:OpenCode\s*)?v?\d+\.\d+\.\d+\s*[—:–-]?\s*/i,'');
   return item('code',id.startsWith('v')?id:'v'+id,t||'版本更新',field(s,'description'),todate(field(s,'pubDate')));
  })),
  codePage:h=>unique(Array.from(anchors(h),m=>{
   const id=m[1].match(/\/changelog\/(v\d+\.\d+\.\d+)\/?$/)?.[1],title=clean(m[2]);if(!id||!title||title===id||/^v?\d+|^Copy link/i.test(title))return;
   const next=h.slice(m.index+m[0].length,m.index+m[0].length+1700);
   return item('code',id,title,field(next,'p'),day(clean(h.slice(Math.max(0,m.index-600),m.index),850)));
  })),
  release:(t,s)=>unique(JSON.parse(t).filter(a=>!a.draft&&!a.prerelease&&/^v?\d+\.\d+\.\d+$/.test(a.tag_name)).map(a=>{
   const ver=a.tag_name,title=clean(a.name||'').replace(ver,'').trim()||'版本发布';
   return item(s,ver,s==='robot'?'LeRobot '+ver:title,clean((a.body||'').replace(/[#*`]/g,'').replace(/https?:\/\/\S+/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')),todate(a.published_at),'','https://github.com/'+(s==='robot'?'huggingface/lerobot':'anomalyco/opencode')+'/releases/tag/'+ver);
  }))
 };
}
