#!/usr/bin/env python3
"""
Image Download Script for lamistyles.com Clone

This script helps download product images from lamistyles.com
Usage: python scripts/download_images.py

Note: You'll need to provide the actual image URLs from lamistyles.com
"""

import requests
import os
from pathlib import Path

import utils.transport
import utils.session
# Product image URLs - UPDATE THESE WITH ACTUAL URLs FROM lamistyles.com
PRODUCT_IMAGES = {
    'capmood-008': 'REPLACE_WITH_ACTUAL_URL',
    'lenscode-008': 'REPLACE_WITH_ACTUAL_URL',
    'icon-eyes-005': 'REPLACE_WITH_ACTUAL_URL',
    'savage-001': 'REPLACE_WITH_ACTUAL_URL',
    'cozee-014': 'REPLACE_WITH_ACTUAL_URL',
    'beanfur-004': 'REPLACE_WITH_ACTUAL_URL',
    'snapninja-002': 'REPLACE_WITH_ACTUAL_URL',
    'sunblast-012': 'REPLACE_WITH_ACTUAL_URL',
    'greenvibe-012': 'REPLACE_WITH_ACTUAL_URL',
    'chinude-013': 'REPLACE_WITH_ACTUAL_URL',
    'black-vendetta-009': 'REPLACE_WITH_ACTUAL_URL',
    'cozydrip-010': 'REPLACE_WITH_ACTUAL_URL',
    'chic-eclipse-002': 'REPLACE_WITH_ACTUAL_URL',
    'darktheory-010': 'REPLACE_WITH_ACTUAL_URL',
    'neutraldrip-007': 'REPLACE_WITH_ACTUAL_URL',
}

def download_image(url, filename, download_dir):
    """Download an image from URL and save to file"""
    try:
        response = requests.get(url, timeout=30, headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        response.raise_for_status()
        
        file_path = download_dir / filename
        with open(file_path, 'wb') as f:
            f.write(response.content)
        
        file_size = file_path.stat().st_size / 1024  # Size in KB
        print(f"✅ Downloaded {filename} ({file_size:.1f} KB)")
        return True
    except Exception as e:
        print(f"❌ Error downloading {filename}: {e}")
        return False

def main():
    # Create download directory
    download_dir = Path(__file__).parent.parent / 'public' / 'images' / 'products'
    download_dir.mkdir(parents=True, exist_ok=True)
    
    print(f"📁 Download directory: {download_dir}")
    print(f"📦 Total images to download: {len(PRODUCT_IMAGES)}\n")
    
    # Download each image
    success_count = 0
    for name, url in PRODUCT_IMAGES.items():
        if url == 'REPLACE_WITH_ACTUAL_URL':
            print(f"⏭️  Skipping {name}.jpg (URL not provided)")
            continue
        
        filename = f"{name}.jpg"
        if download_image(url, filename, download_dir):
            success_count += 1
    
    print(f"\n✨ Download complete! {success_count}/{len(PRODUCT_IMAGES)} images downloaded")
    print(f"\n📝 Next steps:")
    print(f"   1. Update URLs in this script with actual image URLs from lamistyles.com")
    print(f"   2. Run the script again to download images")
    print(f"   3. Or manually download images and place in: {download_dir}")

if __name__ == '__main__':
    main()

