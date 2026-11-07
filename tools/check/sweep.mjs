// Drive the site through its pages and interactions in headless Chrome and
// report every console error, exception and failed request.
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
const TMP = tmpdir();
const [W = '1400', H = '860', mobile = ''] = process.argv.slice(2);
const port = 9733 + Math.floor(Math.random() * 200);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', `--user-data-dir=${TMP}/chrome-sweep-${port}`, 'about:blank'], { stdio: 'ignore' });
const kill = () => { try { chrome.kill('SIGKILL'); } catch {} };
setTimeout(() => { console.log('TIMEOUT'); kill(); process.exit(2); }, 170000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const errs = []; let where = 'start';
ws.onmessage = (m) => { const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); return; }
  if (d.method === 'Runtime.exceptionThrown') errs.push(`[${where}] EXC ${d.params.exceptionDetails.exception?.description?.split('\n').slice(0,2).join(' | ') || d.params.exceptionDetails.text}`);
  if (d.method === 'Runtime.consoleAPICalled' && ['error','warning'].includes(d.params.type)) errs.push(`[${where}] ${d.params.type} ${d.params.args.map(a=>a.value||a.description).join(' ').slice(0,200)}`);
  if (d.method === 'Network.loadingFailed' && !/ERR_ABORTED/.test(d.params.errorText)) errs.push(`[${where}] NETFAIL ${d.params.errorText} ${d.params.requestId}`);
  if (d.method === 'Network.responseReceived' && d.params.response.status >= 400) errs.push(`[${where}] HTTP ${d.params.response.status} ${d.params.response.url}`);
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) errs.push(`[${where}] SCRIPT ${r.result.exceptionDetails.exception?.description?.split('\n')[0]}`); return r.result?.result?.value; };
await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: !!mobile });
const go = async (u, w = 2500) => { where = u; await send('Page.navigate', { url: 'http://localhost:5240/grid.html?sw=' + Date.now() + u }); await sleep(w); };
const report = {};
await go('');
report.home = await ev(`const H=document.documentElement.scrollHeight; document.documentElement.classList.remove('snap'); for(let y=0;y<H;y+=400){scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} await new Promise(r=>setTimeout(r,1500)); return {H, cases:document.querySelectorAll('.lp-float').length, hScroll: document.documentElement.scrollWidth>innerWidth}`);
where = 'work-click'; report.work = await ev(`scrollTo(0,0); await new Promise(r=>setTimeout(r,800)); document.querySelector('[data-to-work]').click(); await new Promise(r=>setTimeout(r,2500)); const el=document.querySelector('.st-item')||document.querySelector('.lp-float .lp-block')||document.querySelector('.lp-index .lp-row'); const f=el.getBoundingClientRect(); return {mid: Math.round(f.top+f.height/2), vh: innerHeight, index: !!document.querySelector('.lp-index')}`);
where = 'open-cases'; report.open = await ev(`const out=[]; for (const b of document.querySelectorAll('[data-show]')) { b.click(); await new Promise(r=>setTimeout(r,900)); const o=document.querySelector('.lp-open'); out.push([b.dataset.show, !!o && o.classList.contains('in'), o?.querySelectorAll('img,video,.lp-essay').length]); document.querySelector('[data-close]')?.click(); await new Promise(r=>setTimeout(r,700)); } return {out, stillOpen: document.documentElement.classList.contains('opened')}`);
where = 'escape'; report.esc = await ev(`document.querySelector('[data-show]').click(); await new Promise(r=>setTimeout(r,800)); document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); await new Promise(r=>setTimeout(r,800)); return document.documentElement.classList.contains('opened')`);
where = 'index'; report.index = await ev(`document.querySelector('.lp-view [data-view=index]').click(); await new Promise(r=>setTimeout(r,1500)); const rows=document.querySelectorAll('.lp-row').length; document.querySelector('.lp-row').click(); await new Promise(r=>setTimeout(r,1000)); const op=document.documentElement.classList.contains('opened'); document.querySelector('[data-close]')?.click(); await new Promise(r=>setTimeout(r,700)); document.querySelector('.lp-view [data-view=\"\"]').click(); await new Promise(r=>setTimeout(r,1500)); return {rows, op, back: document.querySelectorAll('.lp-float').length}`);
for (const pg of ['about', 'writing', 'contact', '']) { where = 'nav:' + pg; report['nav_' + (pg||'home')] = await ev(`const a=document.querySelector('.lp-top [data-page=\"${pg}\"]'); a.click(); await new Promise(r=>setTimeout(r,2200)); return {hash: location.hash.match(/page=([^&]*)/)?.[1], h: document.documentElement.scrollHeight, main: document.querySelector('.main').textContent.trim().slice(0,40)}`); }
where = 'article'; report.article = await ev(`document.querySelector('.lp-top [data-page=writing]').click(); await new Promise(r=>setTimeout(r,1500)); const a=document.querySelector('.wr-list a[href], [data-piece]'); a?.click(); await new Promise(r=>setTimeout(r,2500)); return {hash: location.hash.match(/page=([^&]*)/)?.[1], body: document.querySelector('.wr-body')?.textContent.length}`);
where = 'work-from-article'; report.workFromArticle = await ev(`document.querySelector('[data-to-work]').click(); await new Promise(r=>setTimeout(r,3500)); const f=document.querySelector('.lp-float .lp-block')?.getBoundingClientRect(); return {page: location.hash.match(/page=([^&]*)/)?.[1], mid: f && Math.round(f.top+f.height/2)}`);
for (const u of ['#page=about', '#page=writing', '#sel=falcon', '#sel=toronto-society', '#work=index', '#flow=para', '#flow=para-tree', '#work=columns', '#hero=middle']) { await go(u, 2500); report[u] = await ev(`return {hScroll: document.documentElement.scrollWidth>innerWidth, h: document.documentElement.scrollHeight}`); }
console.log(JSON.stringify(report, null, 0));
console.log('ERRORS', errs.length); errs.forEach((e) => console.log(e));
kill(); process.exit(0);
