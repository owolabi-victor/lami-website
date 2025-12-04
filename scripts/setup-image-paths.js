/**
 * Helper script to update image paths in mockData.js
 * Run: node scripts/setup-image-paths.js
 */

const fs = require('fs');
const path = require('path');

const productImageMap = {
  'CapMood 008': 'capmood-008.jpg',
  'LensCode 008': 'lenscode-008.jpg',
  'Icon Eyes 005': 'icon-eyes-005.jpg',
  'Savage 001': 'savage-001.jpg',
  'Cozee 014': 'cozee-014.jpg',
  'BeanFur 004': 'beanfur-004.jpg',
  'SnapNinja 002': 'snapninja-002.jpg',
  'SunBlast 012': 'sunblast-012.jpg',
  'GreenVibe 012': 'greenvibe-012.jpg',
  'ChiNude 013': 'chinude-013.jpg',
  'Black Vendetta 009': 'black-vendetta-009.jpg',
  'CozyDrip 010': 'cozydrip-010.jpg',
  'Chic Eclipse 002': 'chic-eclipse-002.jpg',
  'DarkTheory 010': 'darktheory-010.jpg',
  'NeutralDrip 007': 'neutraldrip-007.jpg',
};

console.log('Product image mapping:');
console.log(JSON.stringify(productImageMap, null, 2));
console.log('\nTo use local images, update paths in src/data/mockData.js to:');
console.log('image: `/images/products/${productImageMap[productName]}`');
console.log('\nOr use public folder:');
console.log('Place images in: public/images/products/');
console.log('Then use: image: `/images/products/${filename}`');

