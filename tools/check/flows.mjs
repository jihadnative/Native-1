// Interaction checks: node flows.mjs <W> <H> <mobile 0|1>
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
const TMP = tmpdir();
const [W, H, mob] = process.argv.slice(2).map(Number);
const port = 9333 + Math.floor(Math.random() * 400);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${TMP}/native-chrome-${port}`, 'about:blank'], { stdio: 'ignore' });
const kill = () => { try { chrome.kill('SIGKILL'); } catch {} };
setTimeout(() => { console.log('TIMEOUT', JSON.stringify(out)); kill(); process.exit(2); }, 170000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const errs = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description?.slice(0, 160)); if (d.method === 'Runtime.consoleAPICalled' && (d.params.type === 'error' || d.params.type === 'warning')) errs.push(d.params.type + ': ' + d.params.args.map((a) => a.value || a.description).join(' ').slice(0, 160)); if (d.method === 'Network.loadingFailed') errs.push('netfail ' + d.params.errorText); if (d.method === 'Network.responseReceived' && d.params.response.status >= 400) errs.push(d.params.response.status + ' ' + d.params.response.url); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${e}})()`, awaitPromise: true, returnByValue: true }); return r.result?.exceptionDetails ? 'EXC ' + r.result.exceptionDetails.exception?.description?.slice(0, 200) : r.result?.result?.value; };
await send('Runtime.enable'); await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: !!mob });
if (mob) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
const out = {};
await send('Page.navigate', { url: 'http://localhost:5240/grid.html' }); await sleep(2800);
out.popup = await ev(`return !!document.querySelector('.lp-place.on')`);
out.allow = await ev(`document.querySelector('[data-place=yes]').click(); await new Promise(r=>setTimeout(r,1500)); const t=document.querySelector('.lp-place-say')?.textContent; const n=document.querySelectorAll('.lp-place-set li').length; document.querySelector('[data-place=go]')?.click(); await new Promise(r=>setTimeout(r,1200)); return {t,n,gone:!document.querySelector('.lp-place'),locked:document.documentElement.classList.contains('asking'),where:document.querySelector('.lp-where')?.textContent}`);
out.scroll = await ev(`const y=document.documentElement.scrollHeight; scrollTo(0,y); await new Promise(r=>setTimeout(r,1200)); return {atFoot:document.documentElement.classList.contains('at-foot'), y:scrollY>0}`);
out.work = await ev(`scrollTo(0,0); await new Promise(r=>setTimeout(r,500)); const a=[...document.querySelectorAll('[data-to-work]')].find(x=>x.offsetParent)||document.querySelector('.lp-top [data-to-work]'); a.click(); await new Promise(r=>setTimeout(r,800)); const f=document.querySelector('.lp-float .lp-block, .lp-index .lp-row'); const b=f.getBoundingClientRect(); return {top:Math.round(b.top), vh:innerHeight}`);
if (mob) {
  out.menu = await ev(`const m=document.querySelector('.lp-menu'); m.click(); await new Promise(r=>setTimeout(r,300)); const open=document.documentElement.classList.contains('menu-open'); const links=[...document.querySelectorAll('.lp-top .lp-side a')].filter(a=>a.offsetParent).map(a=>a.textContent); const about=[...document.querySelectorAll('.lp-top a[data-page=about]')][0]; about.click(); await new Promise(r=>setTimeout(r,1200)); return {open,links,closed:!document.documentElement.classList.contains('menu-open'),hash:location.hash.includes('page=about')}`);
  out.view = await ev(`location.hash=''; document.querySelector('.lp-top a[data-page=""]').click(); await new Promise(r=>setTimeout(r,1200)); const row=document.querySelector('.lp-row'); row.click(); await new Promise(r=>setTimeout(r,1500)); const op=!!document.querySelector('.lp-open'); const g=document.querySelector('.lp-gallery'); const sw=g?g.scrollWidth>g.clientWidth:null; document.querySelector('.lp-close')?.click(); await new Promise(r=>setTimeout(r,900)); return {op,sw,closed:!document.querySelector('.lp-open.in')}`);
} else {
  out.gallery = await ev(`const b=document.querySelector('[data-show=hf0], [data-step="case:hf0"] .lp-block'); b.click(); await new Promise(r=>setTimeout(r,1500)); const g=document.querySelector('.lp-gallery'); const x0=g.scrollLeft; g.dispatchEvent(new WheelEvent('wheel',{deltaX:400,bubbles:true,cancelable:true})); g.scrollBy(400,0); await new Promise(r=>setTimeout(r,600)); const r1={moved:g.scrollLeft>x0}; document.querySelector('.lp-close').click(); await new Promise(r=>setTimeout(r,900)); r1.closed=!document.querySelector('.lp-open.in'); return r1`);
  out.index = await ev(`[...document.querySelectorAll('.lp-view [data-view=index]')][0].click(); await new Promise(r=>setTimeout(r,1500)); const n=document.querySelectorAll('.lp-row').length; document.querySelector('.lp-view [data-view=""]').click(); await new Promise(r=>setTimeout(r,1200)); return {rows:n, back:document.querySelectorAll('.lp-float').length}`);
}
out.essay = await ev(`location.hash='#sel=aivc'; location.reload(); return 1`);
await sleep(3500);
out.essay2 = await ev(`const e=document.querySelector('.lp-essay'); const sh=document.querySelector('.lp-shown'); sh.scrollTop=1500; await new Promise(r=>setTimeout(r,1500)); return {open:!!e, ins:document.querySelectorAll('.lp-essay .in').length}`);
out.writing = await ev(`location.hash='#page=writing'; await new Promise(r=>setTimeout(r,300)); location.reload(); return 1`);
await sleep(3000);
out.writing2 = await ev(`const a=document.querySelector('.wr-entry, .wr-item'); a.click(); await new Promise(r=>setTimeout(r,2500)); return {h:document.body.scrollHeight, title:document.querySelector('.wr-article h1')?.textContent?.slice(0,30)}`);
out.about = await ev(`location.hash='#page=about'; location.reload(); return 1`);
await sleep(3500);
out.about2 = await ev(`return {paras:document.querySelectorAll('.wr-head p').length, places:document.querySelector('.ab-places')?.innerText.replace(/\\n/g,' '), svc:document.querySelectorAll('.ab-service li').length}`);
out.errs = errs;
console.log(JSON.stringify(out)); kill(); process.exit(0);
