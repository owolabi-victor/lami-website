/**
 * Browser Console Script
 * 
 * Copy and paste this entire script into the browser console
 * when you're on lamistyles.com to automatically find all product images
 */

(function() {
  console.log('🔍 Searching for product images on lamistyles.com...\n');
  
  const allImages = Array.from(document.querySelectorAll('img'));
  const productImages = [];
  
  allImages.forEach((img, index) => {
    // Get image source (check multiple attributes)
    const src = img.src || 
                img.currentSrc || 
                img.dataset.src || 
                img.dataset.lazySrc ||
                img.getAttribute('data-src');
    
    if (!src) return;
    
    // Skip placeholders, logos, icons
    if (src.includes('placeholder') || 
        src.includes('logo') || 
        src.includes('icon') ||
        src.includes('avatar') ||
        src.includes('wp-admin')) {
      return;
    }
    
    // Get dimensions
    const width = img.naturalWidth || img.width || img.clientWidth;
    const height = img.naturalHeight || img.height || img.clientHeight;
    
    // Likely product images are larger
    if (width < 200 || height < 200) return;
    
    productImages.push({
      index: productImages.length + 1,
      url: src,
      alt: img.alt || `Product ${productImages.length + 1}`,
      width: width,
      height: height,
      size: `${width}x${height}`
    });
  });
  
  // Remove duplicates
  const uniqueImages = [];
  const seenUrls = new Set();
  
  productImages.forEach(img => {
    // Normalize URL (remove query params for comparison)
    const baseUrl = img.url.split('?')[0].split('#')[0];
    if (!seenUrls.has(baseUrl)) {
      seenUrls.add(baseUrl);
      uniqueImages.push(img);
    }
  });
  
  // Display results
  console.log(`✅ Found ${uniqueImages.length} unique product images:\n`);
  console.table(uniqueImages.map(img => ({
    '#': img.index,
    'Product': img.alt,
    'URL': img.url,
    'Size': img.size
  })));
  
  // Generate formatted output for script
  console.log('\n' + '='.repeat(80));
  console.log('📋 Copy these URLs to update scrape-images.js:\n');
  
  uniqueImages.forEach((img, i) => {
    const slug = img.alt.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    
    console.log(`  '${slug}': {`);
    console.log(`    url: '${img.url}',`);
    console.log(`    name: '${img.alt}'`);
    console.log(`  },`);
  });
  
  console.log('\n' + '='.repeat(80));
  console.log('\n💡 Tips:');
  console.log('   1. Copy the URLs above');
  console.log('   2. Update scripts/scrape-images.js with these URLs');
  console.log('   3. Run: node scripts/scrape-images.js');
  console.log('   4. Or right-click each image → Save As...');
  
  // Optional: Create download links (commented out for safety)
  /*
  console.log('\n📥 Creating download links...');
  uniqueImages.forEach((img, i) => {
    const link = document.createElement('a');
    link.href = img.url;
    link.download = `${img.alt.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.jpg`;
    link.textContent = `Download ${img.alt}`;
    link.style.display = 'block';
    link.style.margin = '5px';
    link.style.padding = '5px';
    link.style.border = '1px solid #ccc';
    link.target = '_blank';
    document.body.appendChild(link);
  });
  */
  
  return uniqueImages;
})();

