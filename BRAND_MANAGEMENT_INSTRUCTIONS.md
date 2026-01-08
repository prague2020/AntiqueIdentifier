# Metti Art - Brand Management Tool Instructions

## Data Entry Guide for Fake Detection AI Training

This document provides comprehensive instructions for the data team on how to add real vs. fake product images to train our AI detection system.

---

## Access Information

**Production URL:** https://metti-art.replit.app/admin/brands

**Password:** `Metti`

---

## Current Focus: Louis Vuitton

We are currently building the training dataset for **Louis Vuitton** products. Please focus all efforts on LV items until further notice.

**Important:** When Louis Vuitton is complete, notify Matt and we will move on to the next brand.

---

## How to Search for Real vs. Fake Images

### Google Search Strategy

Use the following search patterns to find comparison images:

**Search Format:** `"Real [product name] vs Fake [product name]"`

### Louis Vuitton Product List to Search

Search for each of these products using the format above:

#### Bags
- Real Louis Vuitton Neverfull vs Fake Louis Vuitton Neverfull
- Real Louis Vuitton Speedy vs Fake Louis Vuitton Speedy
- Real Louis Vuitton Alma vs Fake Louis Vuitton Alma
- Real Louis Vuitton Pochette Metis vs Fake Louis Vuitton Pochette Metis
- Real Louis Vuitton Capucines vs Fake Louis Vuitton Capucines
- Real Louis Vuitton Dauphine vs Fake Louis Vuitton Dauphine
- Real Louis Vuitton Petit Sac Plat vs Fake Louis Vuitton Petit Sac Plat
- Real Louis Vuitton OnTheGo vs Fake Louis Vuitton OnTheGo
- Real Louis Vuitton Multi Pochette vs Fake Louis Vuitton Multi Pochette
- Real Louis Vuitton Boulogne vs Fake Louis Vuitton Boulogne
- Real Louis Vuitton Artsy vs Fake Louis Vuitton Artsy
- Real Louis Vuitton Keepall vs Fake Louis Vuitton Keepall
- Real Louis Vuitton Noe vs Fake Louis Vuitton Noe
- Real Louis Vuitton Palm Springs vs Fake Louis Vuitton Palm Springs
- Real Louis Vuitton Favorite vs Fake Louis Vuitton Favorite

#### Wallets & Small Leather Goods
- Real Louis Vuitton Zippy Wallet vs Fake Louis Vuitton Zippy Wallet
- Real Louis Vuitton Sarah Wallet vs Fake Louis Vuitton Sarah Wallet
- Real Louis Vuitton Victorine Wallet vs Fake Louis Vuitton Victorine Wallet
- Real Louis Vuitton Key Pouch vs Fake Louis Vuitton Key Pouch
- Real Louis Vuitton Card Holder vs Fake Louis Vuitton Card Holder
- Real Louis Vuitton Passport Cover vs Fake Louis Vuitton Passport Cover
- Real Louis Vuitton Clemence Wallet vs Fake Louis Vuitton Clemence Wallet
- Real Louis Vuitton Pochette Felicie vs Fake Louis Vuitton Pochette Felicie

#### Belts & Accessories
- Real Louis Vuitton Belt vs Fake Louis Vuitton Belt
- Real Louis Vuitton LV Initiales Belt vs Fake Louis Vuitton LV Initiales Belt
- Real Louis Vuitton Sunglasses vs Fake Louis Vuitton Sunglasses
- Real Louis Vuitton Scarf vs Fake Louis Vuitton Scarf
- Real Louis Vuitton Bandeau vs Fake Louis Vuitton Bandeau
- Real Louis Vuitton Keychain vs Fake Louis Vuitton Keychain
- Real Louis Vuitton Luggage Tag vs Fake Louis Vuitton Luggage Tag

#### Shoes
- Real Louis Vuitton Sneakers vs Fake Louis Vuitton Sneakers
- Real Louis Vuitton Archlight vs Fake Louis Vuitton Archlight
- Real Louis Vuitton Trainer vs Fake Louis Vuitton Trainer
- Real Louis Vuitton Run Away vs Fake Louis Vuitton Run Away
- Real Louis Vuitton Loafers vs Fake Louis Vuitton Loafers

#### Patterns/Materials (General Searches)
- Real Louis Vuitton Monogram Canvas vs Fake Louis Vuitton Monogram Canvas
- Real Louis Vuitton Damier Ebene vs Fake Louis Vuitton Damier Ebene
- Real Louis Vuitton Damier Azur vs Fake Louis Vuitton Damier Azur
- Real Louis Vuitton Epi Leather vs Fake Louis Vuitton Epi Leather
- Real Louis Vuitton Empreinte Leather vs Fake Louis Vuitton Empreinte Leather
- Real Louis Vuitton Vernis vs Fake Louis Vuitton Vernis

#### Detail Searches (Authentication Points)
- Real Louis Vuitton Date Code vs Fake Louis Vuitton Date Code
- Real Louis Vuitton Stitching vs Fake Louis Vuitton Stitching
- Real Louis Vuitton Hardware vs Fake Louis Vuitton Hardware
- Real Louis Vuitton Zipper vs Fake Louis Vuitton Zipper
- Real Louis Vuitton Stamp vs Fake Louis Vuitton Stamp
- Real Louis Vuitton Made in France Tag vs Fake Louis Vuitton Made in France Tag
- Real Louis Vuitton Dust Bag vs Fake Louis Vuitton Dust Bag
- Real Louis Vuitton Box vs Fake Louis Vuitton Box

---

## Using the Brand Management Tool

### Step 1: Log In

1. Go to **https://metti-art.replit.app/admin/brands**
2. Enter password: `Metti`
3. Click "Access Dashboard"

### Step 2: Understanding Labels (Classes)

Labels are categories that tell the AI what an image represents. For each brand, you need TWO labels:

- **"Louis Vuitton"** - For AUTHENTIC/REAL products only
- **"Fake Louis Vuitton"** - For COUNTERFEIT/FAKE products only

### Step 3: Creating Labels

If the label you need doesn't exist:

1. Look at the "Brand Classes" panel on the left
2. Type the new label name in the text field (e.g., "Louis Vuitton" or "Fake Louis Vuitton")
3. Click the **+** button to create it
4. The label will appear in the list

**Important Label Naming:**
- For authentic items: Use brand name only (e.g., "Louis Vuitton")
- For counterfeit items: Prefix with "Fake" (e.g., "Fake Louis Vuitton")
- If product type is unknown, use "General" or "Fake General"

### Step 4: Uploading Single Images

For images that show ONLY a real item OR ONLY a fake item:

1. Click on the appropriate label in the left panel (e.g., "Louis Vuitton" for real, "Fake Louis Vuitton" for fake)
2. Use either method:
   - **Upload File:** Click the file input and select an image from your computer
   - **Add by URL:** Paste the image URL and click the upload button
3. The image will appear in the grid on the right

### Step 5: Using the Split Image Tool

Many of the best comparison images show real and fake items SIDE BY SIDE. The Split Image Tool handles these automatically.

**How it works:**
- The tool assumes **REAL is on the LEFT** and **FAKE is on the RIGHT**
- It splits the image exactly in half
- You assign labels to each half separately

**To use the Split Image Tool:**

1. Scroll down to the "Split Side-by-Side Image" section
2. Click the dashed upload area to select your side-by-side comparison image
3. The original image will appear with a preview
4. Click **"Split Image"** button
5. Two halves will appear:
   - **Left half (green border)** = REAL item
   - **Right half (red border)** = FAKE item
6. Use the dropdown under each half to select the appropriate label:
   - Left: Select "Louis Vuitton" (or other authentic brand label)
   - Right: Select "Fake Louis Vuitton" (or other fake brand label)
7. Click **"Upload Both Images"**
8. Both images are saved to their respective labels

**Tips for Split Images:**
- If a side-by-side image has the fake on the left and real on the right (opposite of normal), you can swap the labels when selecting
- Make sure both dropdowns have a label selected before uploading
- The tool works best with images where the division is clearly in the center

---

## Deleting Incorrect Images

If you accidentally add an image to the wrong category or add a poor-quality image:

1. Select the label containing the image in the left panel
2. Find the image in the grid on the right
3. Hover over the image - a red **X** button will appear in the top-right corner
4. Click the **X** button to delete the image
5. The image is removed from both the database and the Nyckel AI training set

---

## Best Practices for Data Entry

### Image Quality Guidelines

**DO upload:**
- Clear, well-lit photos
- Multiple angles (front, back, interior, hardware, stitching)
- Close-up detail shots
- Images that clearly show authentication markers

**DON'T upload:**
- Blurry or low-resolution images
- Images with watermarks covering key details
- Images where you can't clearly see the product
- Duplicate images

### Quantity Goals

For optimal AI accuracy, aim for:
- **Minimum:** 10-20 images per label
- **Good:** 50+ images per label
- **Excellent:** 100+ images per label

The more quality samples, the better the AI will perform at detecting fakes.

### Handling Unknown Products

If you find an image but don't know the specific product type:
- Use the **"General"** label for authentic items
- Use the **"Fake General"** label for counterfeit items

You can always recategorize later once the product is identified.

### Verification Before Upload

Before adding any image:
1. Confirm the source is reliable (authentication guides, reputable resellers, brand official sources)
2. Make sure you know whether it's authentic or fake
3. Choose the correct label

---

## Workflow Summary

1. **Search Google** using "Real [product] vs Fake [product]" format
2. **Download** high-quality comparison images
3. **Log in** to the Brand Management Tool
4. **Create labels** if they don't exist (e.g., "Louis Vuitton" and "Fake Louis Vuitton")
5. **For side-by-side images:** Use the Split Image Tool
6. **For single images:** Upload directly to the appropriate label
7. **Review** your uploads and delete any mistakes
8. **Repeat** for all products on the list

---

## Contact

When Louis Vuitton training data is complete, notify **Matt** to receive the next brand assignment.

For questions or technical issues, reach out to the development team.

---

*Last Updated: January 2026*
