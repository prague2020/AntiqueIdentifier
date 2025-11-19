import { db } from "./db";
import { listings, fractionalAssets } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seedDemoData() {
  try {
    console.log("🌱 Seeding demo data...");

    // Create a demo user
    const { users } = await import("@shared/schema");
    const [demoUser] = await db
      .insert(users)
      .values({
        id: "demo-user-001",
        email: "demo@antiqueauction.com",
        firstName: "Demo",
        lastName: "Seller",
        accountType: "dealer",
      })
      .onConflictDoNothing()
      .returning();
    
    const demoUserId = demoUser?.id || "demo-user-001";
    console.log(`👤 Demo user: ${demoUserId}`);

    // Auction Listings Data
    const auctionListings = [
      {
        userId: demoUserId,
        itemName: "18th Century Chinese Porcelain Vase",
        category: "Ceramics",
        description: "Exquisite Qing Dynasty blue and white porcelain vase with intricate dragon motifs. Authenticated provenance from private European collection. Excellent condition with minor age-appropriate wear.",
        imageUrl: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800",
        listingType: "auction",
        reservePrice: "8500.00",
        currentBid: "7200.00",
        marketPrice: "12000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      },
      {
        userId: demoUserId,
        itemName: "Victorian Mahogany Dining Table",
        category: "Furniture",
        description: "Magnificent Victorian mahogany extending dining table, circa 1880. Features original brass hardware and hand-carved pedestal base. Can seat 10-12 guests when fully extended.",
        imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800",
        listingType: "auction",
        reservePrice: "3500.00",
        currentBid: "2800.00",
        marketPrice: "5000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      },
      {
        userId: demoUserId,
        itemName: "Art Deco Diamond and Sapphire Ring",
        category: "Jewelry",
        description: "Stunning Art Deco platinum ring featuring a 2.5 carat central diamond surrounded by calibr é-cut sapphires. Circa 1925. GIA certified. Original box included.",
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
        listingType: "auction",
        reservePrice: "15000.00",
        currentBid: "12500.00",
        marketPrice: "18000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      },
      {
        userId: demoUserId,
        itemName: "19th Century Oil Painting - European Landscape",
        category: "Art",
        description: "Original oil painting on canvas depicting a pastoral European landscape. Attributed to the school of the Barbizon painters, circa 1860-1880. Professionally cleaned and relined. Ornate gilt frame.",
        imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
        listingType: "auction",
        reservePrice: "6000.00",
        currentBid: "4500.00",
        marketPrice: "8500.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
      },
      {
        userId: demoUserId,
        itemName: "First Edition Rare Book Collection",
        category: "Books",
        description: "Collection of 12 first edition rare books including works by Charles Dickens and Jane Austen. All in excellent condition with original bindings. Authenticated by rare book specialist.",
        imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
        listingType: "auction",
        reservePrice: "4200.00",
        currentBid: "3500.00",
        marketPrice: "6000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
      },
      {
        userId: demoUserId,
        itemName: "Antique Persian Silk Rug",
        category: "Textiles",
        description: "Hand-knotted Persian silk rug from Isfahan, circa 1920. Approximately 9x12 feet. Features intricate floral medallion design in rich jewel tones. Museum-quality piece in excellent condition.",
        imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
        listingType: "auction",
        reservePrice: "12000.00",
        currentBid: "9800.00",
        marketPrice: "16000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
      },
      {
        userId: demoUserId,
        itemName: "Venetian Crystal Chandelier",
        category: "Glass",
        description: "Magnificent Venetian crystal chandelier, early 20th century. Hand-blown glass with 12 arms and over 200 hand-cut crystal prisms. Professionally rewired for modern use.",
        imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
        listingType: "auction",
        reservePrice: "7500.00",
        currentBid: "6200.00",
        marketPrice: "10000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      },
      {
        userId: demoUserId,
        itemName: "Sterling Silver Tea Service",
        category: "Silver",
        description: "Complete Georgian sterling silver tea service by renowned silversmith Paul Storr, London 1820. Five pieces including teapot, coffee pot, creamer, sugar bowl, and waste bowl. Hallmarked and in pristine condition.",
        imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=800",
        listingType: "auction",
        reservePrice: "9500.00",
        currentBid: "8000.00",
        marketPrice: "13000.00",
        status: "active",
        auctionEndDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000), // 9 days from now
      },
    ];

    // Insert auction listings
    console.log("📦 Inserting auction listings...");
    await db.insert(listings).values(auctionListings);
    console.log(`✅ Added ${auctionListings.length} auction listings`);

    // Fixed-Price Catalog Listings Data
    const catalogListings = [
      {
        userId: demoUserId,
        itemName: "Antique Brass Telescope",
        category: "Collectibles",
        description: "Beautiful 19th century brass telescope with mahogany tripod stand. Fully functional with original lenses. Perfect for collectors or nautical enthusiasts. Excellent condition with natural patina.",
        imageUrl: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800",
        listingType: "fixed",
        price: "850.00",
        marketPrice: "950.00",
        status: "active",
      },
      {
        userId: demoUserId,
        itemName: "Art Nouveau Bronze Sculpture",
        category: "Art",
        description: "Stunning Art Nouveau bronze sculpture of a dancer, circa 1910. Signed by the artist. Rich brown patina with excellent detail. Mounted on original marble base. A beautiful example of the period.",
        imageUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800",
        listingType: "fixed",
        price: "2400.00",
        marketPrice: "2800.00",
        status: "active",
      },
      {
        userId: demoUserId,
        itemName: "Vintage Leather Trunk",
        category: "Furniture",
        description: "Large antique steamer trunk with original leather covering and brass hardware. Interior features multiple compartments and original lining. Perfect for storage or as a statement piece. Circa 1920s.",
        imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800",
        listingType: "fixed",
        price: "650.00",
        marketPrice: "750.00",
        status: "active",
      },
      {
        userId: demoUserId,
        itemName: "Japanese Meiji Period Cloisonné Vase",
        category: "Ceramics",
        description: "Exquisite Japanese cloisonné vase from the Meiji period (1868-1912). Features intricate floral and bird designs with vibrant enamels on a deep blue ground. Excellent condition with no damage.",
        imageUrl: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
        listingType: "fixed",
        price: "1850.00",
        marketPrice: "2200.00",
        status: "active",
      },
      {
        userId: demoUserId,
        itemName: "Victorian Cameo Brooch",
        category: "Jewelry",
        description: "Beautiful Victorian-era shell cameo brooch set in ornate 14k gold frame. Depicts a classical female profile. Excellent carving detail. Comes with original presentation box. Circa 1880.",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
        listingType: "fixed",
        price: "1200.00",
        marketPrice: "1450.00",
        status: "active",
      },
      {
        userId: demoUserId,
        itemName: "Antique Oak Roll-Top Desk",
        category: "Furniture",
        description: "Classic American oak roll-top desk, circa 1900. Features original hardware, multiple drawers and cubby holes. Roll-top functions smoothly. Perfect for home office or study. Professionally refinished.",
        imageUrl: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800",
        listingType: "fixed",
        price: "1950.00",
        marketPrice: "2300.00",
        status: "active",
      },
    ];

    // Insert catalog listings
    console.log("🏪 Inserting catalog listings...");
    await db.insert(listings).values(catalogListings);
    console.log(`✅ Added ${catalogListings.length} catalog listings`);

    // Fractional Assets Data - Cash-based
    const fractionalAssetsData = [
      {
        itemName: "Rare Fabergé Imperial Egg Replica",
        description: "Museum-quality replica of the Imperial Fabergé egg commissioned by Tsar Nicholas II. Created by master craftsmen using authentic techniques and precious materials including gold, diamonds, and enamel. Own a piece of this extraordinary historical artifact.",
        category: "Jewelry",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
        assetType: "cash",
        totalValue: "250000.00",
        totalShares: 100,
        availableShares: 73,
        pricePerShare: "2500.00",
        estimatedAnnualReturn: "8.5",
        maker: "Fabergé Atelier (Replica)",
        dateCreated: "2020",
        condition: "Mint",
        provenance: "Commissioned replica with certificate of authenticity. Stored in climate-controlled vault.",
        status: "active",
      },
      {
        itemName: "Ming Dynasty Bronze Buddha",
        description: "Extraordinary 15th century Ming Dynasty bronze Buddha statue. Standing 18 inches tall with original gilding and exceptional detail. Authenticated by leading Asian art experts. Represents a rare investment opportunity in museum-grade Chinese antiquities.",
        category: "Art",
        imageUrl: "https://images.unsplash.com/photo-1604762537081-85767cd843b5?w=800",
        assetType: "cash",
        totalValue: "180000.00",
        totalShares: 100,
        availableShares: 45,
        pricePerShare: "1800.00",
        estimatedAnnualReturn: "12.0",
        maker: "Unknown Ming Dynasty Artisan",
        dateCreated: "1400-1450",
        condition: "Excellent",
        provenance: "Documented provenance dating back to 1920s European collection. Export papers and authentication certificates included.",
        status: "active",
      },
      {
        itemName: "Chippendale Mahogany Secretary Desk",
        description: "Exceptional 18th century Chippendale mahogany secretary desk with original brass hardware. Features secret compartments and hand-carved shell motifs. One of the finest examples of American colonial furniture available for fractional ownership.",
        category: "Furniture",
        imageUrl: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800",
        assetType: "cash",
        totalValue: "95000.00",
        totalShares: 100,
        availableShares: 62,
        pricePerShare: "950.00",
        estimatedAnnualReturn: "6.5",
        maker: "Thomas Chippendale (Attributed)",
        dateCreated: "1765-1780",
        condition: "Excellent",
        provenance: "Private Philadelphia collection since 1890s. Professionally conserved in 2018.",
        status: "active",
      },
      {
        itemName: "Ancient Roman Gold Coin Collection",
        description: "Curated collection of 25 ancient Roman gold Aurei coins spanning multiple emperors. Each coin authenticated and graded by NGC. Includes coins from Julius Caesar, Augustus, and Nero. Exceptional investment-grade numismatic collection.",
        category: "Collectibles",
        imageUrl: "https://images.unsplash.com/photo-1625806786037-2af608423424?w=800",
        assetType: "cash",
        totalValue: "320000.00",
        totalShares: 100,
        availableShares: 88,
        pricePerShare: "3200.00",
        estimatedAnnualReturn: "10.0",
        maker: "Roman Imperial Mint",
        dateCreated: "27 BC - 68 AD",
        condition: "NGC Graded (Various)",
        provenance: "Assembled over 30 years from major auction houses. Complete documentation and NGC certification for all pieces.",
        status: "active",
      },
      {
        itemName: "Tiffany Studios Dragonfly Lamp",
        description: "Iconic Tiffany Studios leaded glass dragonfly table lamp, circa 1905. Features intricate stained glass shade with over 300 individual pieces. Bronze base with original patina. One of the most sought-after American Art Nouveau pieces.",
        category: "Glass",
        imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
        assetType: "cash",
        totalValue: "425000.00",
        totalShares: 100,
        availableShares: 34,
        pricePerShare: "4250.00",
        estimatedAnnualReturn: "9.5",
        maker: "Tiffany Studios, New York",
        dateCreated: "1905",
        condition: "Excellent",
        provenance: "Original owner documentation. Featured in Tiffany exhibition at Metropolitan Museum of Art. Professional conservation in 2015.",
        status: "active",
      },
    ];

    // NFT Assets Data - Using OFT token standard
    const nftAssetsData = [
      {
        itemName: "Luxury Manhattan Penthouse - NFT Shares",
        description: "Own fractional NFT shares of a prime Manhattan penthouse at Central Park South. This 4,500 sq ft residence features panoramic city views, marble finishes, and access to 5-star amenities. Each NFT represents ownership rights with rental income distribution.",
        category: "Real Estate",
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        assetType: "nft",
        totalValue: "12500000.00",
        totalShares: 10000,
        availableShares: 7200,
        pricePerShare: "1250.00",
        estimatedAnnualReturn: "5.5",
        maker: "Manhattan Luxury Properties LLC",
        dateCreated: "2023",
        condition: "Mint - Newly Constructed",
        provenance: "Premium Central Park South location. Property managed by certified real estate management firm.",
        tokenStandard: "OFT",
        nftSizeOptions: ["5k", "10k", "25k", "50k"],
        perks: ["Quarterly rental income distribution", "Annual property visit rights", "Priority booking for personal use (fee-based)", "Access to building amenities"],
        status: "active",
      },
      {
        itemName: "Banksy 'Girl with Balloon' Edition - NFT Collection",
        description: "Authenticated limited edition print of Banksy's iconic 'Girl with Balloon' tokenized as NFT shares. Each token represents fractional ownership with rights to exhibition fees and future sale proceeds. Stored in museum-grade conditions.",
        category: "Art",
        imageUrl: "https://images.unsplash.com/photo-1578926314433-e2789279f4aa?w=800&q=80",
        assetType: "nft",
        totalValue: "850000.00",
        totalShares: 5000,
        availableShares: 3400,
        pricePerShare: "170.00",
        estimatedAnnualReturn: "15.0",
        maker: "Banksy",
        dateCreated: "2006",
        condition: "Excellent",
        provenance: "Authenticated by Pest Control. Edition 127/500. Previously exhibited at Tate Modern.",
        tokenStandard: "OFT",
        nftSizeOptions: ["5k", "10k", "20k"],
        perks: ["Share of exhibition rental fees", "Digital gallery display rights", "Voting rights on loan requests", "Annual valuation reports"],
        status: "active",
      },
      {
        itemName: "Malibu Beachfront Villa - Tokenized Property",
        description: "Fractional ownership of a stunning 6-bedroom Malibu beachfront estate via NFT tokens. Direct ocean access, infinity pool, and celebrity neighborhood. Token holders receive rental income and appreciation rights.",
        category: "Real Estate",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        assetType: "nft",
        totalValue: "8900000.00",
        totalShares: 8000,
        availableShares: 5600,
        pricePerShare: "1112.50",
        estimatedAnnualReturn: "7.0",
        maker: "Pacific Coast Estates",
        dateCreated: "2022",
        condition: "Excellent - Recently Renovated",
        provenance: "Featured in Architectural Digest 2022. Professionally managed vacation rental with 85% occupancy rate.",
        tokenStandard: "OFT",
        nftSizeOptions: ["5k", "10k", "25k", "100k"],
        perks: ["Monthly rental income payouts", "7 days/year personal use reservation", "Property management vote", "Concierge service access"],
        status: "active",
      },
      {
        itemName: "Rare 1962 Ferrari 250 GTO - Digital Ownership",
        description: "Historic 1962 Ferrari 250 GTO, one of only 36 ever made, now available through NFT fractional ownership. This championship-winning vehicle represents automotive royalty with museum display and occasional exhibition use.",
        category: "Collectibles",
        imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
        assetType: "nft",
        totalValue: "48000000.00",
        totalShares: 20000,
        availableShares: 14500,
        pricePerShare: "2400.00",
        estimatedAnnualReturn: "10.5",
        maker: "Ferrari S.p.A.",
        dateCreated: "1962",
        condition: "Concours - Museum Quality",
        provenance: "Race history documented. 1963 Le Mans participant. Restoration by Ferrari Classiche 2018.",
        tokenStandard: "OFT",
        nftSizeOptions: ["10k", "25k", "50k", "100k"],
        perks: ["Share of exhibition fees", "Private viewing appointments", "Annual rally participation lottery", "Ferrari owner events access"],
        status: "active",
      },
    ];

    // Insert fractional assets (cash + NFT)
    console.log("💎 Inserting fractional assets...");
    await db.insert(fractionalAssets).values([...fractionalAssetsData, ...nftAssetsData]);
    console.log(`✅ Added ${fractionalAssetsData.length} cash-based assets`);
    console.log(`✅ Added ${nftAssetsData.length} NFT-based assets`);

    // Seed ONFA Exchange (NFT secondary marketplace)
    console.log("\n🎨 Seeding ONFA Exchange NFTs...");
    const { nfts, nftOwnership, nftListings } = await import("@shared/schema");
    
    // Get existing NFTs
    const existingNfts = await db.select().from(nfts).limit(40);
    
    if (existingNfts.length > 0) {
      console.log(`📦 Found ${existingNfts.length} NFTs to distribute...`);
      
      // Distribute NFTs among demo users (user1, dealer1, admin)
      const demoUsers = ["demo-user-1", "demo-dealer-1", "demo-admin"];
      const ownershipData: any[] = [];
      const listingsData: any[] = [];
      
      existingNfts.forEach((nft, index) => {
        const ownerId = demoUsers[index % demoUsers.length];
        
        // Create ownership
        ownershipData.push({
          userId: ownerId,
          nftId: nft.id,
          purchasePrice: nft.priceOFT,
          purchasedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random within last 30 days
        });
        
        // List about 75% of NFTs on the secondary market
        if (Math.random() < 0.75) {
          // Vary prices: some below original, some above
          const priceFactor = 0.7 + Math.random() * 0.8; // 0.7x to 1.5x original price
          const listingPrice = (parseFloat(nft.priceOFT) * priceFactor).toFixed(2);
          
          listingsData.push({
            nftId: nft.id,
            sellerId: ownerId,
            priceOFT: listingPrice,
            status: "active",
          });
        }
      });
      
      // Insert ownership records
      await db.insert(nftOwnership).values(ownershipData);
      console.log(`✅ Created ${ownershipData.length} NFT ownership records`);
      
      // Insert listings for secondary market
      await db.insert(nftListings).values(listingsData);
      console.log(`✅ Created ${listingsData.length} active listings on ONFA Exchange`);
    }

    console.log("\n🎉 Demo data seeded successfully!");
    console.log("\n📊 Summary:");
    console.log(`   - ${auctionListings.length} auction listings`);
    console.log(`   - ${catalogListings.length} catalog listings`);
    console.log(`   - ${fractionalAssetsData.length} cash fractional assets`);
    console.log(`   - ${nftAssetsData.length} NFT fractional assets`);
    console.log(`   - ${existingNfts.length} ONFA NFTs distributed`);
    console.log("\n🔗 View at:");
    console.log("   - Auction Catalog: /auction-catalog");
    console.log("   - Fractional Marketplace: /fractional");
    console.log("   - ONFA Exchange: /onfa");

  } catch (error) {
    console.error("❌ Error seeding data:", error);
    throw error;
  }
}
