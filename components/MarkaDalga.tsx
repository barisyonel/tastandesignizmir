/** Logodaki t ve d'nin tabanını sağa uzatıp dalgaya çevirir. Birimler logonun kendi ölçüsüdür (212 x 351). */
const T = "M43 0H68Q78 0 78 10V222.5A82.5 82.5 0 0 0 160.5 305H215V350H160.5A127.5 127.5 0 0 1 33 222.5V127H11Q1 127 1 117V92Q1 82 11 82H33V10Q33 0 43 0Z";
const D = "M95 82H151Q161 82 161 92V117Q161 127 151 127H138Q128 127 128 137V234A19.5 19.5 0 0 0 167 234V10Q167 0 177 0H200Q210 0 210 10V299H162A76.5 76.5 0 0 1 85.5 222.5V92Q85.5 82 95 82Z";

const EKSEN = 302, YARICAP = 430, ACI = (34 * Math.PI) / 180;

/** Eşmerkezli yaylarla çizilir; iki şeridin arasındaki boşluk logodaki gibi hep aynı kalır. */
function serit(kayma: number) {
  let x = 300, y = EKSEN, yon = 0;
  const n = (v: number) => v.toFixed(1);
  let d = `M205 ${n(EKSEN + kayma)}H${x}`;
  // yon: aşağı doğru pozitif. İlk yay aşağı döner, sonra tepe ve çukurlar sırayla gelir.
  for (let k = 0; k < 16; k++) {
    const s = k % 2 ? -1 : 1, hedef = s * ACI;
    x += s * YARICAP * (Math.sin(hedef) - Math.sin(yon));
    y += s * YARICAP * (Math.cos(yon) - Math.cos(hedef));
    yon = hedef;
    const r = YARICAP - s * kayma;
    d += `A${n(r)} ${n(r)} 0 0 ${s > 0 ? 1 : 0} ${n(x - Math.sin(yon) * kayma)} ${n(y + Math.cos(yon) * kayma)}`;
  }
  return d;
}

export function MarkaDalga() {
  return (
    <svg className="dalga" viewBox="0 0 212 351" aria-hidden="true" focusable="false">
      <g className="dalga-d"><path d={D} /><path className="dalga-serit" pathLength={1} d={serit(-24.5)} strokeWidth={43} /></g>
      <g className="dalga-t"><path d={T} /><path className="dalga-serit" pathLength={1} d={serit(25.5)} strokeWidth={45} /></g>
    </svg>
  );
}
