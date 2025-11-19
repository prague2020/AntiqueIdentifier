# ONFA NFT Image Reference

This document maps all NFT collections to their respective images for future reference.

## Collection 1: Infinity Thanksgiving
**Theme**: Gratitude, legacy, and the eternal light of appreciation  
**Images** (From ONFA website - uses same images as Heritage collection):
- `/attached_assets/stock_images/abstract_heritage_cu_ed29709e.jpg` - Gratitude Genesis
- `/attached_assets/stock_images/abstract_heritage_cu_a4faec98.jpg` - Harvest Moon
- `/attached_assets/stock_images/abstract_heritage_cu_5a94d10d.jpg` - Golden Legacy
- `/attached_assets/stock_images/abstract_heritage_cu_f4dcd3df.jpg` - Eternal Thanks
- `/attached_assets/stock_images/abstract_heritage_cu_f771a5c0.jpg` - Thanksgiving Spirit
- `/attached_assets/stock_images/abstract_heritage_cu_c216df17.jpg` - Abundant Blessings
- `/attached_assets/stock_images/abstract_heritage_cu_aa25d765.jpg` - Family Gathering

**NFT Names**: Gratitude Genesis, Harvest Moon, Golden Legacy, Eternal Thanks, Thanksgiving Spirit, Abundant Blessings, Family Gathering

**Note**: On the real ONFA website, the Infinity Thanksgiving collection reuses the same image set as Heritage In Light collection (NFT_1751700940_2025.jpeg through NFT_1763442979_2025.jpeg)

---

## Collection 2: Heritage In Light
**Theme**: Modern abstract pieces exploring cultural heritage through illumination  
**Images** (From ONFA website):
- `/attached_assets/stock_images/abstract_heritage_cu_ed29709e.jpg` - The First Light
- `/attached_assets/stock_images/abstract_heritage_cu_a4faec98.jpg` - Path of Legacy
- `/attached_assets/stock_images/abstract_heritage_cu_5a94d10d.jpg` - Rise Beyond Ruins
- `/attached_assets/stock_images/abstract_heritage_cu_f4dcd3df.jpg` - Grace of the Unbroken
- `/attached_assets/stock_images/abstract_heritage_cu_f771a5c0.jpg` - Eden Reclaimed
- `/attached_assets/stock_images/abstract_heritage_cu_c216df17.jpg` - Sanctuary Within
- `/attached_assets/stock_images/abstract_heritage_cu_aa25d765.jpg` - The Grateful Sentinel
- `/attached_assets/stock_images/abstract_heritage_cu_798fee93.jpg` - Prosperidad Azteca

**NFT Names**: Luminous Heritage, Cultural Beacon, Radiant Roots, Twilight Traditions, Ancestral Glow, Prismatic Legacy

---

## Collection 3: Gift
**Theme**: Luxury abstract representations of the universal joy of giving  
**Images**:
- `/attached_assets/stock_images/gift_present_luxury__0a35dd66.jpg`
- `/attached_assets/stock_images/gift_present_luxury__cea5e175.jpg`
- `/attached_assets/stock_images/gift_present_luxury__72c6d3dc.jpg`
- `/attached_assets/stock_images/gift_present_luxury__d816f28c.jpg`
- `/attached_assets/stock_images/gift_present_luxury__19817664.jpg`
- `/attached_assets/stock_images/gift_present_luxury__e1396f7e.jpg`

**NFT Names**: Ultimate Gift, Generous Heart, Present Moment, Wrapped Wonder, Shared Joy, Ribbon of Dreams

---

## Collection 4: Picasso
**Theme**: Cubist masterpieces inspired by the revolutionary style of Pablo Picasso  
**Images** (From ONFA website):
- `/attached_assets/stock_images/NFT_1723433213_2024.jpg` - Portrait of Francoise Gilot (Legendary, 5000 OFT)
- `/attached_assets/stock_images/NFT_1709881793_2024.jpg` - Picasso Painting (Rare, 1000 OFT)

**Note**: The Picasso collection has 50 NFTs total:
- 6 Legendary "Portrait of Francoise Gilot" @ 5000 OFT each
- 44 Rare "Picasso Painting" @ 1000 OFT each

---

## Image Usage Notes

All images are stored in `/attached_assets/stock_images/` and can be referenced in the database using these paths.

**For React/JS Frontend**: Use the `@assets` alias to import images:
```jsx
import nftImage from '@assets/stock_images/NFT_1723433213_2024.jpg'
```

**Database Schema**: The `nfts` table stores the image path in the `image_url` column.
