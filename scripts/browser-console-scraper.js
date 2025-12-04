/**
 * ============================================
 * BROWSER CONSOLE IMAGE SCRAPER
 * ============================================
 * 
 * INSTRUCTIONS:
 * 1. Open lamistyles.com in your browser
 * 2. Open Developer Tools (F12)
 * 3. Go to Console tab
 * 4. Copy and paste this ENTIRE script
 * 5. Press Enter
 * 
 * This will:
 * - Find all product images on the page
 * - Display them in a table
 * - Generate code you can copy
 * - Optionally download all images
 */

(function scrapeImages() {
  console.clear();
  console.log('%c🔍 LAMISTYLES IMAGE SCRAPER', 'color: #d4af37; font-size: 20px; font-weight: bold;');
  console.log('%cFinding all product images...', 'color: #666; font-size: 14px;');
  console.log('');

  // Find all images
  const allImages = Array.from(document.querySelectorAll('img, [style*="background-image"]'));
  const productImages = [];
  const seenUrls = new Set();

  allImages.forEach((element) => {
    let src = '';
    
    // Handle img tags
    if (element.tagName === 'IMG') {
      src = element.src || 
            element.currentSrc || 
            element.dataset.src || 
            element.dataset.lazySrc ||
            element.getAttribute('data-lazy-src') ||
            element.getAttribute('data-src');
    } 
    // Handle background images
    else {
      const bgImage = window.getComputedStyle(element).backgroundImage;
      if (bgImage && bgImage !== 'none') {
        const match = bgImage.match(/url\(["']?([^"')]+)["']?\)/);
        src = match ? match[1] : '';
      }
    }

    if (!src || seenUrls.has(src)) return;
    
    // Skip non-product images
    const skipPatterns = [
      'placeholder', 'logo', 'icon', 'avatar', 'wp-admin', 
      'banner', 'ad', 'ads', 'social', 'facebook', 'twitter'
    ];
    
    if (skipPatterns.some(pattern => src.toLowerCase().includes(pattern))) {
      return;
    }

    // Get image dimensions
    let width = 0, height = 0;
    if (element.tagName === 'IMG') {
      width = element.naturalWidth || element.width || element.clientWidth;
      height = element.naturalHeight || element.height || element.clientHeight;
    }

    // Likely product images are larger than 200px
    if (width > 0 && width < 200) return;

    seenUrls.add(src);
    
    const alt = element.alt || 
                element.title || 
                element.getAttribute('aria-label') ||
                'Product Image';

    productImages.push({
      url: src,
      alt: alt,
      width: width || '?',
      height: height || '?',
      element: element
    });
  });

  if (productImages.length === 0) {
    console.log('%c❌ No product images found. Try navigating to a product page.', 'color: red;');
    return;
  }

  console.log(`%c✅ Found ${productImages.length} product images:`, 'color: green; font-weight: bold;');
  console.table(productImages.map((img, i) => ({
    '#': i + 1,
    'Alt/Name': img.alt.substring(0, 30),
    'Size': `${img.width}x${img.height}`,
    'URL': img.url.substring(0, 60) + '...'
  })));

  // Generate code for scrape-images.js
  console.log('\n%c📋 CODE TO COPY:', 'color: #d4af37; font-size: 16px; font-weight: bold;');
  console.log('='.repeat(80));
  
  const codeOutput = productImages.map((img, i) => {
    // Generate slug from alt text or use index
    const slug = img.alt.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `product-${i + 1}`;
    
    return `  '${slug}': {
    url: '${img.url}',
    name: '${img.alt.substring(0, 50)}'
  }`;
  }).join(',\n');

  console.log('const PRODUCT_IMAGES = {\n' + codeOutput + '\n};');
  console.log('='.repeat(80));

  // Create download function
  console.log('\n%c💾 DOWNLOAD OPTIONS:', 'color: #d4af37; font-size: 16px; font-weight: bold;');
  console.log('Run this to download all images:');
  console.log('%cwindow.downloadAllImages()', 'color: #007bff; font-weight: bold;');

  // Add download function to window
  window.downloadAllImages = function() {
    console.log('\n📥 Starting download...');
    let downloaded = 0;
    
    productImages.forEach((img, i) => {
      const slug = img.alt.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `product-${i + 1}`;
      
      const link = document.createElement('a');
      link.href = img.url;
      link.download = `${slug}.jpg`;
      link.target = '_blank';
      link.style.display = 'none';
      document.body.appendChild(link);
      
      setTimeout(() => {
        link.click();
        document.body.removeChild(link);
        downloaded++;
        console.log(`✅ Downloaded ${downloaded}/${productImages.length}: ${slug}.jpg`);
      }, i * 500); // Stagger downloads
    });
    
    console.log(`\n✨ Download initiated for ${productImages.length} images!`);
    console.log('💡 Check your Downloads folder and move images to: public/images/products/');
  };

  // Store images globally for later use
  window.productImages = productImages;

  console.log('\n%c✨ Done! Scroll up to see all found images.', 'color: green; font-weight: bold;');
  console.log('\n💡 Tips:');
  console.log('   - Images are stored in: window.productImages');
  console.log('   - Use window.downloadAllImages() to download all');
  console.log('   - Copy the code above to update scrape-images.js');
  
  return productImages;
})();

