// node write-icons.js <folder> : Q 1 as app icons (SVG). The app icons take the word's cut (12); only the favicon keeps the wider one (17), for 16 to 48 px. The mark's centre is set by eye at (52.5,52.5), between the disc's centre and the corner.
const fs=require('fs'),path=require('path'),{QS}=require('./a2-variants.js');
const SIZE=512,SCALE=2.6,C=52.5,CUT=12,mark=QS.q4[1],tinyMark=QS.q4[2],MARK='#eef0f3',GROUND='#191c1f'; // DESIGN roles: main text on bar
const g=(fill,scale=SCALE,drawing=mark)=>`<g fill="${fill}" transform="translate(${SIZE/2-C*scale} ${SIZE/2-C*scale}) scale(${scale})">${drawing}</g>`;
const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">${body}</svg>`;
const icons={maskable:svg(`<rect width="512" height="512" fill="${GROUND}"/>`+g(MARK)),any:svg(`<circle cx="256" cy="256" r="256" fill="${GROUND}"/>`+g(MARK,2.9)),monochrome:svg(g('#000')),favicon:svg(`<rect width="512" height="512" rx="112" fill="${GROUND}"/>`+g(MARK,3.7,tinyMark))};
for(const [name,content] of Object.entries(icons))fs.writeFileSync(path.join(process.argv[2],name+'.svg'),content);
// gate: farthest point of the mark from the icon's centre, against the safe zone (40 %)
const far=Math.max(50+Math.hypot(C-50,C-50),...[[100,100-CUT/2*Math.SQRT2],[100-CUT/2*Math.SQRT2,100]].map(([x,y])=>Math.hypot(x-C,y-C)))*SCALE;
const lum=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return ((x+.05)/(y+.05)).toFixed(2)};
console.log(`safe zone: ${far.toFixed(1)} of ${(SIZE*.4).toFixed(1)}`,`| mark on bar ${ratio(MARK,GROUND)}:1, on app ground ${ratio(MARK,'#111315')}:1`);
