#!/usr/bin/env node
/**
 * Image Scraper Script for lamistyles.com
 * 
 * This script helps download product images from lamistyles.com
 * 
 * Usage:
 *   1. Open lamistyles.com in browser
 *   2. Use browser DevTools to find image URLs
 *   3. Update the PRODUCT_IMAGES object below with actual URLs
 *   4. Run: node scripts/scrape-images.js
 * 
 * Or use the browser console method (see SCRAPE_IMAGES_GUIDE.md)
 */

import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Product image mapping - UPDATE THESE URLs
const PRODUCT_IMAGES = {
  'capmood-008': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'CapMood 008'
  },
  'lenscode-008': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'LensCode 008'
  },
  'icon-eyes-005': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'Icon Eyes 005'
  },
  'savage-001': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'Savage 001'
  },
  'cozee-014': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'Cozee 014'
  },
  'beanfur-004': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'BeanFur 004'
  },
  'snapninja-002': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'SnapNinja 002'
  },
  'sunblast-012': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'SunBlast 012'
  },
  'greenvibe-012': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'GreenVibe 012'
  },
  'chinude-013': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'ChiNude 013'
  },
  'black-vendetta-009': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'Black Vendetta 009'
  },
  'cozydrip-010': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'CozyDrip 010'
  },
  'chic-eclipse-002': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'Chic Eclipse 002'
  },
  'darktheory-010': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'DarkTheory 010'
  },
  'neutraldrip-007': {
    url: 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM',
    name: 'NeutralDrip 007'
  },
};

const downloadDir = path.join(__dirname, '../public/images/products');

// Create directory if it doesn't exist
if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
  console.log(`📁 Created directory: ${downloadDir}`);
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    try {
      const urlObj = new URL(url);
      const protocol = urlObj.protocol === 'https:' ? https : http;
      const filePath = path.join(downloadDir, filename);

      // Check if file already exists
      if (fs.existsSync(filePath)) {
        console.log(`⏭️  Skipping ${filename} (already exists)`);
        resolve(true);
        return;
      }

      const file = fs.createWriteStream(filePath);
      
      const request = protocol.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          // Handle redirects
          file.close();
          fs.unlinkSync(filePath);
          return downloadImage(response.headers.location, filename).then(resolve).catch(reject);
        }

        if (response.statusCode !== 200) {
          file.close();
          fs.unlinkSync(filePath);
          reject(new Error(`Failed to download: ${response.statusCode} ${response.statusMessage}`));
          return;
        }

        response.pipe(file);

        file.on('finish', () => {
          file.close();
          const stats = fs.statSync(filePath);
          const fileSizeKB = (stats.size / 1024).toFixed(2);
          console.log(`✅ Downloaded ${filename} (${fileSizeKB} KB)`);
          resolve(true);
        });
      });

      request.on('error', (err) => {
        file.close();
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        reject(err);
      });

      file.on('error', (err) => {
        file.close();
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
}

async function main() {
  console.log('🚀 Starting image download process...\n');
  console.log(`📁 Download directory: ${downloadDir}\n`);

  const products = Object.entries(PRODUCT_IMAGES);
  const total = products.length;
  let successCount = 0;
  let skippedCount = 0;
  let errorCount = 0;

  for (const [key, { url, name }] of products) {
    if (url === 'REPLACE_WITH_ACTUAL_URL_FROM_LAMISTYLES_COM') {
      console.log(`⏭️  Skipping ${name} - URL not provided`);
      skippedCount++;
      continue;
    }

    const filename = `${key}.jpg`;
    try {
      await downloadImage(url, filename);
      successCount++;
    } catch (error) {
      console.error(`❌ Error downloading ${name}: ${error.message}`);
      errorCount++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('📊 Download Summary:');
  console.log(`   ✅ Success: ${successCount}`);
  console.log(`   ⏭️  Skipped: ${skippedCount}`);
  console.log(`   ❌ Errors: ${errorCount}`);
  console.log(`   📦 Total: ${total}`);
  console.log('='.repeat(50));

  if (successCount > 0) {
    console.log('\n✨ Images are ready to use!');
  } else if (skippedCount === total) {
    console.log('\n📝 Next steps:');
    console.log('   1. Open lamistyles.com in your browser');
    console.log('   2. Use browser DevTools (F12) to find image URLs');
    console.log('   3. Update PRODUCT_IMAGES object in this script');
    console.log('   4. Run this script again');
    console.log('\n   See SCRAPE_IMAGES_GUIDE.md for detailed instructions');
  }
}

main().catch(console.error);

