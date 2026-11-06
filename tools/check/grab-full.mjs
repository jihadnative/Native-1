// Full-length screenshot of a live article: node grab-full.mjs <url> <out.png> [maxHeight]
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
const TMP = tmpdir();
import fs from 'node:fs';
const [url, out, maxH = '9000'] = process.argv.slice(2);
const port = 9533 + Math.floor(Math.random() * 150);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', `--user-data-dir=${TMP}/native-chrome-${port}`, 'about:blank'], { stdio: 'ignore' });
const kill = () => { try { chrome.kill('SIGKILL'); } catch {} };
setTimeout(() => { console.log('timeout'); kill(); process.exit(2); }, 200000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
await send('Page.navigate', { url }); await sleep(6000);
// Walk down the page so lazy images load, then back up.
await ev(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,180));}scrollTo(0,0);})()`);
await sleep(2500);
// Fixed bars and cookie banners would repeat down the long capture: let them sit in the flow instead.
await ev(`document.querySelectorAll('*').forEach(e=>{const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.position='absolute';});1`);
const H = Math.min(+maxH, await ev('document.documentElement.scrollHeight'));
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: H, deviceScaleFactor: 2, mobile: false });
await sleep(2500);
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: H, scale: 1 } });
fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
console.log(JSON.stringify({ title: await ev('document.title'), H })); kill(); process.exit(0);
