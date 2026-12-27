// The picture each project shows in the home page's work list on a phone: one
// whole piece of a working page (a card, a list), cut from the phone capture
// at its full 780 px, so nothing is sliced through and the words are sharp.
// Numbers are CSS px on the 390 px wide capture: [page key, left, top, right,
// bottom]. Look at them again after new captures of these pages.
//
//   node scripts/shots-phone.mjs
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const CUTS = {
  diwan: { ar: ['adm-dash', 10, 312, 380, 615], en: ['adm-dash', 10, 367, 380, 681] },
  booking: { ar: ['bookings', 6, 312, 384, 681], en: ['bookings', 6, 332, 384, 701] },
  baydar: { ar: ['dashboard', 6, 194, 384, 777], en: ['dashboard', 6, 216, 384, 799] },
  grad: { ar: ['stu-dash', 6, 71, 384, 612], en: ['stu-dash', 6, 71, 384, 612] },
  lamma: { ar: ['adm-dash', 6, 311, 384, 572], en: ['adm-dash', 6, 349, 384, 662] },
};

const out = {};
for (const [folder, langs] of Object.entries(CUTS)) {
  out[folder] = {};
  for (const [lang, [key, l, t, r, b]] of Object.entries(langs)) {
    const file = `work-${lang}-m.webp`;
    const box = { left: l * 2, top: t * 2, width: (r - l) * 2, height: (b - t) * 2 };
    const i = await sharp(`public/shots/${folder}/${key}-${lang}-m.webp`).extract(box).webp({ quality: 90, effort: 6 }).toFile(`public/shots/${folder}/${file}`);
    out[folder][lang] = { file, w: box.width, h: box.height };
    console.log(folder, lang, `${box.width}x${box.height}`, `${Math.round(i.size / 1024)}KB`);
  }
}
writeFileSync('content/shots-phone.json', `${JSON.stringify(out, null, 2)}\n`);
