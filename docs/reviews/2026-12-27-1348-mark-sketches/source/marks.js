const o=require('../../../../app/node_modules/opentype.js'),fs=require('fs');const f=(b=>o.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)))(fs.readFileSync(__dirname+'/../../../../app/node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-800-normal.woff'));
const p=(d,x='')=>`<path d="${d}" fill-rule="evenodd" ${x}/>`;
const s=(d,w)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linejoin="round"/>`;
const T=(x,g,y=0)=>`<g transform="translate(${x} ${y})">${g}</g>`;
const rr=n=>n.toFixed(2);
// A: solids, each with one cut (k = cut width, L = cut length). 100-unit height
function Q(k=12,tail=1,end=80){const h=k/2,q=Math.SQRT1_2,P=(t,n)=>`${rr(50+(t+n)*q)} ${rr(50+(t-n)*q)}`;const e=Math.sqrt(2500-h*h);
 return p(`M${P(e,h)} L${P(4,h)} L${P(4,-h)} L${P(e,-h)} A50 50 0 1 1 ${P(e,h)} Z`)+(tail?p(`M${P(e,h+2)} L${P(end,h+2)} L${P(end,-h-2)} L${P(e,-h-2)} Z`):'');}
const u=(k,L=50)=>p(`M0 0 H${45-k/2} V${L} H${45+k/2} V0 H90 V55 A45 45 0 0 1 0 55 Z`);
const n=(k,L=50)=>p(`M0 100 H${45-k/2} V${100-L} H${45+k/2} V100 H90 V45 A45 45 0 0 0 0 45 Z`);
const i=()=>p('M0 32 H28 V100 H0 Z')+`<circle cx="14" cy="11" r="15"/>`;
const cc=(k)=>p(`M80 0 H50 A50 50 0 0 0 50 100 H80 V${50+k/2} H36 V${50-k/2} H80 Z`);
const y=(k)=>p(`M0 0 H${46-k/2} V34 H${46+k/2} V0 H94 L42 126 H12 L32 78 Z`);
const row=k=>T(0,Q(k||12))+T(110,u(k))+T(208,i())+T(244,n(k))+T(342,cc(k))+T(430,y(k));
const block=k=>T(0,Q(k||12,0))+T(108,u(k))+T(206,i())+T(4,n(k),110)+T(104,cc(k),110)+T(188,p('M0 0 H36 V34 H48 V0 H84 L50 100 H20 L29 74 Z'),110);
const name=(x,yy,z)=>`<path d="${f.getPath('Quincy',x,yy,z,{letterSpacing:-.01}).toPathData(2)}"/>`;
// B
const B=s('M53 0 V66 C53 88 68 100 92 100',13)+`<circle cx="29.5" cy="27" r="23.5" fill="none" stroke="currentColor" stroke-width="13"/>`+s('M78 0 V31 a19 19 0 0 0 38 0 V0',13)+s('M141 0 V54',13)+'<circle cx="141" cy="-20" r="9"/>'+s('M166 54 V23 a19 19 0 0 1 38 0 V54',13)+s('M265 10 a23.5 23.5 0 1 0 0 34',13)+s('M287 0 V31 a19 19 0 0 0 38 0',13)+s('M325 0 V66 C325 88 310 100 286 100',13);
const b=s('M52 0 V72 C52 92 62 101 78 101',15)+`<circle cx="29" cy="27" r="22.5" fill="none" stroke="currentColor" stroke-width="15"/>`+s('M80 0 V30 a22 22 0 0 0 44 0 M124 0 V72 C124 92 114 101 98 101',15);
// C
const C=(()=>{const R=50,r=23,x=14,a=Math.sqrt(R*R-x*x),q=Math.sqrt(r*r-x*x),d=26;
 return p(`M${50+x} ${rr(50-a)} A${R} ${R} 0 1 0 ${50+x} ${rr(50+a)} V${rr(50+q)} A${r} ${r} 0 1 1 ${50+x} ${rr(50-q)} Z`)+T(0,p(`M${50+x} ${rr(50-a)} A${R} ${R} 0 0 1 ${50+x} ${rr(50+a)} V${rr(50+q)} A${r} ${r} 0 0 0 ${50+x} ${rr(50-q)} Z`),d)})();
// D
const Dm=p('M50 0 C77 0 95 18 100 44 C104 68 116 88 140 100 H50 A50 50 0 0 1 50 0 Z M50 31 a19 19 0 1 0 .01 0 Z');
const R13=[[0,0],[33,0],[66,-24],[99,0]].map(([x,yy])=>T(x,p('M0 84 V32 a12 12 0 0 1 24 0 V84 Z'),yy)).join('')+p('M-9 93 H132 V108 H-9 Z');
const M={ // word [viewBox,svg], small [viewBox,svg]
 A0:[['0 -8 526 138',row(0)],['-4 -4 118 118',Q(14)]],
 A:[['0 -8 526 138',row(12)],['-5 -5 112 112',Q(18,1,70)],['-2 -6 280 218',block(12)]],
 B:[['0 -30 334 138',B],['-3 -10 138 130',b]],
 C:[['0 0 440 128',C+T(124,name(0,92,92))],['-14 -2 128 128',C]],
 D:[['0 -14 470 128',Dm+T(152,name(0,82,92))],['-2 -22 144 144',Dm]],
 R13:[['-9 -24 480 134',R13+T(150,name(0,92,92))],['-14 -20 151 144',R13]],
};
module.exports={...M,parts:{p,T,Q,u,n,i,cc,y}};
if(require.main===module){
const sv=([v,g],h,c='#000',x='')=>{const[, ,w,hh]=v.split(' ').map(Number);return `<svg viewBox="${v}" height="${h}" width="${h*w/hh}" style="color:${c};fill:${c};${x}">${g}</svg>`};
const order=process.argv[3].split(',');const lab=(process.argv[4]||process.argv[3]).split(',');
let extra=fs.existsSync(__dirname+'/current-mark.json')?JSON.parse(fs.readFileSync(__dirname+'/current-mark.json')):{};
const all={...M,...extra};
const h=order.map((k,j)=>{const m=all[k],sm=m[1];const ic=(z,b='#191c1f')=>`<span style="width:${z}px;height:${z}px;border-radius:50%;background:${b};display:inline-flex;align-items:center;justify-content:center">${sv(sm,z*.5,'#eef0f3')}</span>`;
return `<section><b>${lab[j]}</b><div class=big>${sv(m[0],110)}${m[2]?sv(m[2],130,'#000','margin-left:34px'):''}</div><div class=ph><div class=bar>${sv(m[0],k=='B'?36:32,'#eef0f3')}</div><div class=home>${ic(96)}${ic(56)}<i>${sv(sm,48,'#eef0f3')}</i><i>${sv(sm,32,'#eef0f3')}</i><i>${sv(sm,16,'#eef0f3')}</i></div></div></section>`}).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf-8><style>body{margin:0;background:#fff;width:1300px}section{display:flex;align-items:center;gap:30px;padding:22px 30px;border-bottom:1px solid #ddd;position:relative}b{font:600 20px sans-serif;color:#666;width:70px}.big{width:680px;display:flex;align-items:center}.ph{width:412px;background:#111315}.bar{height:56px;background:#191c1f;display:flex;align-items:center;padding-left:16px}.home{display:flex;gap:18px;align-items:center;padding:18px 16px;background:#3a4650}</style>${h}`);}
