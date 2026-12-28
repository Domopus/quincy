// Q 1 with the "i" A: as it was, with a wider stem, then with the spacing set by eye.
const {QS,IS,word,EVEN,BY_EYE}=require('./a2-variants.js');
const L=[['a','i A','ia',EVEN],['a-wide','A élargi','ak',EVEN],['a-wide-spaced','A élargi + espaces','ak',BY_EYE]];
const o=L.map(([id,label,k,gaps])=>({id,label,word:{viewBox:`0 -8 ${456+IS[k][2]+gaps.reduce((sum,gap)=>sum+gap)} 138`,svg:word(QS.q4[1],k,gaps)},small:{viewBox:'-5 -5 112 112',svg:QS.q4[1]}}));
process.stdout.write(`/** A2's candidate words, generated while exploring (docs/reviews/2026-12-27-1348-mark-sketches/ideas.md). Removed once one is chosen. */
export interface MarkDrawing {
  viewBox: string;
  svg: string;
}

export interface Finalist {
  id: string;
  label: string;
  word: MarkDrawing;
  small: MarkDrawing;
}

export const FINALISTS: Finalist[] = ${JSON.stringify(o,null,2)};
`);
