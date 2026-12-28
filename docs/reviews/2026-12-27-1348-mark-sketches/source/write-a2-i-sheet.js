// node write-a2-i-sheet.js > ../a2-round-4.html : every "i" on Q 1, large and at the top bar's real size.
const {QS,IS,word}=require('./a2-variants.js');
const FAMILIES=[['Avec un point rond',[['now','Original'],['ia','A'],['id','D'],['ie','E'],['if','F']]],['Avec une coupe droite',[['ib','B'],['ic','C'],['ig','G'],['ih','H']]]];
const svg=(k,h)=>{const w=496+IS[k][2]+4;return `<svg viewBox="-2 -6 ${w} 134" height="${h}" width="${h*w/134}">${word(QS.q4[1],k)}</svg>`};
process.stdout.write(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>A2 : les « i » avec le Q 1</title><style>
body{margin:0;padding:24px;background:#111315;color:#eef0f3;font:16px "Atkinson Hyperlegible Next",sans-serif}
h2{font-size:20px;margin:0 0 12px}.family{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:32px}
figure{margin:0;background:#191c1f;border-radius:16px;padding:16px 20px 18px;width:372px}figcaption{color:#babec3;font-weight:800;font-size:18px;margin-bottom:14px}
svg{fill:currentColor;display:block}svg+svg{margin-top:22px}</style>
${FAMILIES.map(([title,is])=>`<h2>${title}</h2><div class="family">${is.map(([k,l])=>`<figure><figcaption>${l}</figcaption>${svg(k,92)}${svg(k,31)}</figure>`).join('')}</div>`).join('')}</html>`);
