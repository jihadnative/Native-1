// Usage: node pdf.mjs <url> <out.pdf>
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
const TMP = tmpdir();
const [url, out] = process.argv.slice(2);
const port = 9333 + Math.floor(Math.random() * 400);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${TMP}/native-chrome-${port}`, 'about:blank'], { stdio: 'ignore' });
const kill = () => { try { chrome.kill('SIGKILL'); } catch {} };
setTimeout(() => { console.error('timeout'); kill(); process.exit(2); }, 240000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.navigate', { url });
await sleep(4000);
const r = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
if (!r.result) { console.error(JSON.stringify(r)); kill(); process.exit(1); }
(await import('node:fs')).writeFileSync(out, Buffer.from(r.result.data, 'base64'));
kill(); process.exit(0);
