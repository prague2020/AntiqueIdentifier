# ONFA NFT Image Reference

This document maps all NFT collections to their respective images downloaded from the real ONFA website (onfa.io).

## Collection 1: Infinity Thanksgiving
**Theme**: Gratitude, legacy, and the eternal light of appreciation  
**Images** (Downloaded from https://onfa.io/uploads/nfts/):
- `/attached_assets/stock_images/NFT_1751700940_2025.jpeg` - Gratitude Genesis #001
- `/attached_assets/stock_images/NFT_1751702438_2025.jpeg` - Harvest Moon #234
- `/attached_assets/stock_images/NFT_1751703324_2025.jpeg` - Golden Legacy #567
- `/attached_assets/stock_images/NFT_1751703675_2025.jpeg` - Eternal Thanks #892
- `/attached_assets/stock_images/NFT_1751704069_2025.jpeg` - Thanksgiving Spirit #441
- `/attached_assets/stock_images/NFT_1751790868_2025.jpeg` - Abundant Blessings #778
- `/attached_assets/stock_images/NFT_1751791544_2025.jpeg` - Family Gathering #923

---

## Collection 2: Heritage In Light
**Theme**: Modern abstract pieces exploring cultural heritage through illumination  
**Images** (Downloaded from https://onfa.io/uploads/nfts/):
- `/attached_assets/stock_images/NFT_1751700940_2025.jpeg` - The First Light
- `/attached_assets/stock_images/NFT_1751702438_2025.jpeg` - Path of Legacy
- `/attached_assets/stock_images/NFT_1751703324_2025.jpeg` - Rise Beyond Ruins
- `/attached_assets/stock_images/NFT_1751703675_2025.jpeg` - Grace of the Unbroken
- `/attached_assets/stock_images/NFT_1751704069_2025.jpeg` - Eden Reclaimed
- `/attached_assets/stock_images/NFT_1751790868_2025.jpeg` - Sanctuary Within
- `/attached_assets/stock_images/NFT_1751791544_2025.jpeg` - The Grateful Sentinel (optional)
- `/attached_assets/stock_images/NFT_1763442979_2025.jpeg` - Prosperidad Azteca (optional)

**Note**: Both Infinity Thanksgiving and Heritage In Light share the same image set on the real ONFA website.

---

## Collection 3: Gift
**Theme**: Luxury abstract representations of the universal joy of giving  
**Images** (Downloaded from https://onfa.io/uploads/nfts/):
- `/attached_assets/stock_images/NFT_1747376355_2025.jpeg` - Ultimate Gift #001
- `/attached_assets/stock_images/NFT_1747376780_2025.jpeg` - Generous Heart #156
- `/attached_assets/stock_images/NFT_1747377086_2025.jpeg` - Present Moment #289
- `/attached_assets/stock_images/NFT_1747377485_2025.jpeg` - Wrapped Wonder #412
- `/attached_assets/stock_images/NFT_1747377950_2025.jpeg` - Shared Joy #598
- `/attached_assets/stock_images/NFT_1747378226_2025.jpeg` - Ribbon of Dreams #732
- `/attached_assets/stock_images/NFT_27052025100.jpg` - The Perfect Present (if needed)

---

## Collection 4: Picasso
**Theme**: Cubist masterpieces inspired by the revolutionary style of Pablo Picasso  
**Images** (Downloaded from https://onfa.io/uploads/nfts/):
- `/attached_assets/stock_images/NFT_1723433213_2024.jpg` - Portrait of Francoise Gilot (Legendary, 5000 OFT)
- `/attached_assets/stock_images/NFT_1709881793_2024.jpg` - Picasso Painting (Rare, 1000 OFT)

**Note**: The Picasso collection has 50 NFTs total:
- 6 Legendary "Portrait of Francoise Gilot" @ 5000 OFT each
- 44 Rare "Picasso Painting" @ 1000 OFT each

---

## All Downloaded ONFA Images (17 Total)

**Heritage/Thanksgiving Images (8):**
- NFT_1751700940_2025.jpeg (134 KB)
- NFT_1751702438_2025.jpeg (183 KB)
- NFT_1751703324_2025.jpeg (144 KB)
- NFT_1751703675_2025.jpeg (108 KB)
- NFT_1751704069_2025.jpeg (157 KB)
- NFT_1751790868_2025.jpeg (147 KB)
- NFT_1751791544_2025.jpeg (132 KB)
- NFT_1763442979_2025.jpeg (183 KB)

**Gift Images (7):**
- NFT_1747376355_2025.jpeg (248 KB)
- NFT_1747376780_2025.jpeg (253 KB)
- NFT_1747377086_2025.jpeg (246 KB)
- NFT_1747377485_2025.jpeg (247 KB)
- NFT_1747377950_2025.jpeg (304 KB)
- NFT_1747378226_2025.jpeg (259 KB)
- NFT_27052025100.jpg (432 KB)

**Picasso Images (2):**
- NFT_1723433213_2024.jpg (361 KB) - Legendary
- NFT_1709881793_2024.jpg (1.7 MB) - Rare

---

## Image Usage Notes

All images are stored in `/attached_assets/stock_images/` and referenced in the database.

**For React/JS Frontend**: Use the `@assets` alias to import images:
```jsx
import nftImage from '@assets/stock_images/NFT_1751703675_2025.jpeg'
```

**Database Schema**: The `nfts` table stores the image path in the `image_url` column.
