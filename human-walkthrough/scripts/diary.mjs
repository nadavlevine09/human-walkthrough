// Usage: node diary.mjs <folder with diary.json and screenshots>  -> writes index.html
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
const dir = process.argv[2];
const d = JSON.parse(readFileSync(join(dir, 'diary.json'), 'utf8'));
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const missing = new Set();
const shot = s => {
  if (!s) return '';
  const f = basename(s);
  if (!existsSync(join(dir, f))) { missing.add(f); return `<p class="m">Missing: ${e(f)}</p>`; }
  return `<a href="${e(encodeURIComponent(f))}"><img src="${e(encodeURIComponent(f))}" alt="Screenshot ${e(f)}"></a>`;
};
const link = u => /^https?:\/\//.test(u ?? '') ? ` <a href="${e(u)}">source</a>` : '';
const findings = (d.findings ?? []).map(f => `<li><div>${shot(f.shot)}</div><div><h3>${e(f.problem)}</h3>
<blockquote>${e(f.thought)}</blockquote><p><b>Fix:</b> ${e(f.fix)}</p><p class="m">${e(f.label)}${link(f.source)}</p></div></li>`).join('');
const visitors = (d.visitors ?? []).map(v => `<section><h2>${e(v.persona)}</h2><p><b>Trying to:</b> ${e(v.task)}</p>
<p><b>After five seconds:</b> ${e(v.fiveSeconds)}</p><ol>${(v.steps ?? []).map(s => `<li${s.stuck ? ' class="stuck"' : ''}><div>${shot(s.shot)}</div><div>
<h3>${e(s.where)}</h3><blockquote>${e(s.thought)}</blockquote>${s.expected ? `<p><b>Expected:</b> ${e(s.expected)}<br><b>Got:</b> ${e(s.happened)}</p>` : ''}
<p class="m">${e(s.feeling)}${s.stuck ? ', stuck here' : ''}${v.leftAt === s.n ? ', would leave here' : ''}</p></div></li>`).join('')}</ol>
<p><b>Would tell a friend:</b> ${e(v.wouldTellAFriend)}</p></section>`).join('');
writeFileSync(join(dir, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>${e(d.title)}</title><style>:root{color-scheme:light dark}body{font:16px/1.5 system-ui;max-width:860px;margin:auto;padding:24px}
ol{list-style:none;padding:0}li{display:grid;grid-template-columns:200px 1fr;gap:20px;padding:20px 0;border-top:1px solid #8886}
img{width:100%;border:1px solid #8886;border-radius:8px}h3{margin:0}blockquote{margin:8px 0;font-size:1.15em}.m{opacity:.7}.stuck h3::after{content:" (stuck)";color:#c33}
@media(max-width:560px){li{grid-template-columns:110px 1fr}}</style><h1>${e(d.title)}</h1>
<p class="m">Simulated visitors. Treat these as likely problems to check, not proof of what real people do.</p>
<h2>Fix first</h2><ol>${findings}</ol>${visitors}</html>`);
console.log(join(dir, 'index.html'));
if (missing.size) { console.error('Missing screenshots:', [...missing].join(', ')); process.exitCode = 1; }
