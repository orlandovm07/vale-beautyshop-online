const PRODUCTS = [
  {
    "brand": "KEVIN&COCO",
    "category": "Lipstick Set",
    "name": "3 Colors Lip Kit",
    "ml": null,
    "presentation": "3 piezas",
    "available": true,
    "image": "img/106.webp"
  },
  {
    "brand": "KEVIN&COCO",
    "category": "Lipstick Set",
    "name": "3 Colors Lip Stick Set",
    "ml": null,
    "presentation": "3 piezas",
    "available": true,
    "image": "img/107.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Body Lotion",
    "name": "Advanced Repair",
    "ml": 295,
    "available": true,
    "image": "img/01.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Body Lotion",
    "name": "Advanced Repair",
    "ml": 600,
    "available": true,
    "image": "img/02.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Afternoon Apple Picking",
    "ml": 29,
    "available": true,
    "image": "img/108.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Amber Romance",
    "ml": 250,
    "available": true,
    "image": "img/03.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Amber Romance",
    "ml": 236,
    "available": true,
    "image": "img/04.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Apple Aphrodisiac",
    "ml": 250,
    "available": true,
    "image": "img/73.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hair & Body Mist",
    "name": "Apple Golden Amber",
    "ml": 236,
    "available": true,
    "image": "img/05.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "Apple Golden Amber",
    "ml": 296,
    "available": true,
    "image": "img/06.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Aqua Kiss",
    "ml": 236,
    "available": true,
    "image": "img/07.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Aqua Kiss",
    "ml": 250,
    "available": true,
    "image": "img/08.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Bare",
    "ml": 250,
    "available": true,
    "image": "img/09.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Bare Vanilla",
    "ml": 236,
    "available": true,
    "image": "img/109.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Bare Vanilla",
    "ml": 250,
    "available": true,
    "image": "img/110.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Bare Vanilla Brûlée",
    "ml": 250,
    "available": true,
    "image": "img/111.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Lotion",
    "name": "Bare Vanilla Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/83.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Bare Vanilla Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/65.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Gift Set",
    "name": "Bare Vanilla Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/59.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Beach Waves",
    "ml": 473,
    "available": true,
    "image": "img/10.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Berry Bliss",
    "ml": 236,
    "available": true,
    "image": "img/11.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Black Cherry Merlot",
    "ml": 29,
    "available": true,
    "image": "img/112.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Blackberries & Basil",
    "ml": 29,
    "available": true,
    "image": "img/113.webp"
  },
  {
    "brand": "PINK",
    "category": "Body Mist",
    "name": "Blue Crush",
    "ml": 250,
    "available": true,
    "image": "img/114.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hair & Body Mist",
    "name": "Blue Jasmine Water Lily",
    "ml": 236,
    "available": true,
    "image": "img/12.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "Blue Jasmine Water Lily",
    "ml": 296,
    "available": true,
    "image": "img/13.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "Blue Jasmine Water Lily",
    "ml": 296,
    "available": true,
    "image": "img/14.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Blush Cherry Royale",
    "ml": 236,
    "available": true,
    "image": "img/90.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Blush Cherry Royale",
    "ml": 250,
    "available": true,
    "image": "img/79.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Bombshell",
    "ml": 250,
    "available": true,
    "image": "img/15.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Bombshell",
    "ml": 100,
    "available": true,
    "image": "img/97.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Bombshell Desire",
    "ml": 250,
    "available": true,
    "image": "img/16.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Bombshell Intense",
    "ml": 250,
    "available": true,
    "image": "img/17.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Bombshell Intense",
    "ml": 100,
    "available": true,
    "image": "img/98.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Bombshell Passion",
    "ml": 250,
    "available": true,
    "image": "img/18.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Bombshell Passion",
    "ml": 100,
    "available": true,
    "image": "img/99.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Bombshell Seduction",
    "ml": 250,
    "available": true,
    "image": "img/19.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Bubbly Rosé",
    "ml": 29,
    "available": true,
    "image": "img/115.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Canyon Blooms with Red Poppy",
    "ml": 250,
    "available": true,
    "image": "img/116.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Champagne Apple & Honey",
    "ml": 29,
    "available": true,
    "image": "img/117.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Champagne Toast",
    "ml": 29,
    "available": true,
    "image": "img/118.webp"
  },
  {
    "brand": "Serendipity Bits",
    "category": "Hand Sanitizer Duo",
    "name": "Cherry Blossom & Vanilla Honey",
    "ml": 80,
    "available": true,
    "image": "img/119.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Cherry Crush",
    "ml": 236,
    "available": true,
    "image": "img/20.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Spray",
    "name": "Cherry Crush",
    "ml": 14,
    "available": true,
    "image": "img/100.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Cherry Desire",
    "ml": 236,
    "available": true,
    "image": "img/58.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Cherry Desire",
    "ml": 250,
    "available": true,
    "image": "img/78.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Cocoa Couture",
    "ml": 236,
    "available": true,
    "image": "img/88.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Cocoa Couture",
    "ml": 250,
    "available": true,
    "image": "img/72.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Body Lotion",
    "name": "Cocoa Glow",
    "ml": 400,
    "available": true,
    "image": "img/120.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Body Lotion",
    "name": "Cocoa Radiant",
    "ml": 295,
    "available": true,
    "image": "img/21.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Body Lotion",
    "name": "Cocoa Radiant",
    "ml": 600,
    "available": true,
    "image": "img/22.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Cocoa Radiant",
    "ml": 60,
    "available": true,
    "image": "img/121.webp"
  },
  {
    "brand": "PINK",
    "category": "Body Mist",
    "name": "Coconut & Creamy",
    "ml": 75,
    "available": true,
    "image": "img/122.webp"
  },
  {
    "brand": "Wish",
    "category": "Hand Sanitizer Triple",
    "name": "Coconut Cream / Dragonfruit / Cucumber",
    "ml": 105,
    "available": true,
    "image": "img/123.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "Coconut Milk Rose",
    "ml": 296,
    "available": true,
    "image": "img/23.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Coconut Passion",
    "ml": 236,
    "available": true,
    "image": "img/124.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Coconut Passion",
    "ml": 250,
    "available": true,
    "image": "img/125.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Coconut Waters",
    "ml": 473,
    "available": true,
    "image": "img/24.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Cozy Vanilla Almond",
    "ml": 29,
    "available": true,
    "image": "img/126.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Cozy Winter Cottage",
    "ml": 29,
    "available": true,
    "image": "img/127.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Cranberry & Eucalyptus",
    "ml": 29,
    "available": true,
    "image": "img/128.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Crimson Berry Kiss",
    "ml": 236,
    "available": true,
    "image": "img/56.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Crimson Berry Kiss",
    "ml": 250,
    "available": true,
    "image": "img/77.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Crisp Morning Air",
    "ml": 29,
    "available": true,
    "image": "img/129.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Elixir Nocturne Shimmer",
    "ml": 250,
    "available": true,
    "image": "img/130.webp"
  },
  {
    "brand": "USHAS",
    "category": "Eyeshadow",
    "name": "Eyeshadow Palette",
    "ml": null,
    "available": true,
    "image": "img/131.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Fashion Show 2026 – Angel Fantasy",
    "ml": 250,
    "available": true,
    "image": "img/74.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Fashion Show 2026 – Pink Diamond",
    "ml": 250,
    "available": true,
    "image": "img/70.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Fashion Show 2026 – Spotlight",
    "ml": 250,
    "available": true,
    "image": "img/67.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Fresh Balsam",
    "ml": 29,
    "available": true,
    "image": "img/132.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Fresh Sparkling Snow",
    "ml": 29,
    "available": true,
    "image": "img/133.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Golden Sweets",
    "ml": 236,
    "available": true,
    "image": "img/86.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Golden Sweets",
    "ml": 250,
    "available": true,
    "image": "img/75.webp"
  },
  {
    "brand": "USHAS",
    "category": "Face Powder & Concealer",
    "name": "Good Vibes — Pressed Powder & Concealer Cream",
    "ml": null,
    "available": true,
    "image": "img/134.webp"
  },
  {
    "brand": "Daise",
    "category": "Fragrance Body Mist",
    "name": "Hello — Raspberry & Mint",
    "ml": 100,
    "available": true,
    "image": "img/135.webp"
  },
  {
    "brand": "Olay",
    "category": "Bath Set",
    "name": "Holiday Harmony",
    "ml": 1093,
    "available": true,
    "image": "img/25.webp"
  },
  {
    "brand": "Olay",
    "category": "Bath Set",
    "name": "Holiday Hydration",
    "ml": 1093,
    "available": true,
    "image": "img/26.webp"
  },
  {
    "brand": "Dove",
    "category": "Body Wash",
    "name": "Holiday Treats – 3 Pack",
    "ml": "3 × 680",
    "available": true,
    "image": "img/91.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Honey Wildflower",
    "ml": 29,
    "available": true,
    "image": "img/136.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Hand Lotion",
    "name": "Hydra Healthy",
    "ml": 100,
    "available": true,
    "image": "img/137.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Indulgent Crème",
    "ml": 236,
    "available": true,
    "image": "img/85.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Indulgent Crème",
    "ml": 250,
    "available": true,
    "image": "img/68.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Japanese Cherry Blossom",
    "ml": 29,
    "available": true,
    "image": "img/138.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Jasmine Peach",
    "ml": 473,
    "available": true,
    "image": "img/27.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hair & Body Mist",
    "name": "Lavender Cashmere Wood",
    "ml": 236,
    "available": true,
    "image": "img/28.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "Lavender Cashmere Wood",
    "ml": 296,
    "available": true,
    "image": "img/29.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Lavender Vanilla",
    "ml": 29,
    "available": true,
    "image": "img/139.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Leaves",
    "ml": 29,
    "available": true,
    "image": "img/140.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Lip Balm",
    "name": "Lip Therapy Rosy Lips — 2 Pack",
    "ml": null,
    "presentation": "2 × 4.8 g (9.6 g)",
    "available": true,
    "image": "img/141.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Love",
    "ml": 100,
    "available": true,
    "image": "img/101.webp"
  },
  {
    "brand": "Hold Morning",
    "category": "Lip Gloss",
    "name": "Love Lip Gloss — Red",
    "ml": null,
    "available": true,
    "image": "img/142.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Love Spell",
    "ml": 236,
    "available": true,
    "image": "img/30.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Love Spell",
    "ml": 250,
    "available": true,
    "image": "img/31.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Lotion",
    "name": "Love Spell Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/81.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Love Spell Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/66.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Gift Set",
    "name": "Love Spell Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/62.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Mahogany Teakwood",
    "ml": 29,
    "available": true,
    "image": "img/143.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Marshmallow Pumpkin Latte",
    "ml": 29,
    "available": true,
    "image": "img/144.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Midnight Bloom",
    "ml": 250,
    "available": true,
    "image": "img/32.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Midnight Bloom",
    "ml": 236,
    "available": true,
    "image": "img/33.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Midnight Marshmallow",
    "ml": 250,
    "available": true,
    "image": "img/71.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Midnight Marshmallows",
    "ml": 236,
    "available": true,
    "image": "img/87.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Midnight Rouge",
    "ml": 29,
    "available": true,
    "image": "img/145.webp"
  },
  {
    "brand": "Tree Hut",
    "category": "Body Scrub",
    "name": "Moroccan Rose",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/146.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Ocean",
    "ml": 29,
    "available": true,
    "image": "img/147.webp"
  },
  {
    "brand": "Old Spice",
    "category": "Bath Set",
    "name": "Old Sice Edition Gift",
    "ml": 791,
    "available": true,
    "image": "img/34.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Panties",
    "name": "Panties",
    "ml": null,
    "presentation": "1 unidad",
    "available": true,
    "image": "img/148.webp"
  },
  {
    "brand": "Daise",
    "category": "Fragrance Body Mist",
    "name": "Peachy — Berry & Mandarin",
    "ml": 100,
    "available": true,
    "image": "img/149.webp"
  },
  {
    "brand": "Dove",
    "category": "Body Scrub",
    "name": "Pear Delight",
    "ml": null,
    "available": true,
    "image": "img/92.webp"
  },
  {
    "brand": "Dove",
    "category": "Body Scrub",
    "name": "Peppermint Bark",
    "ml": null,
    "presentation": "425 g",
    "available": true,
    "image": "img/95.webp"
  },
  {
    "brand": "USHAS",
    "category": "Blush",
    "name": "Perfect Touch",
    "ml": null,
    "available": true,
    "image": "img/150.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Pink Candy",
    "ml": 29,
    "available": true,
    "image": "img/151.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Pink Champagne",
    "ml": 473,
    "available": true,
    "image": "img/35.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Pink Peach Blossom",
    "ml": 29,
    "available": true,
    "image": "img/152.webp"
  },
  {
    "brand": "rhode",
    "category": "Blush",
    "name": "Pocket Blush",
    "ml": null,
    "presentation": "5.3 g",
    "available": true,
    "image": "img/153.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Pomegranate Raspberry",
    "ml": 473,
    "available": true,
    "image": "img/36.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Pumpkin Cupcake",
    "ml": 29,
    "available": true,
    "image": "img/154.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Pumpkin Pecan Waffles",
    "ml": 29,
    "available": true,
    "image": "img/155.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Pure Seduction",
    "ml": 250,
    "available": true,
    "image": "img/37.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Pure Seduction",
    "ml": 236,
    "available": true,
    "image": "img/38.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Pure Seduction Brûlée",
    "ml": 250,
    "available": true,
    "image": "img/156.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Lotion",
    "name": "Pure Seduction Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/82.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Pure Seduction Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/64.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Gift Set",
    "name": "Pure Seduction Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/60.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Pure Seduction Whipped",
    "ml": 236,
    "available": true,
    "image": "img/157.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Pure Seduction Whipped",
    "ml": 250,
    "available": true,
    "image": "img/158.webp"
  },
  {
    "brand": "Tree Hut",
    "category": "Body Scrub",
    "name": "Rainbow Sherbet",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/159.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Rich Vanilla Mystère",
    "ml": 236,
    "available": true,
    "image": "img/57.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Rich Vanilla Mystère",
    "ml": 250,
    "available": true,
    "image": "img/76.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Rosé Silk",
    "ml": 236,
    "available": true,
    "image": "img/89.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Rosé Silk",
    "ml": 250,
    "available": true,
    "image": "img/69.webp"
  },
  {
    "brand": "Smart Care",
    "category": "Hand Sanitizer",
    "name": "Rosewater",
    "ml": 40,
    "available": true,
    "image": "img/160.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Ruby Plum Nights",
    "ml": 236,
    "available": true,
    "image": "img/84.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Ruby Plum Nights",
    "ml": 250,
    "available": true,
    "image": "img/80.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Snowy Peach Berry",
    "ml": 29,
    "available": true,
    "image": "img/161.webp"
  },
  {
    "brand": "PINK",
    "category": "Body Mist",
    "name": "Sparkle & Scent — 4 Piece Set",
    "ml": 300,
    "available": true,
    "image": "img/162.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Strawberry Dream",
    "ml": 473,
    "available": true,
    "image": "img/39.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Strawberry Pound Cake",
    "ml": 29,
    "available": true,
    "image": "img/163.webp"
  },
  {
    "brand": "Smart Care",
    "category": "Hand Sanitizer",
    "name": "Strawberry Sanitizer & Lip Gloss Set",
    "ml": 40,
    "presentation": "40 mL + 6 mL",
    "available": true,
    "image": "img/164.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Strawberry Snowflakes",
    "ml": 29,
    "available": true,
    "image": "img/165.webp"
  },
  {
    "brand": "Dove",
    "category": "Body Scrub",
    "name": "Sugar Cookie",
    "ml": null,
    "available": true,
    "image": "img/93.webp"
  },
  {
    "brand": "Dove",
    "category": "Body Scrub",
    "name": "Sugar Cookie Sprinkle",
    "ml": null,
    "presentation": "425 g",
    "available": true,
    "image": "img/94.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Sundrenched Blooms with Beach Lily",
    "ml": 250,
    "available": true,
    "image": "img/166.webp"
  },
  {
    "brand": "Daise",
    "category": "Fragrance Body Mist",
    "name": "Sunny — Vanilla & Coconut",
    "ml": 100,
    "available": true,
    "image": "img/167.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Sunshine & Lemons",
    "ml": 29,
    "available": true,
    "image": "img/168.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Tangerine Twirl",
    "ml": 236,
    "available": true,
    "image": "img/40.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Spray",
    "name": "Tangerine Twirl",
    "ml": 14,
    "available": true,
    "image": "img/102.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Lotion",
    "name": "Tangerine Twirl",
    "ml": 236,
    "available": true,
    "image": "img/103.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Tease",
    "ml": 250,
    "available": true,
    "image": "img/41.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Tease",
    "ml": 100,
    "available": true,
    "image": "img/104.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Tease Crème Cloud",
    "ml": 250,
    "available": true,
    "image": "img/42.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Tease Strawberry Bisou",
    "ml": 250,
    "available": true,
    "image": "img/43.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Tease Strawberry Bisou",
    "ml": 100,
    "available": true,
    "image": "img/105.webp"
  },
  {
    "brand": "Tree Hut",
    "category": "Body Scrub",
    "name": "Tropical Mango",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/169.webp"
  },
  {
    "brand": "PINK",
    "category": "Body Mist",
    "name": "Vanilla & Dreamy",
    "ml": 75,
    "available": true,
    "image": "img/170.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hair & Body Mist",
    "name": "Vanilla Bean Macadamia",
    "ml": 236,
    "available": true,
    "image": "img/44.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "Vanilla Bean Macadamia",
    "ml": 296,
    "available": true,
    "image": "img/45.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "Vanilla Bean Macadamia",
    "ml": 296,
    "available": true,
    "image": "img/46.webp"
  },
  {
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Vanilla Cashmere",
    "ml": 473,
    "available": true,
    "image": "img/47.webp"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Vanilla Comfort",
    "ml": 60,
    "available": true,
    "image": "img/171.webp"
  },
  {
    "brand": "Veet",
    "category": "Hair Remover Cream",
    "name": "Veet HRC",
    "ml": 400,
    "available": true,
    "image": "img/48.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Velvet Berry Crème",
    "ml": 250,
    "available": true,
    "image": "img/172.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Velvet Petal",
    "ml": 236,
    "available": true,
    "image": "img/49.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fragrance Mist",
    "name": "Velvet Petal",
    "ml": 250,
    "available": true,
    "image": "img/50.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Mist",
    "name": "Velvet Petals Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/63.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Shimmer Fragrance Lotion",
    "name": "Velvet Petals Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/96.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Gift Set",
    "name": "Velvet Petals Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/61.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Fragance Mist",
    "name": "Very Sexy",
    "ml": 250,
    "available": true,
    "image": "img/51.webp"
  },
  {
    "brand": "USHAS",
    "category": "Mascara",
    "name": "Volume & Longlasting Mascara",
    "ml": null,
    "available": true,
    "image": "img/173.webp"
  },
  {
    "brand": "PINK",
    "category": "Body Mist",
    "name": "Warm & Cozy",
    "ml": 75,
    "available": true,
    "image": "img/174.webp"
  },
  {
    "brand": "Tree Hut",
    "category": "Body Scrub",
    "name": "Watermelon",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/175.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Watermelon Whirl",
    "ml": 236,
    "available": true,
    "image": "img/52.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Anti-Bacterial Hand Gel",
    "name": "Whipped Honey & Vanilla",
    "ml": 29,
    "available": true,
    "image": "img/176.webp"
  },
  {
    "brand": "Sour Lemon",
    "category": "Hand Sanitizer Duo",
    "name": "White Peach & Vanilla Bean",
    "ml": 80,
    "available": true,
    "image": "img/177.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hair & Body Mist",
    "name": "White Peach Mango",
    "ml": 236,
    "available": true,
    "image": "img/53.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "White Peach Mango",
    "ml": 296,
    "available": true,
    "image": "img/54.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "White Peach Mango",
    "ml": 296,
    "available": true,
    "image": "img/55.webp"
  }
];
