import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {read,SOURCES,refresh} from './sources.mjs';
import {writeSubscriptions} from './subscriptions.mjs';
const feeds=await refresh(JSON.parse(readFileSync('public/feeds.json')),process.env.RSSHUB_BASE);
mkdirSync('public',{recursive:true});
writeSubscriptions(feeds,SOURCES);
const raw=JSON.stringify(feeds);
const html=read('shell.html').replace('/*style*/',()=>read('reader.css'))
 .replace('/*reader*/',()=>read('data.js')+'\nconst snapshot='+raw.replaceAll('<','\\u003c')+';\n'+read('client.js'));
writeFileSync('public/index.html',html);
writeFileSync('public/feeds.json',raw);
