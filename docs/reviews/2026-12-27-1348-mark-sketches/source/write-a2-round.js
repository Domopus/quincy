// node write-a2-round.js <qobuz-symbol.png> <2|3> > ../a2-round.html (round 2) or ../a2-round-3.html : A2's Q and "i" variants beside Qobuz's symbol, still and turning.
const fs=require('fs'),{QS,IS,word}=require('./a2-variants.js');
const qobuz=`data:image/png;base64,${fs.readFileSync(process.argv[2]).toString('base64')}`;
const svg=(v,g,h,c='')=>{const[, ,w,H]=v.split(' ').map(Number);return `<svg class="${c}" viewBox="${v}" height="${h}" width="${h*w/H}">${g}</svg>`};
const V='-24 -24 148 148',W='0 -8 536 138';
const quincy=(k,l)=>({l,d:(z,c)=>svg(V,`<g class="${c}">${QS[k][2]}</g>`,z),w:word(QS[k][1],'now')});
const ROUND={2:{q:[['now','A2 actuel'],['q4','1'],['q5','2'],['q3','3']],i:[['now','i actuel'],['ia','A'],['ib','B'],['ic','C'],['id','D']],w:[['q4','Q 1']]},
 3:{q:[['now','A2 actuel'],['q3','3'],['q3a','3 bis']],i:[['now','i actuel'],['ic','C'],['ie','E'],['if','F'],['ig','G'],['ih','H']],w:[['now','Q actuel'],['q3a','Q 3 bis']]}}[process.argv[3]||2];
const cols=[{l:'Qobuz',d:(z,c)=>`<img src="${qobuz}" width="${z}" height="${z}" class="${c}">`},...ROUND.q.map(([k,l])=>quincy(k,l))];
const icon=(o,c)=>`<span class="icon">${o.d(74,c)}</span>`;
const row=(t,f)=>`<tr><th>${t}</th>${cols.map(o=>`<td>${f(o)}</td>`).join('')}</tr>`;
const is=ROUND.i;
process.stdout.write(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>A2 : petit Q et « i »</title><style>
body{margin:0;padding:24px;background:#111315;color:#eef0f3;font:16px "Atkinson Hyperlegible Next",sans-serif;width:max-content}
h2{font-size:22px;margin:0 0 12px}h2+table{margin-bottom:36px}table{border-collapse:collapse}th{color:#babec3;font-weight:400;text-align:left;width:130px}thead th{color:#eef0f3;font-weight:800;font-size:20px;text-align:center}
td{width:205px;height:120px;text-align:center;border-top:1px solid #2c3034}svg{fill:currentColor;vertical-align:middle}img{vertical-align:middle}
.icon{display:inline-flex;width:96px;height:96px;border-radius:50%;background:#262a2e;align-items:center;justify-content:center}
.sizes>*{margin:0 7px}.bar{background:#191c1f;height:56px;display:flex;align-items:center;padding-left:16px}
.turn{animation:t 1.4s cubic-bezier(.65,0,.35,1) infinite}svg .turn{transform-origin:50px 50px}@keyframes t{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.turn{animation:b 2s ease-in-out infinite}@keyframes b{50%{opacity:.4}}}
</style><h2>Le petit Q</h2><table><thead><tr><th></th>${cols.map(o=>`<th>${o.l}</th>`).join('')}</tr></thead>
${row("À l'arrêt",o=>icon(o,''))}${row('En rotation',o=>icon(o,'turn'))}${row('48, 32, 16 px',o=>`<span class="sizes">${[48,32,16].map(z=>o.d(z*(o.w?1.3:1),'')).join('')}</span>`)}${row('Dans la barre',o=>o.w?`<div class="bar">${svg(W,o.w,32)}</div>`:'')}</table>
<h2>Le « i »</h2><table><thead><tr><th></th>${is.map(([,l])=>`<th>${l}</th>`).join('')}</tr></thead>
<tr><th>De près</th>${is.map(([k])=>`<td>${svg('106 -6 227.5 112',word('',k),88)}</td>`).join('')}</tr>
${ROUND.w.map(([q,l])=>`<tr><th>Mot, ${l}</th>${is.map(([k])=>`<td>${svg(W,word(QS[q][1],k),50)}</td>`).join('')}</tr><tr><th>Dans la barre</th>${is.map(([k])=>`<td><div class="bar">${svg(W,word(QS[q][1],k),32)}</div></td>`).join('')}</tr>`).join('')}</table></html>`);
