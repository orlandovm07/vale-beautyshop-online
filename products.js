const PRODUCTS = [
  {
    "brand": "KEVIN&COCO",
    "category": "Makeup",
    "name": "3 Colors Lip Kit",
    "ml": null,
    "presentation": "3 piezas",
    "available": true,
    "image": "img/178.webp",
    "originalCategory": "Lipstick Set"
  },
  {
    "brand": "KEVIN&COCO",
    "category": "Makeup",
    "name": "3 Colors Lip Stick Set",
    "ml": null,
    "presentation": "3 piezas",
    "available": true,
    "image": "img/179.webp",
    "originalCategory": "Lipstick Set"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Wash",
    "name": "A Thousand Wishes",
    "ml": 295,
    "available": true,
    "image": "img/106.webp",
    "originalCategory": "Body Wash"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "A Thousand Wishes",
    "ml": null,
    "available": true,
    "image": "img/114.webp",
    "presentation": "70 g",
    "originalCategory": "Travel Size Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "A Thousand Wishes",
    "ml": 75,
    "available": true,
    "image": "img/115.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Advanced Repair",
    "ml": 295,
    "available": true,
    "image": "img/01.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Advanced Repair",
    "ml": 600,
    "available": true,
    "image": "img/02.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Afternoon Apple Picking",
    "ml": 29,
    "available": true,
    "image": "img/180.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Amber Romance",
    "ml": 236,
    "available": true,
    "image": "img/04.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Amber Romance",
    "ml": 250,
    "available": true,
    "image": "img/03.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Apple Aphrodisiac",
    "ml": 250,
    "available": true,
    "image": "img/73.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Body Wash",
    "name": "Apple Golden Amber",
    "ml": 296,
    "available": true,
    "image": "img/06.webp",
    "originalCategory": "Cream Body Wash"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Apple Golden Amber",
    "ml": 236,
    "available": true,
    "image": "img/05.webp",
    "originalCategory": "Hair & Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Aqua Kiss",
    "ml": 236,
    "available": true,
    "image": "img/07.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Aqua Kiss",
    "ml": 250,
    "available": true,
    "image": "img/08.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "At the Beach",
    "ml": 75,
    "available": true,
    "image": "img/116.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "At the Beach",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/210.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "At the Beach",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/230.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Bare",
    "ml": 250,
    "available": true,
    "image": "img/09.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Bare Vanilla",
    "ml": 236,
    "available": true,
    "image": "img/181.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Bare Vanilla",
    "ml": 250,
    "available": true,
    "image": "img/182.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Bare Vanilla Brûlée",
    "ml": 250,
    "available": true,
    "image": "img/183.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Bare Vanilla Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/83.webp",
    "originalCategory": "Shimmer Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Bare Vanilla Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/65.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Sets",
    "name": "Bare Vanilla Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/59.webp",
    "originalCategory": "Gift Set"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Beach Waves",
    "ml": 473,
    "available": true,
    "image": "img/10.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Mist",
    "name": "Berry Bliss",
    "ml": 236,
    "available": true,
    "image": "img/11.webp",
    "originalCategory": "Perfume Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Black Cherry Merlot",
    "ml": 29,
    "available": true,
    "image": "img/184.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Blackberries & Basil",
    "ml": 29,
    "available": true,
    "image": "img/185.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "PINK",
    "category": "Mist",
    "name": "Blue Crush",
    "ml": 250,
    "available": true,
    "image": "img/186.webp",
    "originalCategory": "Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Body Wash",
    "name": "Blue Jasmine Water Lily",
    "ml": 296,
    "available": true,
    "image": "img/14.webp",
    "originalCategory": "Cream Body Wash"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Blue Jasmine Water Lily",
    "ml": 236,
    "available": true,
    "image": "img/12.webp",
    "originalCategory": "Hair & Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Blue Jasmine Water Lily",
    "ml": 296,
    "available": true,
    "image": "img/13.webp",
    "originalCategory": "Hydrating Body Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Blush Cherry Royale",
    "ml": 236,
    "available": true,
    "image": "img/90.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Blush Cherry Royale",
    "ml": 250,
    "available": true,
    "image": "img/79.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Bombshell",
    "ml": 100,
    "available": true,
    "image": "img/97.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Bombshell",
    "ml": 250,
    "available": true,
    "image": "img/15.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Bombshell Desire",
    "ml": 250,
    "available": true,
    "image": "img/16.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Bombshell Intense",
    "ml": 100,
    "available": true,
    "image": "img/98.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Bombshell Intense",
    "ml": 250,
    "available": true,
    "image": "img/17.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Bombshell Passion",
    "ml": 100,
    "available": true,
    "image": "img/99.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Bombshell Passion",
    "ml": 250,
    "available": true,
    "image": "img/18.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Bombshell Seduction",
    "ml": 250,
    "available": true,
    "image": "img/19.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Bubbly Rosé",
    "ml": 29,
    "available": true,
    "image": "img/187.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Butterfly",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/211.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Butterfly",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/231.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Canyon Blooms with Red Poppy",
    "ml": 250,
    "available": true,
    "image": "img/188.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Champagne Apple & Honey",
    "ml": null,
    "available": true,
    "image": "img/117.webp",
    "presentation": "70 g",
    "originalCategory": "Travel Size Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Champagne Apple & Honey",
    "ml": 75,
    "available": true,
    "image": "img/118.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Champagne Apple & Honey",
    "ml": 29,
    "available": true,
    "image": "img/189.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Champagne Toast",
    "ml": null,
    "available": true,
    "image": "img/107.webp",
    "presentation": "226 g",
    "originalCategory": "Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Champagne Toast",
    "ml": null,
    "available": true,
    "image": "img/119.webp",
    "presentation": "70 g",
    "originalCategory": "Travel Size Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Champagne Toast",
    "ml": 88,
    "available": true,
    "image": "img/121.webp",
    "originalCategory": "Travel Size Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Wash",
    "name": "Champagne Toast",
    "ml": 88,
    "available": true,
    "image": "img/122.webp",
    "originalCategory": "Travel Size Body Wash"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Champagne Toast",
    "ml": 75,
    "available": true,
    "image": "img/120.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Champagne Toast",
    "ml": 29,
    "available": true,
    "image": "img/190.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Serendipity Bits",
    "category": "Hand Sanitizer",
    "name": "Cherry Blossom & Vanilla Honey",
    "ml": 80,
    "available": true,
    "image": "img/191.webp",
    "originalCategory": "Hand Sanitizer Duo"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Cherry Crush",
    "ml": 14,
    "available": true,
    "image": "img/100.webp",
    "originalCategory": "Anti-Bacterial Hand Spray"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Mist",
    "name": "Cherry Crush",
    "ml": 236,
    "available": true,
    "image": "img/20.webp",
    "originalCategory": "Perfume Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Cherry Desire",
    "ml": 236,
    "available": true,
    "image": "img/58.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Cherry Desire",
    "ml": 250,
    "available": true,
    "image": "img/78.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Cocoa Couture",
    "ml": 236,
    "available": true,
    "image": "img/88.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Cocoa Couture",
    "ml": 250,
    "available": true,
    "image": "img/72.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Cocoa Glow",
    "ml": 400,
    "available": true,
    "image": "img/192.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Cocoa Radiant",
    "ml": 295,
    "available": true,
    "image": "img/21.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Cocoa Radiant",
    "ml": 600,
    "available": true,
    "image": "img/22.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Cocoa Radiant",
    "ml": 60,
    "available": true,
    "image": "img/193.webp",
    "originalCategory": "Lotion"
  },
  {
    "brand": "PINK",
    "category": "Mist",
    "name": "Coconut & Creamy",
    "ml": 75,
    "available": true,
    "image": "img/194.webp",
    "originalCategory": "Body Mist"
  },
  {
    "brand": "Wish",
    "category": "Hand Sanitizer",
    "name": "Coconut Cream / Dragonfruit / Cucumber",
    "ml": 105,
    "available": true,
    "image": "img/195.webp",
    "originalCategory": "Hand Sanitizer Triple"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Coconut Milk Rose",
    "ml": 296,
    "available": true,
    "image": "img/23.webp",
    "originalCategory": "Hydrating Body Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Coconut Passion",
    "ml": 236,
    "available": true,
    "image": "img/196.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Coconut Passion",
    "ml": 250,
    "available": true,
    "image": "img/197.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Coconut Waters",
    "ml": 473,
    "available": true,
    "image": "img/24.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Covered in Roses",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/212.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Covered in Roses",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/232.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Cozy Vanilla Almond",
    "ml": 29,
    "available": true,
    "image": "img/198.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Cozy Winter Cottage",
    "ml": 29,
    "available": true,
    "image": "img/199.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Cranberry & Eucalyptus",
    "ml": 29,
    "available": true,
    "image": "img/200.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Crimson Berry Kiss",
    "ml": 236,
    "available": true,
    "image": "img/56.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Crimson Berry Kiss",
    "ml": 250,
    "available": true,
    "image": "img/77.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Crisp Morning Air",
    "ml": 29,
    "available": true,
    "image": "img/201.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Elixir Nocturne Shimmer",
    "ml": 250,
    "available": true,
    "image": "img/202.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "USHAS",
    "category": "Makeup",
    "name": "Eyeshadow Palette",
    "ml": null,
    "available": true,
    "image": "img/203.webp",
    "originalCategory": "Eyeshadow"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Fashion Show 2026 – Angel Fantasy",
    "ml": 250,
    "available": true,
    "image": "img/74.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Fashion Show 2026 – Pink Diamond",
    "ml": 250,
    "available": true,
    "image": "img/70.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Fashion Show 2026 – Spotlight",
    "ml": 250,
    "available": true,
    "image": "img/67.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Fresh Balsam",
    "ml": 29,
    "available": true,
    "image": "img/204.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Fresh Sparkling Snow",
    "ml": 29,
    "available": true,
    "image": "img/205.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Gingham Blue",
    "ml": null,
    "available": true,
    "image": "img/123.webp",
    "presentation": "70 g",
    "originalCategory": "Travel Size Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Gingham Blue",
    "ml": 75,
    "available": true,
    "image": "img/124.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Gingham Gorgeous",
    "ml": null,
    "available": true,
    "image": "img/108.webp",
    "presentation": "226 g",
    "originalCategory": "Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Gingham Gorgeous",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/213.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Golden Sweets",
    "ml": 236,
    "available": true,
    "image": "img/86.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Golden Sweets",
    "ml": 250,
    "available": true,
    "image": "img/75.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "USHAS",
    "category": "Makeup",
    "name": "Good Vibes — Pressed Powder & Concealer Cream",
    "ml": null,
    "available": true,
    "image": "img/206.webp",
    "originalCategory": "Face Powder & Concealer"
  },
  {
    "brand": "Daise",
    "category": "Mist",
    "name": "Hello — Raspberry & Mint",
    "ml": 100,
    "available": true,
    "image": "img/135.webp",
    "originalCategory": "Fragrance Body Mist"
  },
  {
    "brand": "Olay",
    "category": "Sets",
    "name": "Holiday Harmony",
    "ml": 1093,
    "available": true,
    "image": "img/25.webp",
    "originalCategory": "Bath Set"
  },
  {
    "brand": "Olay",
    "category": "Sets",
    "name": "Holiday Hydration",
    "ml": 1093,
    "available": true,
    "image": "img/26.webp",
    "originalCategory": "Bath Set"
  },
  {
    "brand": "Dove",
    "category": "Body Wash",
    "name": "Holiday Treats – 3 Pack",
    "ml": "3 × 680",
    "available": true,
    "image": "img/91.webp",
    "originalCategory": "Body Wash"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Honey Wildflower",
    "ml": 29,
    "available": true,
    "image": "img/136.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Hydra Healthy",
    "ml": 100,
    "available": true,
    "image": "img/137.webp",
    "originalCategory": "Hand Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "In the Stars",
    "ml": 75,
    "available": true,
    "image": "img/125.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "In the Stars",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/214.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "In the Stars",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/233.webp"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Indulgent Crème",
    "ml": 236,
    "available": true,
    "image": "img/85.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Indulgent Crème",
    "ml": 250,
    "available": true,
    "image": "img/68.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Into the Night",
    "ml": null,
    "available": true,
    "image": "img/109.webp",
    "presentation": "226 g",
    "originalCategory": "Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Into the Night",
    "ml": 88,
    "available": true,
    "image": "img/127.webp",
    "originalCategory": "Travel Size Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Into the Night",
    "ml": 75,
    "available": true,
    "image": "img/126.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Japanese Cherry Blossom",
    "ml": 236,
    "available": true,
    "image": "img/110.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Japanese Cherry Blossom",
    "ml": 88,
    "available": true,
    "image": "img/129.webp",
    "originalCategory": "Travel Size Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Japanese Cherry Blossom",
    "ml": 75,
    "available": true,
    "image": "img/128.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Japanese Cherry Blossom",
    "ml": 29,
    "available": true,
    "image": "img/138.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Japanese Cherry Blossom",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/215.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Japanese Cherry Blossom",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/234.webp"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Jasmine Peach",
    "ml": 473,
    "available": true,
    "image": "img/27.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Lavender Cashmere Wood",
    "ml": 236,
    "available": true,
    "image": "img/28.webp",
    "originalCategory": "Hair & Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Lavender Cashmere Wood",
    "ml": 296,
    "available": true,
    "image": "img/29.webp",
    "originalCategory": "Hydrating Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Lavender Vanilla",
    "ml": 29,
    "available": true,
    "image": "img/139.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Leaves",
    "ml": 29,
    "available": true,
    "image": "img/140.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Vaseline",
    "category": "Makeup",
    "name": "Lip Therapy Rosy Lips — 2 Pack",
    "ml": null,
    "presentation": "2 × 4.8 g (9.6 g)",
    "available": true,
    "image": "img/141.webp",
    "originalCategory": "Lip Balm"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Love",
    "ml": 100,
    "available": true,
    "image": "img/101.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Hold Morning",
    "category": "Makeup",
    "name": "Love Lip Gloss — Red",
    "ml": null,
    "available": true,
    "image": "img/142.webp",
    "originalCategory": "Lip Gloss"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Love Spell",
    "ml": 236,
    "available": true,
    "image": "img/30.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Love Spell",
    "ml": 250,
    "available": true,
    "image": "img/31.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Love Spell Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/81.webp",
    "originalCategory": "Shimmer Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Love Spell Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/66.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Sets",
    "name": "Love Spell Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/62.webp",
    "originalCategory": "Gift Set"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries All Eyes on Her",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/208.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries All Eyes on Her",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/228.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Amber Era",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/209.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Amber Era",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/229.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Midnight Addiction",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/216.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Midnight Addiction",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/235.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Orchid Effect",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/217.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Orchid Effect",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/236.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Pink Obsessed",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/218.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Pink Obsessed",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/237.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Trace of Blue",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/224.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Trace of Blue",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/243.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Viva Vanilla",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/226.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Viva Vanilla",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/245.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Luxuries Worth Wanting",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/227.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Luxuries Worth Wanting",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/246.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Mahogany Teakwood",
    "ml": 29,
    "available": true,
    "image": "img/143.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Marshmallow Pumpkin Latte",
    "ml": 29,
    "available": true,
    "image": "img/144.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Midnight Bloom",
    "ml": 236,
    "available": true,
    "image": "img/33.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Midnight Bloom",
    "ml": 250,
    "available": true,
    "image": "img/32.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Midnight Marshmallow",
    "ml": 250,
    "available": true,
    "image": "img/71.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Midnight Marshmallows",
    "ml": 236,
    "available": true,
    "image": "img/87.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Midnight Rouge",
    "ml": 29,
    "available": true,
    "image": "img/145.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Tree Hut",
    "category": "Scrub",
    "name": "Moroccan Rose",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/146.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Ocean",
    "ml": null,
    "available": true,
    "image": "img/111.webp",
    "presentation": "226 g",
    "originalCategory": "Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Ocean",
    "ml": 29,
    "available": true,
    "image": "img/147.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Old Spice",
    "category": "Sets",
    "name": "Old Sice Edition Gift",
    "ml": 791,
    "available": true,
    "image": "img/34.webp",
    "originalCategory": "Bath Set"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Panties",
    "name": "Panties",
    "ml": null,
    "presentation": "1 unidad",
    "available": true,
    "image": "img/148.webp",
    "originalCategory": "Panties"
  },
  {
    "brand": "Daise",
    "category": "Mist",
    "name": "Peachy — Berry & Mandarin",
    "ml": 100,
    "available": true,
    "image": "img/149.webp",
    "originalCategory": "Fragrance Body Mist"
  },
  {
    "brand": "Dove",
    "category": "Scrub",
    "name": "Pear Delight",
    "ml": null,
    "available": true,
    "image": "img/92.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Dove",
    "category": "Scrub",
    "name": "Peppermint Bark",
    "ml": null,
    "presentation": "425 g",
    "available": true,
    "image": "img/95.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "USHAS",
    "category": "Makeup",
    "name": "Perfect Touch",
    "ml": null,
    "available": true,
    "image": "img/150.webp",
    "originalCategory": "Blush"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Pink Candy",
    "ml": 29,
    "available": true,
    "image": "img/151.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Pink Champagne",
    "ml": 473,
    "available": true,
    "image": "img/35.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Pink Peach Blossom",
    "ml": 29,
    "available": true,
    "image": "img/152.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Platinum",
    "ml": null,
    "available": true,
    "image": "img/130.webp",
    "presentation": "70 g",
    "originalCategory": "Travel Size Body Cream"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Platinum",
    "ml": 75,
    "available": true,
    "image": "img/131.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Platinum",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/219.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Platinum",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/238.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Mist",
    "name": "Plum Please",
    "ml": 236,
    "available": true,
    "originalCategory": "Perfume Mist",
    "image": "img/207.webp"
  },
  {
    "brand": "rhode",
    "category": "Makeup",
    "name": "Pocket Blush",
    "ml": null,
    "presentation": "5.3 g",
    "available": true,
    "image": "img/153.webp",
    "originalCategory": "Blush"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Accessories",
    "name": "PocketBac Holder - Colores surtidos",
    "ml": null,
    "available": true,
    "image": "img/113.webp",
    "presentation": "1 Unidad",
    "originalCategory": "PocketBac Holder"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Accessories",
    "name": "PocketBac Holder Pink Bow",
    "ml": null,
    "available": true,
    "image": "img/112.webp",
    "presentation": "1 Unidad",
    "originalCategory": "PocketBac Holder"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Pomegranate Raspberry",
    "ml": 473,
    "available": true,
    "image": "img/36.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Pumpkin Cupcake",
    "ml": 29,
    "available": true,
    "image": "img/154.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Pumpkin Pecan Waffles",
    "ml": 29,
    "available": true,
    "image": "img/155.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Pure Seduction",
    "ml": 236,
    "available": true,
    "image": "img/38.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Pure Seduction",
    "ml": 250,
    "available": true,
    "image": "img/37.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Pure Seduction Brûlée",
    "ml": 250,
    "available": true,
    "image": "img/156.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Pure Seduction Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/82.webp",
    "originalCategory": "Shimmer Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Pure Seduction Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/64.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Sets",
    "name": "Pure Seduction Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/60.webp",
    "originalCategory": "Gift Set"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Pure Seduction Whipped",
    "ml": 236,
    "available": true,
    "image": "img/157.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Pure Seduction Whipped",
    "ml": 250,
    "available": true,
    "image": "img/158.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Tree Hut",
    "category": "Scrub",
    "name": "Rainbow Sherbet",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/159.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Rich Vanilla Mystère",
    "ml": 236,
    "available": true,
    "image": "img/57.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Rich Vanilla Mystère",
    "ml": 250,
    "available": true,
    "image": "img/76.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Rosé Silk",
    "ml": 236,
    "available": true,
    "image": "img/89.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Rosé Silk",
    "ml": 250,
    "available": true,
    "image": "img/69.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Smart Care",
    "category": "Hand Sanitizer",
    "name": "Rosewater",
    "ml": 40,
    "available": true,
    "image": "img/160.webp",
    "originalCategory": "Hand Sanitizer"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Ruby Plum Nights",
    "ml": 236,
    "available": true,
    "image": "img/84.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Ruby Plum Nights",
    "ml": 250,
    "available": true,
    "image": "img/80.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Snowy Peach Berry",
    "ml": 29,
    "available": true,
    "image": "img/161.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "PINK",
    "category": "Sets",
    "name": "Sparkle & Scent — 4 Piece Set",
    "ml": 300,
    "available": true,
    "image": "img/162.webp",
    "originalCategory": "Body Mist"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Strawberry Dream",
    "ml": 473,
    "available": true,
    "image": "img/39.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Strawberry Flirt",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/220.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Strawberry Flirt",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/239.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Strawberry Pound Cake",
    "ml": 75,
    "available": true,
    "image": "img/132.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Strawberry Pound Cake",
    "ml": 29,
    "available": true,
    "image": "img/163.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Strawberry Pound Cake",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/221.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Strawberry Pound Cake",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/240.webp"
  },
  {
    "brand": "Smart Care",
    "category": "Sets",
    "name": "Strawberry Sanitizer & Lip Gloss Set",
    "ml": 40,
    "presentation": "40 mL + 6 mL",
    "available": true,
    "image": "img/164.webp",
    "originalCategory": "Hand Sanitizer"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Strawberry Snowflakes",
    "ml": 29,
    "available": true,
    "image": "img/165.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Dove",
    "category": "Scrub",
    "name": "Sugar Cookie",
    "ml": null,
    "available": true,
    "image": "img/93.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Dove",
    "category": "Scrub",
    "name": "Sugar Cookie Sprinkle",
    "ml": null,
    "presentation": "425 g",
    "available": true,
    "image": "img/94.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Sundrenched Blooms with Beach Lily",
    "ml": 250,
    "available": true,
    "image": "img/166.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Daise",
    "category": "Mist",
    "name": "Sunny — Vanilla & Coconut",
    "ml": 100,
    "available": true,
    "image": "img/167.webp",
    "originalCategory": "Fragrance Body Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Sunshine & Lemons",
    "ml": 29,
    "available": true,
    "image": "img/168.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Sweetest Song",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/222.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Sweetest Song",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/241.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Tangerine Twirl",
    "ml": 14,
    "available": true,
    "image": "img/102.webp",
    "originalCategory": "Anti-Bacterial Hand Spray"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Tangerine Twirl",
    "ml": 236,
    "available": true,
    "image": "img/103.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Mist",
    "name": "Tangerine Twirl",
    "ml": 236,
    "available": true,
    "image": "img/40.webp",
    "originalCategory": "Perfume Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Tease",
    "ml": 100,
    "available": true,
    "image": "img/104.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Tease",
    "ml": 250,
    "available": true,
    "image": "img/41.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Tease Crème Cloud",
    "ml": 250,
    "available": true,
    "image": "img/42.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Perfume",
    "name": "Tease Strawberry Bisou",
    "ml": 100,
    "available": true,
    "image": "img/105.webp",
    "originalCategory": "Eau de Parfum"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Tease Strawberry Bisou",
    "ml": 250,
    "available": true,
    "image": "img/43.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Touch of Gold",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/223.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Touch of Gold",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/242.webp"
  },
  {
    "brand": "Tree Hut",
    "category": "Scrub",
    "name": "Tropical Mango",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/169.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "PINK",
    "category": "Mist",
    "name": "Vanilla & Dreamy",
    "ml": 75,
    "available": true,
    "image": "img/170.webp",
    "originalCategory": "Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Body Wash",
    "name": "Vanilla Bean Macadamia",
    "ml": 296,
    "available": true,
    "image": "img/45.webp",
    "originalCategory": "Cream Body Wash"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Vanilla Bean Macadamia",
    "ml": 236,
    "available": true,
    "image": "img/44.webp",
    "originalCategory": "Hair & Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Vanilla Bean Macadamia",
    "ml": 296,
    "available": true,
    "image": "img/46.webp",
    "originalCategory": "Hydrating Body Lotion"
  },
  {
    "brand": "EOS",
    "category": "Lotion",
    "name": "Vanilla Cashmere",
    "ml": 473,
    "available": true,
    "image": "img/47.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Vaseline",
    "category": "Lotion",
    "name": "Vanilla Comfort",
    "ml": 60,
    "available": true,
    "image": "img/171.webp",
    "originalCategory": "Lotion"
  },
  {
    "brand": "Veet",
    "category": "Cream",
    "name": "Veet HRC",
    "ml": 400,
    "available": true,
    "image": "img/48.webp",
    "originalCategory": "Hair Remover Cream"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Velvet Berry Crème",
    "ml": 250,
    "available": true,
    "image": "img/172.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Velvet Petal",
    "ml": 236,
    "available": true,
    "image": "img/49.webp",
    "originalCategory": "Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Velvet Petal",
    "ml": 250,
    "available": true,
    "image": "img/50.webp",
    "originalCategory": "Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "Velvet Petals Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/96.webp",
    "originalCategory": "Shimmer Fragrance Lotion"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "Velvet Petals Bubbly",
    "ml": 250,
    "available": true,
    "image": "img/63.webp",
    "originalCategory": "Shimmer Fragrance Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Sets",
    "name": "Velvet Petals Mini Duo",
    "ml": "2 × 75",
    "available": true,
    "image": "img/61.webp",
    "originalCategory": "Gift Set"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Fine Mist",
    "name": "Very Sexy",
    "ml": 250,
    "available": true,
    "image": "img/51.webp",
    "originalCategory": "Fine Fragance Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Very Violet",
    "ml": 236,
    "available": true,
    "originalCategory": "Fine Fragrance Mist",
    "image": "img/225.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Cream",
    "name": "Very Violet",
    "ml": null,
    "available": true,
    "originalCategory": "Body Cream",
    "presentation": "226 g",
    "image": "img/244.webp"
  },
  {
    "brand": "USHAS",
    "category": "Makeup",
    "name": "Volume & Longlasting Mascara",
    "ml": null,
    "available": true,
    "image": "img/173.webp",
    "originalCategory": "Mascara"
  },
  {
    "brand": "PINK",
    "category": "Mist",
    "name": "Warm & Cozy",
    "ml": 75,
    "available": true,
    "image": "img/174.webp",
    "originalCategory": "Body Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Lotion",
    "name": "Warm Vanilla Sugar",
    "ml": 236,
    "available": true,
    "image": "img/134.webp",
    "originalCategory": "Body Lotion"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Fine Mist",
    "name": "Warm Vanilla Sugar",
    "ml": 75,
    "available": true,
    "image": "img/133.webp",
    "originalCategory": "Travel Size Fine Fragrance Mist"
  },
  {
    "brand": "Tree Hut",
    "category": "Scrub",
    "name": "Watermelon",
    "ml": null,
    "presentation": "510 g",
    "available": true,
    "image": "img/175.webp",
    "originalCategory": "Body Scrub"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Mist",
    "name": "Watermelon Whirl",
    "ml": 236,
    "available": true,
    "image": "img/52.webp",
    "originalCategory": "Perfume Mist"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Hand Sanitizer",
    "name": "Whipped Honey & Vanilla",
    "ml": 29,
    "available": true,
    "image": "img/176.webp",
    "originalCategory": "Anti-Bacterial Hand Gel"
  },
  {
    "brand": "Sour Lemon",
    "category": "Hand Sanitizer",
    "name": "White Peach & Vanilla Bean",
    "ml": 80,
    "available": true,
    "image": "img/177.webp",
    "originalCategory": "Hand Sanitizer Duo"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Body Wash",
    "name": "White Peach Mango",
    "ml": 296,
    "available": true,
    "image": "img/55.webp",
    "originalCategory": "Cream Body Wash"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Mist",
    "name": "White Peach Mango",
    "ml": 236,
    "available": true,
    "image": "img/53.webp",
    "originalCategory": "Hair & Body Mist"
  },
  {
    "brand": "Victoria's Secret",
    "category": "Lotion",
    "name": "White Peach Mango",
    "ml": 296,
    "available": true,
    "image": "img/54.webp",
    "originalCategory": "Hydrating Body Lotion"
  }
];
