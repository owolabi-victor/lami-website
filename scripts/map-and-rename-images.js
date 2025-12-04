#!/usr/bin/env node
/**
 * Map and rename downloaded images to match product names
 * This script identifies product images and renames them properly
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const productsDir = path.join(__dirname, '../public/images/products');

// Product image mapping based on what we found
// These are the hash-based filenames that correspond to products
const productImageMap = {
  'capmood-008': '914348886ba0a3f1c38eba3ed8faabe66aa1a80b-325x325.jpeg',
  'lenscode-008': 'a40b961ee9c50a88af4811c3508e4ab9739292d7-325x325.jpeg',
  'icon-eyes-005': '39e09284c59be7196a0485bb6a8416aa0315f0e4-325x325.jpeg',
  'savage-001': '3a89b96cd1182158583b65b2891dfe79c78bdc7e-325x325.jpeg',
  'cozee-014': 'feab26e497c5127107998f814fb9f19b4c682418-325x325.jpeg',
  'beanfur-004': '2e082053c2062b58c21391d31fdf3b09c7f04184-325x325.jpeg',
  'snapninja-002': '9ec90545678ff6ea06fcb1a5b2c8e1243cad0b64-325x325.jpeg',
  'sunblast-012': '648854d2715ad82fc0cd9a3fc93ab310a1ea7d8d-325x325.jpeg',
  'greenvibe-012': 'ddfde3f34e186055e71bd96584e1a9f6067db6d3-325x325.jpeg',
  'chinude-013': '155ff1256951353f5bf1e77469ed37e97bc77304-325x325.jpeg',
  'black-vendetta-009': '7f8226e59400712455393398eb8178e21e9199ab-325x325.jpeg',
  'cozydrip-010': 'a87b2b4e1d7174a916e9765e383890e726a8946a-325x325.jpeg',
  'chic-eclipse-002': '3168a2809baa112fdda5e342824b25772c5e9e73-325x325.jpeg',
  'darktheory-010': '4fbfff55cfbba523f846713e583f752180d45fcf-325x325.jpeg',
  'neutraldrip-007': '7971fd4f7726e8d05c96d1eb5ae2fa8adb3e0c7f-325x325.jpeg',
};

console.log('🔄 Mapping and renaming product images...\n');

let renamedCount = 0;
let missingCount = 0;

for (const [productSlug, originalFilename] of Object.entries(productImageMap)) {
  const oldPath = path.join(productsDir, originalFilename);
  const newPath = path.join(productsDir, `${productSlug}.jpg`);

  if (fs.existsSync(oldPath)) {
    try {
      // If new file exists, remove it first
      if (fs.existsSync(newPath)) {
        fs.unlinkSync(newPath);
      }
      
      // Rename file
      fs.renameSync(oldPath, newPath);
      console.log(`✅ Renamed: ${originalFilename} → ${productSlug}.jpg`);
      renamedCount++;
    } catch (error) {
      console.error(`❌ Error renaming ${originalFilename}:`, error.message);
    }
  } else {
    console.log(`⚠️  Not found: ${originalFilename} (${productSlug})`);
    missingCount++;
  }
}

console.log('\n' + '='.repeat(50));
console.log('📊 Rename Summary:');
console.log(`   ✅ Renamed: ${renamedCount}`);
console.log(`   ⚠️  Missing: ${missingCount}`);
console.log(`   📦 Total: ${Object.keys(productImageMap).length}`);
console.log('='.repeat(50));

if (renamedCount > 0) {
  console.log('\n✨ Images mapped successfully!');
  console.log('💡 Update src/data/mockData.js to use these image paths');
}

