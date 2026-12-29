import { launch } from './launch.mjs'; import { installFixture, URL_ } from './fixture.mjs';
const c=await launch({edition:'userscript',state:{prefs:{welcomed:true},active:'a',profiles:[{id:'a',name:'x',s:{siteDir:'rtl',siteLang:'he'}}]}});
await installFixture(c.context);const p=await c.context.newPage();p.on('console',m=>console.log(m.type(),m.text().slice(0,300)));p.on('requestfailed',r=>console.log('FAILED',r.url().slice(0,90),r.failure()?.errorText));
await p.goto(URL_);await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>[...document.styleSheets].map(s=>{let n;try{n=s.cssRules.length}catch(e){n=e.name}return [s.href?.slice(0,60)||'style',n,s.disabled]})));await c.close();
