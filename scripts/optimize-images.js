const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE_ROOT = '/Users/shepherd/Downloads/Website Pics and Videos';
const TARGET_ROOT = path.join(__dirname, '../public/images');

// Mapping of source folders to target public folders
const DIRECTORY_MAPPING = [
  { source: 'Home', target: 'home', isHero: true },
  { source: 'Team', target: 'team', isHero: false },
  { source: 'Gallery', target: 'gallery', isHero: false },
  { source: 'Services/Commercial cleaning', target: 'services/commercial', isHero: false },
  { source: 'Services/Fumigation', target: 'services/fumigation', isHero: false },
  { source: 'Services/Office Cleaning', target: 'services/office', isHero: false },
  { source: 'Services/Residential ', target: 'services/residential', isHero: false }, // Note: trailing space in source folder
  { source: 'Services/post construction', target: 'services/post-construction', isHero: false },
];

async function optimizeImages() {
  console.log('Starting image optimization...');
  console.log(`Source: ${SOURCE_ROOT}`);
  console.log(`Target: ${TARGET_ROOT}`);

  if (!fs.existsSync(SOURCE_ROOT)) {
    console.error(`Source directory does not exist: ${SOURCE_ROOT}`);
    process.exit(1);
  }

  let totalProcessed = 0;
  let totalSavedBytes = 0;

  for (const map of DIRECTORY_MAPPING) {
    const sourceDir = path.join(SOURCE_ROOT, map.source);
    const targetDir = path.join(TARGET_ROOT, map.target);

    if (!fs.existsSync(sourceDir)) {
      console.warn(`Warning: Source folder does not exist: ${sourceDir}`);
      continue;
    }

    // Ensure target folder exists
    fs.mkdirSync(targetDir, { recursive: true });

    // Read all files
    const files = fs.readdirSync(sourceDir);
    console.log(`\nProcessing folder: "${map.source}" -> "public/images/${map.target}" (${files.length} files total)`);

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (!['.jpg', '.jpeg', '.png'].includes(ext)) {
        // Skip videos and system files (e.g. .DS_Store, .mp4)
        continue;
      }

      const sourceFilePath = path.join(sourceDir, file);
      const outputFileName = `${path.basename(file, ext)}.webp`;
      const targetFilePath = path.join(targetDir, outputFileName);

      try {
        const stats = fs.statSync(sourceFilePath);
        const originalSizeKB = (stats.size / 1024).toFixed(1);

        let image = sharp(sourceFilePath).rotate();
        
        // Define resizing guidelines
        if (map.isHero) {
          // Large Hero/Banner image optimization
          image = image.resize({
            width: 1920,
            withoutEnlargement: true,
            fit: 'inside'
          });
        } else {
          // Standard card / preview / grid image optimization
          image = image.resize({
            width: 1000,
            withoutEnlargement: true,
            fit: 'inside'
          });
        }

        // Convert to webp with 80% quality
        await image
          .webp({ quality: 80 })
          .toFile(targetFilePath);

        const targetStats = fs.statSync(targetFilePath);
        const optimizedSizeKB = (targetStats.size / 1024).toFixed(1);
        const savedBytes = stats.size - targetStats.size;
        totalSavedBytes += savedBytes;
        totalProcessed++;

        console.log(`  ✓ ${file} (${originalSizeKB} KB) -> ${outputFileName} (${optimizedSizeKB} KB) [Saved ${(savedBytes / 1024).toFixed(1)} KB]`);
      } catch (err) {
        console.error(`  ✗ Error processing ${file}:`, err.message);
      }
    }
  }

  console.log('\n=========================================');
  console.log(`Optimization Complete!`);
  console.log(`Total Images Processed: ${totalProcessed}`);
  console.log(`Total Storage Saved: ${(totalSavedBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log('=========================================');
}

optimizeImages();
