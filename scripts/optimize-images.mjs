// Converts the original Tao Fit assets (assets-original/, kept out of git) into
// compressed WebP files in public/img at the widths the layout actually uses.
// Run: node scripts/optimize-images.mjs
import sharp from "sharp";
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SRC = "assets-original";
const OUT = "public/img";

// name: [source file, widths[], quality, options]
const MAP = {
  hero: ["2020_04_6C9A4207.jpg", [768, 1280, 1440, 1920], 72],
  teacher: ["2022_10_lucas-galliot-teacher.jpg", [560, 960], 74],
  shili: ["2025_12_qigong-studio-shili-bali.webp", [560, 900], 74],
  lucas: ["2026_02_taofit-coaching-profile-arms-crossed-glasses-bali.webp", [560, 1000], 76],
  "lucas-heart": ["2022_10_lucas-galliot.jpg", [640, 1200], 74],
  yiquan: ["2026_02_taofit-qigong-retreat-bali-yin-yang-training-scaled.webp", [640, 1100], 72],
  qigong: ["2022_10_qi-gong-bali-1.jpg", [800, 1400], 74],
  kungfu: ["2020_03_P1144126-scaled.jpg", [800, 1600], 74],
  "seal-yiquan": ["2022_09_IMG_7467.jpg", [320], 80],
  "seal-kungfu": ["2022_09_kung-fu-wu-shu-1.jpeg", [480], 80],
  "seal-qigong": ["2020_03_yin-yang-symbol-25071.jpg", [320], 80],
  "flow-reset": ["2026_02_foundation-reset-qigong-bali-grounding.jpg.webp", [480, 800], 74],
  "flow-structure": ["2026_02_internal-strength-structure-qigong-adjustment-bali-scaled.webp", [480, 800], 72],
  "flow-power": ["2026_02_foundation-reset-qigong-flow-bali-morning-practice.webp", [480, 800], 74],
  "path-mastery": ["2025_12_taofit-mastery-retreat-bali-internal-power-lucas-galliot-scaled.webp", [480, 760], 72],
  "path-yinyang": ["2025_12_taofit-internal-skill-intensive-bali-structural-training-lucas-galliot-1-scaled.webp", [480, 760], 72],
  "path-immersion": ["2025_12_taofit-qigong-immersion-bali-advanced-flow-lucas-galliot-scaled.webp", [480, 760], 72],
  "path-reset": ["2025_12_taofit-qigong-reset-retreat-bali-soft-energy-lucas-galliot-scaled.webp", [480, 760], 72],
  "practice-zhan": ["2025_12_zhan-zhuang-qigong-yiquan-bali-taofit.webp", [480, 800], 76],
  "practice-shili": ["2026_02_slow-power-movement-open-arms-ricefield-mountain-bali-taofit.webp", [480, 746], 76],
  "practice-breath": ["2026_02_natural-breath-training-open-chest-ricefield-bali-taofit.jpg", [480, 800], 74],
  "day-pavilion": ["2026_02_your-daily-schedule-standing-practice-bamboo-pavilion-taofit-bali.webp", [800, 1400], 72],
  "day-group": ["2026_02_your-morning-practice-internal-power-standing-group-bamboo-pavilion-taofit-bali.webp", [480, 800], 72],
  "day-reset": ["2026_02_your-morning-practice-nervous-system-reset-lying-guided-taofit-bali.webp", [480, 800], 72],
  "day-beach": ["2026_02_taofit-bali-martial-arts-training-beach-canggu-scaled.webp", [480, 800], 72],
  "stay-suom": ["2026_10_suom-premium-apartment-bedroom-balcony-bathtub-bali.webp", [640, 1100], 74],
  "stay-studio": ["2026_02_taofit-coaching-studio-berawa-bagua-yinyang-bali-scaled.webp", [480, 800], 72],
  "stay-spa": ["2026_02_pexels-photo-9336025-9336025-scaled.jpg", [480, 800], 72],
  "stay-nuhuman": ["2026_10_nu-human-wellness-cold-bath-sauna-bali.webp", [480, 800], 74],
  "stay-meals": ["2026_10_qigong-retreat-bali-healthy-meals-garden.webp", [480, 800], 74],
  "stay-beach": ["2026_02_taofit-coaching-morabito-beach-sunset-villas-bali.webp", [480, 800], 74],
  "stay-gym": ["2026_10_qigong-retreat-bali-nu-human-training-room.webp", [480, 800], 74],
  "class-daily": ["2026_02_daily-qigong-training-private-retreat-bali-scaled.webp", [640, 1000], 72],
  "faq": ["2026_02_taofit-private-qigong-retreat-bali-morning-practice-scaled.webp", [560, 960], 72],
  "rev-alain": ["2020_03_IMG_7892.jpg", [480, 760, 1125], 72],
  "rev-jeanvalere": ["2020_03_IMG_7891.jpg", [480, 582], 76],
  "rev-othman": ["2020_03_IMG_7890.jpg", [480, 760, 1125], 72],
    "rev-jc": ["2022_12_Jean-christophe-Conticello.jpg", [480, 900, 1600], 72],
  "rev-melissa": ["2026_02_testimony-melissa-master-retreat-qi-gong-bali.jpg", [480, 760, 1200], 72],
  "rev-anthony": ["2026_02_anthony-master-retreat-qi-gong-bali-testimony.jpg", [480, 760, 1279], 72],
  "cert-wushu": ["2020_03_48395892_212474766230824_9112158458634829824_o.jpg", [200], 82],
  "cert-europa": ["2020_03_Screen-Shot-2020-03-31-at-8.52.49-PM.png", [320], 82],
  "cert-yiquan": ["2020_03_images.png", [200], 82],
  "cert-ministere": ["2020_03_logo-ministere-des-sports_2.jpg", [360], 82],
  "cert-faemc": ["2020_03_logo.png", [123], 85],
  logo: ["logo.png", [96, 192, 400], 88, { alpha: true }],
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let total = 0;
const report = [];
const dims = {};
for (const [name, [file, widths, quality, opts = {}]] of Object.entries(MAP)) {
  const src = join(SRC, file);
  const meta = await sharp(src).metadata();
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const out = join(OUT, widths.length > 1 ? `${name}-${w}.webp` : `${name}.webp`);
    await sharp(src)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, smartSubsample: true, alphaQuality: opts.alpha ? 90 : 100 })
      .toFile(out);
    const info = await sharp(out).metadata();
    dims[out.replace(/^.*[\\/]/, "").replace(/\.webp$/, "")] = [info.width, info.height];
    const size = statSync(out).size;
    total += size;
    report.push(`${(size / 1024).toFixed(0).padStart(5)} KB  ${out}`);
  }
}
// Favicon / apple icon from the logo seal
await sharp(join(SRC, "logo.png")).resize(180, 180).png({ compressionLevel: 9, palette: true }).toFile("app/apple-icon.png");
await sharp(join(SRC, "logo.png")).resize(64, 64).png({ compressionLevel: 9, palette: true }).toFile("app/icon.png");
writeFileSync("lib/img-dims.json", JSON.stringify(dims));
console.log(report.join("\n"));
console.log(`\n${readdirSync(OUT).length} files, ${(total / 1024 / 1024).toFixed(2)} MB total`);
