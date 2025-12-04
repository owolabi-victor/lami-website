#!/usr/bin/env node
/**
 * Automated Image Scraper for lamistyles.com
 * 
 * This script automatically visits lamistyles.com and extracts product images
 * 
 * Usage: node scripts/auto-scrape-images.js
 */

import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const downloadDir = path.join(__dirname, '../public/images/products');
const SITE_URL = 'https://lamistyles.com';

// Create directory if it doesn't exist
if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
  console.log(`📁 Created directory: ${downloadDir}`);
}

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const protocol = urlObj.protocol === 'https:' ? https : http;
    
    const request = protocol.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    }, (response) => {
      let html = '';
      
      response.on('data', (chunk) => {
        html += chunk;
      });
      
      response.on('end', () => {
        resolve(html);
      });
    });
    
    request.on('error', reject);
  });
}

function extractImageUrls(html) {
  const images = [];
  const seenUrls = new Set();
  
  // Match all img tags
  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let match;
  
  while ((match = imgRegex.exec(html)) !== null) {
    let url = match[1];
    
    // Handle relative URLs
    if (url.startsWith('/')) {
      url = SITE_URL + url;
    } else if (!url.startsWith('http')) {
      url = SITE_URL + '/' + url;
    }
    
    // Skip placeholders, logos, icons
    if (url.includes('placeholder') || 
        url.includes('logo') || 
        url.includes('icon') ||
        url.includes('avatar') ||
        url.includes('wp-admin')) {
      continue;
    }
    
    // Get alt text if available
    const altMatch = match[0].match(/alt=["']([^"']+)["']/i);
    const alt = altMatch ? altMatch[1] : 'Product';
    
    // Skip duplicates
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    
    images.push({ url, alt });
  }
  
  // Also match data-src, data-lazy-src (lazy loading)
  const dataSrcRegex = /data-(?:lazy-)?src=["']([^"']+)["']/gi;
  while ((match = dataSrcRegex.exec(html)) !== null) {
    let url = match[1];
    
    if (url.startsWith('/')) {
      url = SITE_URL + url;
    } else if (!url.startsWith('http')) {
      url = SITE_URL + '/' + url;
    }
    
    if (!url.includes('placeholder') && !seenUrls.has(url)) {
      seenUrls.add(url);
      images.push({ url, alt: 'Product' });
    }
  }
  
  return images;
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
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          file.close();
          fs.unlinkSync(filePath);
          return downloadImage(response.headers.location, filename).then(resolve).catch(reject);
        }

        if (response.statusCode !== 200) {
          file.close();
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
          reject(new Error(`Failed: ${response.statusCode}`));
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
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        reject(err);
      });

      file.on('error', (err) => {
        file.close();
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
}

function generateFilename(url, alt, index) {
  // Try to extract filename from URL
  let filename = url.split('/').pop().split('?')[0];
  
  // If no extension, try from alt text
  if (!filename.includes('.')) {
    filename = alt.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `product-${index + 1}`;
    filename += '.jpg';
  }
  
  // Ensure .jpg extension
  if (!filename.toLowerCase().endsWith('.jpg') && 
      !filename.toLowerCase().endsWith('.jpeg') &&
      !filename.toLowerCase().endsWith('.png') &&
      !filename.toLowerCase().endsWith('.webp')) {
    filename += '.jpg';
  }
  
  return filename;
}

async function main() {
  console.log('🚀 Starting automated image scraping from lamistyles.com...\n');
  console.log(`📁 Download directory: ${downloadDir}\n`);
  
  try {
    console.log('📡 Fetching HTML from lamistyles.com...');
    const html = await fetchHTML(SITE_URL);
    console.log('✅ HTML fetched successfully\n');
    
    console.log('🔍 Extracting image URLs...');
    const images = extractImageUrls(html);
    console.log(`✅ Found ${images.length} images\n`);
    
    if (images.length === 0) {
      console.log('❌ No images found. The website might be blocking requests or using dynamic loading.');
      console.log('\n💡 Try the browser console method instead:');
      console.log('   1. Open lamistyles.com in browser');
      console.log('   2. Press F12 → Console tab');
      console.log('   3. Run the code from scripts/browser-console-scraper.js');
      return;
    }
    
    // Filter to likely product images (larger images)
    console.log('📋 Images found:');
    images.slice(0, 20).forEach((img, i) => {
      console.log(`   ${i + 1}. ${img.alt}: ${img.url.substring(0, 60)}...`);
    });
    
    if (images.length > 20) {
      console.log(`   ... and ${images.length - 20} more`);
    }
    
    console.log(`\n📥 Starting download of ${images.length} images...\n`);
    
    let successCount = 0;
    let errorCount = 0;
    
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      const filename = generateFilename(img.url, img.alt, i);
      
      try {
        await downloadImage(img.url, filename);
        successCount++;
        // Small delay to avoid overwhelming the server
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`❌ Error downloading ${filename}: ${error.message}`);
        errorCount++;
      }
    }
    
    console.log('\n' + '='.repeat(50));
    console.log('📊 Download Summary:');
    console.log(`   ✅ Success: ${successCount}`);
    console.log(`   ❌ Errors: ${errorCount}`);
    console.log(`   📦 Total: ${images.length}`);
    console.log('='.repeat(50));
    
    if (successCount > 0) {
      console.log('\n✨ Images downloaded successfully!');
      console.log(`📁 Check: ${downloadDir}`);
      console.log('\n💡 Next steps:');
      console.log('   1. Review downloaded images');
      console.log('   2. Rename them to match product names');
      console.log('   3. Keep the best quality images');
    }
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.log('\n💡 The website might require JavaScript or block automated requests.');
    console.log('   Try the browser console method instead (see SCRAPE_IMAGES_GUIDE.md)');
  }
}

main().catch(console.error);

