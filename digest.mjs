import {readFileSync,writeFileSync} from 'node:fs';
const feeds=JSON.parse(readFileSync('public/feeds.json'));
const safe=s=>String(s||'').replace(/\s+/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/([\\*_\[\]`~|@#])/g,'\\$1');
const stamp=t=>new Date(t).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false});
const names={robot:'LeRobot',weekly:'阮一峰科技周刊',git:'GitHub Trending',space:'Hugging Face Spaces',anth:'Anthropic Engineering',code:'OpenCode'};
const entries=Object.entries(names);
const link=x=>{
const u=new URL(x.url);
if(u.protocol!=='https:'||!['github.com','www.anthropic.com','huggingface.co','opencode.ai','www.ruanyifeng.com'].includes(u.hostname))throw Error('Unexpected URL');
return '**['+safe(x.title)+'](<'+u.href+'>)**'+(x.date?'　'+safe(x.date):'')+'\n\n'+safe(x.body)+'\n\n';
};
let md='# 技术日刊\n\n北京时间 '+stamp(Math.max(...Object.values(feeds).map(v=>v.updated)))+' 更新 · 每天早晚检查更新 · [打开网页版](https://ni-haoyang.github.io/tech-daily/) · [订阅 RSS](https://ni-haoyang.github.io/tech-daily/rss.xml) · [六个分栏 OPML](https://ni-haoyang.github.io/tech-daily/subscriptions.opml)\n\n';
md+=entries.map(([s,n])=>'['+n+'](#'+s+')').join(' · ')+'\n\n## 六源速览\n\n';
for(const [s,n] of entries)if(feeds[s]?.items.length)md+='**'+n+'**　'+link(feeds[s].items[0]);
for(const [s,n] of entries){
 md+='<a id="'+s+'"></a>\n\n## '+n+'\n\n';
 const feed=feeds[s];
 if(!feed){md+='暂时无法连接来源。\n\n';continue}
 md+='采集于 '+stamp(feed.updated)+'\n\n'+feed.items.map(link).join('')+'[回到顶部](#技术日刊)\n\n';
}
writeFileSync('README.md',md);

