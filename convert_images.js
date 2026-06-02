const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const artifactDir = 'C:\\Users\\admin\\.gemini\\antigravity\\brain\\54927ef6-b2a5-4a60-a403-34b7ba519634';
const outputDir = path.join(__dirname, 'images');

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const files = [
  { src: 'hero_hospital_1780379262272.png',      dst: 'hero.webp',       width: 900 },
  { src: 'dashboard_preview_1780379275350.png',  dst: 'dashboard.webp',  width: 800 },
  { src: 'medical_team_1780379287405.png',       dst: 'team.webp',       width: 800 },
  { src: 'pharmacy_module_1780379309271.png',    dst: 'pharmacy.webp',   width: 700 },
  { src: 'lab_diagnostics_1780379321136.png',    dst: 'lab.webp',        width: 700 },
  { src: 'compliance_cert_1780379335115.png',    dst: 'compliance.webp', width: 700 },
];

async function convertAll() {
  for (const f of files) {
    const srcPath = path.join(artifactDir, f.src);
    const dstPath = path.join(outputDir, f.dst);
    
    // Try progressively lower quality until under 100KB
    let quality = 75;
    let success = false;
    while (quality >= 20 && !success) {
      await sharp(srcPath)
        .resize(f.width, null, { withoutEnlargement: true })
        .webp({ quality })
        .toFile(dstPath);
      const size = fs.statSync(dstPath).size;
      const sizeKB = Math.round(size / 1024);
      if (size <= 100 * 1024) {
        console.log(`✓ ${f.dst} - ${sizeKB} KB (quality=${quality})`);
        success = true;
      } else {
        quality -= 10;
      }
    }
    if (!success) {
      const size = fs.statSync(dstPath).size;
      console.log(`⚠ ${f.dst} - ${Math.round(size/1024)} KB (min quality reached)`);
    }
  }
  console.log('\nAll done!');
}

convertAll().catch(console.error);
