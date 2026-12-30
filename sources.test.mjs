import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collect,refresh,SOURCES,parsers} from './sources.mjs';
const atom='<feed><entry><title>科技爱好者周刊（第 601 期）：测试 &amp; 示例</title><link href="http://www.ruanyifeng.com/blog/2027/02/weekly-issue-601.html"/><published>2027-02-04T23:45:00Z</published></entry><entry><title>其他文章</title></entry></feed>';
const md='第 601 期：[测试](docs/issue-601.md)\n第 600 期：[历史](docs/issue-600.md)';
test('Atom plus archive: unique issues, local date, GitHub permalink',async t=>{
 t.mock.method(globalThis,'fetch',async url=>new Response(url.endsWith('.xml')?atom:md));
 const r=await collect('weekly');
 assert.deepEqual(r.items.map(x=>x.key),['weekly/601','weekly/600']);
 assert.equal(r.items[0].date,'2027-02-05');
 assert.match(r.items[0].title,/测试 & 示例/);
 assert.match(r.items[0].url,/github.com\/ruanyf/);
});
test('blocked Atom uses Markdown',async t=>{
 t.mock.method(globalThis,'fetch',async url=>url.endsWith('.xml')?new Response('',{status:403}):new Response(md));
 assert.equal((await collect('weekly')).method,'Markdown');
});
test('RSSHub optional backup only accepts matching canonical links',async t=>{
 const xml='<rss><channel><item><link>https://github.com/org/demo</link></item><item><link>https://example.org/org/other</link></item></channel></rss>';
 t.mock.method(globalThis,'fetch',async url=>new Response(url.endsWith('/github/trending/daily/any')?xml:''));
 const r=await collect('git','https://example.org');
 assert.equal(r.method,'RSSHub');
 assert.deepEqual(r.items.map(x=>x.key),['git/org/demo']);
 assert.equal(parsers().hub(xml,'anth').length,0);
});
test('outage keeps six stale snapshots with original timestamps',async t=>{
 t.mock.method(globalThis,'fetch',async()=>{throw Error('offline')});
 const old=Object.fromEntries(Object.keys(SOURCES).map(s=>[s,{updated:123,items:[{key:s+'/1'}]}]));
 const feeds=await refresh(old);
 for(const row of Object.values(feeds)){
  assert.equal(row.stale,true);assert.equal(row.updated,123);assert.equal(row.items[0].firstSeen,123);
 }
});
