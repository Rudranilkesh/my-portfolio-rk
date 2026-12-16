// All coordinates are in the 312 × 416 cells of campus-walk.webp.
// The silhouette follows the bottom of each bag, jacket or coat. Legs
// continue behind it, so these details never bend with the knees.
const costumes = [
  { hip: 163, width: 21, hem: "L200 219 Q176 209 149 214 L142 249 L66 238" },
  { hip: 159, width: 23, hem: "L186 208 L148 210 L139 232 L81 227" },
  { hip: 155, width: 21, hem: "L185 207 L145 210 L133 251 L58 226" },
  { hip: 174, width: 20, hem: "L235 274 L195 291 L178 202 L141 296 L84 272" },
  { hip: 153, width: 24, hem: "L199 214 L169 224 L137 208 L124 236 L53 234", cargo: true },
  { hip: 153, width: 18, hem: "L240 291 L188 311 L170 209 L137 325 L75 309 L107 224 L48 320 L5 324" },
  { hip: 152, width: 21, hem: "L203 201 L188 215 L153 200 L145 250 L61 238", dark: true },
  { hip: 152, width: 26, hem: "L202 210 L183 199 L174 239 L148 237 L143 258 L64 229" },
];

type Costume = typeof costumes[number];
type Walker = Costume & { body: HTMLCanvasElement };

export function makeWalkers(image: HTMLImageElement) {
  return costumes.map((costume, id) => {
    const body = document.createElement("canvas");
    body.width = 312;
    body.height = 328;
    const c = body.getContext("2d")!;
    c.clip(new Path2D("M0 0H312V175 " + costume.hem + " L0 180Z"));
    c.drawImage(image, id % 4 * 312, Math.floor(id / 4) * 416, 312, 416, 0, 0, 312, 416);
    return { ...costume, body };
  });
}

const sneaker = new Path2D("M-17 -6 Q-21 4 -20 19 L-19 24 Q1 26 32 24 Q46 23 46 16 Q46 10 33 9 L15 -6 Q12 -10 6 -5 Q-3 1 -17 -6Z");
const laces = new Path2D("M-19 17 Q16 22 45 15 M10 2 L17 -2 M14 6 L21 2 M18 10 L25 6 M-13 4 Q-7 13 7 14 M-16 5 L-11 12");
const pocket = new Path2D("M-14 32 L15 30 L16 58 L-12 60 Z M-13 39 L15 37");
const stride = 128;
export const cycleLength = stride * 2;
const hipHeight = 211;
const floor = 394;

function drawLeg(c: CanvasRenderingContext2D, walker: Walker, t: number, bob: number, back: boolean) {
  // Half a cycle in stance: cancel the body's forward motion exactly.
  // The swing starts and ends at the same velocity as the planted foot.
  const swing = Math.max(0, 2 * t - 1);
  const arc = Math.sin(Math.PI * swing);
  const travel = stride * (.5 - 2 * t + 2 * swing - Math.sin(2 * Math.PI * swing) / Math.PI);
  // Roll around the point of contact, first heel, then toe. Both angles
  // reach zero with zero slope when the sole lies flat.
  const heel = Math.max(0, 1 - t / .10);
  const toe = Math.max(0, (Math.min(t, .5) - .39) / .11);
  const angle = t < .5
    ? .27 * toe * toe * (3 - 2 * toe) - .16 * heel * heel * (3 - 2 * heel)
    : .055 + .215 * Math.cos(Math.PI * swing) + .25 * arc * arc * Math.cos(Math.PI * swing);
  const pivot = angle > 0 ? 37 : -17;
  const ankleX = travel + pivot * (1 - Math.cos(angle)) + 25 * Math.sin(angle);
  const ankleY = floor - 25 * Math.cos(angle) - pivot * Math.sin(angle) - 22 * arc * arc;
  const top = hipHeight + bob;
  const dy = ankleY - top;
  const length = Math.hypot(ankleX, dy);
  // Two equal bones. The knee always bends toward the direction of travel.
  const bend = Math.sqrt(Math.max(0, 85 ** 2 - length ** 2 / 4));
  const kx = ankleX / 2 + dy * bend / length;
  const ky = top + dy / 2 - ankleX * bend / length;
  const w = walker.width;
  const cuff = w * (w > 22 ? .95 : .82);
  const paper = walker.dark ? (back ? "#64635e" : "#86847e") : (back ? "#dfd9cc" : "#f7f2e7");
  c.save();
  c.translate(walker.hip, 0);
  c.lineJoin = "round";
  c.lineCap = "round";
  c.strokeStyle = "#191917";
  c.lineWidth = 3;
  c.save();
  c.translate(ankleX, ankleY);
  c.rotate(angle);
  c.fillStyle = back ? "#d9d5c9" : "#fcf8ef";
  c.fill(sneaker);
  c.stroke(sneaker);
  c.lineWidth = 1.65;
  c.stroke(laces);
  c.restore();

  // One uninterrupted outline through both joints. The folds follow the
  // knee and the cuff stays centred on the shoe throughout the swing.
  c.fillStyle = paper;
  c.beginPath();
  c.moveTo(-w, top - 12);
  c.quadraticCurveTo(-w - 2, top + 7, kx - w, ky - 6);
  c.lineTo(kx - w - 3, ky);
  c.lineTo(kx - w + 1, ky + 4);
  c.lineTo(ankleX - cuff - 2, ankleY - 7);
  c.lineTo(ankleX - cuff, ankleY + 1);
  c.quadraticCurveTo(ankleX, ankleY + 5, ankleX + cuff, ankleY - 2);
  c.lineTo(ankleX + cuff - 2, ankleY - 8);
  c.lineTo(ankleX + cuff + 1, ankleY - 12);
  c.lineTo(kx + w - 2, ky + 7);
  c.quadraticCurveTo(kx + w + 3, ky, kx + w - 3, ky - 11);
  c.lineTo(w, top - 13);
  c.quadraticCurveTo(0, top - 28, -w, top - 12);
  c.fill();
  c.stroke();
  c.lineWidth = 1.35;
  c.beginPath();
  c.moveTo(ankleX - cuff, ankleY - 6);
  c.lineTo(ankleX + cuff - 3, ankleY - 9);
  c.moveTo(kx - w, ky);
  c.lineTo(kx + 4, ky - 10);
  c.moveTo(kx - w + 3, ky + 5);
  c.lineTo(kx - 3, ky);
  c.moveTo(kx - w + 6, ky + 5);
  c.lineTo(ankleX - cuff + 5, ankleY - 7);
  for (let i = 0; i < 7; i++) {
    const f = .65 + i * .046;
    const x = kx * f - w + 2, y = top + (ky - top) * f;
    c.moveTo(x, y);
    c.lineTo(x + 9 + i % 3 * 4, y - 11);
  }
  c.stroke();
  if (walker.cargo && !back) {
    c.translate(0, top);
    c.rotate(-Math.atan2(kx, ky - top));
    c.stroke(pocket);
  }
  c.restore();
}

export function drawWalker(c: CanvasRenderingContext2D, walker: Walker, distance: number) {
  const t = distance / cycleLength % 1;
  const bob = 4 * Math.cos(4 * Math.PI * t);
  drawLeg(c, walker, (t + .5) % 1, bob, true);
  drawLeg(c, walker, t, bob, false);
  c.drawImage(walker.body, 0, bob);
}
