// Variants of A2's Q (away from Qobuz's record: same disc, same 45-degree bar) and of its "i". 100-unit grid, disc centre (50,50), r 50.
const {p,T,Q,u,n,i,cc,y}=require('./marks.js').parts;
const r=v=>+v.toFixed(2),edge=(v,R=50)=>r(Math.sqrt(R*R-(v-50)**2)); // half chord of the disc at v
// k = cut width; every variant takes it, so the small mark can have a wider cut than the word
// 1 upright: the cut stands up like those of u and n, right of centre, and leaves the disc downward
const upright=(k,c=66,top=50,end=120)=>{const a=c-k/2,b=c+k/2;return p(`M${b} ${r(50+edge(b))} V${top} H${a} V${r(50+edge(a))} A50 50 0 1 1 ${b} ${r(50+edge(b))} Z`)+p(`M${a} ${r(50+edge(a)-2)} H${b} V${end} H${a} Z`)};
// 2 foot: the cut lies flat like c's; the tail is a foot on the baseline
const foot=(k,t=64,end=114)=>{const b=t+k;return p(`M${r(50+edge(t))} ${t} H50 V${b} H${r(50+edge(b))} L${r(50+edge(b))} ${b} H${end} V100 H50 A50 50 0 1 1 ${r(50+edge(t))} ${t} Z`)};
// 3 slice: one cut goes right through, and the slice slides down
const slice=(k,c=68,d=20)=>{const a=c-k/2,b=c+k/2;return p(`M${a} ${r(50-edge(a))} A50 50 0 1 0 ${a} ${r(50+edge(a))} Z`)+p(`M${b} ${r(50-edge(b)+d)} A50 50 0 0 1 ${b} ${r(50+edge(b)+d)} Z`)};
// 4 corner: the disc has one square corner, the cut points to it and stays inside
const corner=(k)=>{const h=k/2*Math.SQRT2;return p(`M50 0 A50 50 0 0 1 100 50 V${r(100-h)} L${r(50+h)} 50 L50 ${r(50+h)} L${r(100-h)} 100 H50 A50 50 0 0 1 50 0 Z`)};
// 5 soft square: the first cut, on a body that is not a disc
const soft=(k,R=30)=>{const h=r(k/2*Math.SQRT2),e=r(100-R+R*Math.SQRT1_2),q=r(k/2*Math.SQRT1_2);return p(`M${r(e+q)} ${r(e-q)} L${r(52+q)} ${r(52-q)} L${r(52-q)} ${r(52+q)} L${r(e-q)} ${r(e+q)} A${R} ${R} 0 0 1 ${100-R} 100 H${R} A${R} ${R} 0 0 1 0 ${100-R} V${R} A${R} ${R} 0 0 1 ${R} 0 H${100-R} A${R} ${R} 0 0 1 100 ${R} V${100-R} A${R} ${R} 0 0 1 ${r(e+q)} ${r(e-q)} Z`)+p(`M${r(e+q)} ${r(e-q)} L${r(e+q+13)} ${r(e-q+13)} L${r(e-q+13)} ${r(e+q+13)} L${r(e-q)} ${r(e+q)} Z`)};
const QS={now:['Q actuel',Q(12),Q(18,1,70)],q1:['1 debout',upright(12),upright(18,66,50,116)],q2:['2 pied',foot(12),foot(16,60,112)],q3:['3 tranche',slice(12),slice(15)],q4:['4 coin',corner(12),corner(17)],q5:['5 carré doux',soft(12),soft(18)]};
// i: [label, svg, width]
const IS={now:['i actuel',i(),28],
 ia:['a point = fût',p('M0 38 H30 V100 H0 Z')+'<circle cx="15" cy="13" r="15"/>',30],
 ib:['b coupe droite',p('M0 0 H34 V24 H0 Z M0 36 H34 V100 H0 Z'),34],
 ic:['c coupe, tête ronde',p('M0 24 V17 A17 17 0 0 1 34 17 V24 Z M0 36 H34 V100 H0 Z'),34],
 id:['d point large',p('M0 44 H36 V100 H0 Z')+'<circle cx="18" cy="17" r="18"/>',36]};
// Round 3. i: rounded feet, on the first i and on C (round feet go 2 past the baseline)
const dot='<circle cx="14" cy="11" r="15"/>',head='M0 24 V17 A17 17 0 0 1 34 17 V24 Z ';
Object.assign(IS,{
 ie:['E',p('M0 32 H28 V88 A14 14 0 0 1 0 88 Z')+dot,28],
 if:['F',p('M0 32 H28 V100 A28 28 0 0 1 0 72 Z')+dot,28],
 ig:['G',p(head+'M0 36 H34 V85 A17 17 0 0 1 0 85 Z'),34],
 ih:['H',p(head+'M0 36 H34 V100 A34 34 0 0 1 0 66 Z'),34],
 ij:['J',p('M0 24 A24 24 0 0 1 24 0 H34 V24 Z M0 36 H34 V76 A24 24 0 0 1 10 100 H0 Z'),34]});
// Round 3. Q 3: a thinner slice, then the slice tilted so that it slides toward the lower right, where a Q has its tail
const tilt=(g,a)=>`<g transform="rotate(${a} 50 50)">${g}</g>`;
Object.assign(QS,{q3a:['3a',slice(12,76,22),slice(15,75,22)],q3b:['3b',tilt(slice(12,68,20),-35),tilt(slice(15,68,20),-35)],q3c:['3c',tilt(slice(12,76,24),-45),tilt(slice(15,75,24),-45)]});
// Q 1 with its two 45-degree tips rounded (radius c; tangent length c / tan 22.5)
const cornerSoft=(k,c)=>{const h=k/2*Math.SQRT2,t=c/Math.tan(Math.PI/8),q=t*Math.SQRT1_2,A=`A${c} ${c} 0 0 1`;return p(`M50 0 A50 50 0 0 1 100 50 V${r(100-h-t)} ${A} ${r(100-q)} ${r(100-h-q)} L${r(50+h)} 50 L50 ${r(50+h)} L${r(100-h-q)} ${r(100-q)} ${A} ${r(100-h-t)} 100 H50 A50 50 0 0 1 50 0 Z`)};
QS.q1s=['1 adouci',cornerSoft(12,2.5),cornerSoft(17,3.5)];
// Round 5: A's stem halfway to D's (30 and 36), dot as wide as the stem, same 10-unit gap under it
IS.ak=['A élargi',p('M0 41 H33 V100 H0 Z')+'<circle cx="16.5" cy="14.5" r="16.5"/>',33];
// gaps between the six letters: EVEN as computed; BY_EYE tighter beside round or slanted sides, wider between the two straight ones (i, n)
const EVEN=[10,8,8,8,8],BY_EYE=[7,8,9,6,6];
const word=(q,ik,g=EVEN)=>{const [,I,w]=IS[ik],U=100+g[0],i0=U+90+g[1],N=i0+w+g[2],C=N+90+g[3],Y=C+80+g[4];return T(0,q)+T(U,u(12))+T(i0,I)+T(N,n(12))+T(C,cc(12))+T(Y,y(12))};
module.exports={QS,IS,word,EVEN,BY_EYE};
