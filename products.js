const PRODUCTS = [
  {
    "brand": "Bath & Body Works",
    "category": "Body Wash",
    "name": "A Thousand Wishes",
    "ml": 295,
    "available": true,
    "image": "img/106.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Cream",
    "name": "A Thousand Wishes",
    "ml": null,
    "available": true,
    "image": "img/114.webp",
    "presentation": "70 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "A Thousand Wishes",
    "ml": 75,
    "available": true,
    "image": "img/115.webp"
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
    "brand": "Victoria's Secret",
    "category": "Fragrance Lotion",
    "name": "Amber Romance",
    "ml": 236,
    "available": true,
    "image": "img/04.webp"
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
    "category": "Shimmer Fragrance Mist",
    "name": "Apple Aphrodisiac",
    "ml": 250,
    "available": true,
    "image": "img/73.webp"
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
    "category": "Hair & Body Mist",
    "name": "Apple Golden Amber",
    "ml": 236,
    "available": true,
    "image": "img/05.webp"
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
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "At the Beach",
    "ml": 75,
    "available": true,
    "image": "img/116.webp"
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
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "Blue Jasmine Water Lily",
    "ml": 296,
    "available": true,
    "image": "img/14.webp"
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
    "category": "Eau de Parfum",
    "name": "Bombshell",
    "ml": 100,
    "available": true,
    "image": "img/97.webp"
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
    "category": "Fine Fragance Mist",
    "name": "Bombshell Desire",
    "ml": 250,
    "available": true,
    "image": "img/16.webp"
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
    "name": "Bombshell Intense",
    "ml": 250,
    "available": true,
    "image": "img/17.webp"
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
    "name": "Bombshell Passion",
    "ml": 250,
    "available": true,
    "image": "img/18.webp"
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
    "category": "Travel Size Body Cream",
    "name": "Champagne Apple & Honey",
    "ml": null,
    "available": true,
    "image": "img/117.webp",
    "presentation": "70 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Champagne Apple & Honey",
    "ml": 75,
    "available": true,
    "image": "img/118.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Cream",
    "name": "Champagne Toast",
    "ml": null,
    "available": true,
    "image": "img/107.webp",
    "presentation": "226 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Cream",
    "name": "Champagne Toast",
    "ml": null,
    "available": true,
    "image": "img/119.webp",
    "presentation": "70 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Lotion",
    "name": "Champagne Toast",
    "ml": 88,
    "available": true,
    "image": "img/121.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Wash",
    "name": "Champagne Toast",
    "ml": 88,
    "available": true,
    "image": "img/122.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Champagne Toast",
    "ml": 75,
    "available": true,
    "image": "img/120.webp"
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
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Cherry Crush",
    "ml": 236,
    "available": true,
    "image": "img/20.webp"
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
    "brand": "Victoria's Secret",
    "category": "Hydrating Body Lotion",
    "name": "Coconut Milk Rose",
    "ml": 296,
    "available": true,
    "image": "img/23.webp"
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
    "category": "Travel Size Body Cream",
    "name": "Gingham Blue",
    "ml": null,
    "available": true,
    "image": "img/123.webp",
    "presentation": "70 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Gingham Blue",
    "ml": 75,
    "available": true,
    "image": "img/124.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Cream",
    "name": "Gingham Gorgeous",
    "ml": null,
    "available": true,
    "image": "img/108.webp",
    "presentation": "226 g"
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
    "category": "Travel Size Fine Fragrance Mist",
    "name": "In the Stars",
    "ml": 75,
    "available": true,
    "image": "img/125.webp"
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
    "category": "Body Cream",
    "name": "Into the Night",
    "ml": null,
    "available": true,
    "image": "img/109.webp",
    "presentation": "226 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Lotion",
    "name": "Into the Night",
    "ml": 88,
    "available": true,
    "image": "img/127.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Into the Night",
    "ml": 75,
    "available": true,
    "image": "img/126.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Body Lotion",
    "name": "Japanese Cherry Blossom",
    "ml": 236,
    "available": true,
    "image": "img/110.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Lotion",
    "name": "Japanese Cherry Blossom",
    "ml": 88,
    "available": true,
    "image": "img/129.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Japanese Cherry Blossom",
    "ml": 75,
    "available": true,
    "image": "img/128.webp"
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
    "brand": "Victoria's Secret",
    "category": "Eau de Parfum",
    "name": "Love",
    "ml": 100,
    "available": true,
    "image": "img/101.webp"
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
    "name": "Midnight Bloom",
    "ml": 250,
    "available": true,
    "image": "img/32.webp"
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
    "category": "Body Cream",
    "name": "Ocean",
    "ml": null,
    "available": true,
    "image": "img/111.webp",
    "presentation": "226 g"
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
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Pink Champagne",
    "ml": 473,
    "available": true,
    "image": "img/35.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Body Cream",
    "name": "Platinum",
    "ml": null,
    "available": true,
    "image": "img/130.webp",
    "presentation": "70 g"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Platinum",
    "ml": 75,
    "available": true,
    "image": "img/131.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "PocketBac Holder",
    "name": "PocketBac Holder - Colores surtidos",
    "ml": null,
    "available": true,
    "image": "img/113.webp",
    "presentation": "1 Unidad"
  },
  {
    "brand": "Bath & Body Works",
    "category": "PocketBac Holder",
    "name": "PocketBac Holder Pink Bow",
    "ml": null,
    "available": true,
    "image": "img/112.webp",
    "presentation": "1 Unidad"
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
    "name": "Pure Seduction",
    "ml": 250,
    "available": true,
    "image": "img/37.webp"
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
    "brand": "EOS",
    "category": "Body Lotion",
    "name": "Strawberry Dream",
    "ml": 473,
    "available": true,
    "image": "img/39.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Strawberry Pound Cake",
    "ml": 75,
    "available": true,
    "image": "img/132.webp"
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
    "brand": "Bath & Body Works",
    "category": "Perfume Mist",
    "name": "Tangerine Twirl",
    "ml": 236,
    "available": true,
    "image": "img/40.webp"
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
    "name": "Tease",
    "ml": 250,
    "available": true,
    "image": "img/41.webp"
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
    "category": "Eau de Parfum",
    "name": "Tease Strawberry Bisou",
    "ml": 100,
    "available": true,
    "image": "img/105.webp"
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
    "category": "Cream Body Wash",
    "name": "Vanilla Bean Macadamia",
    "ml": 296,
    "available": true,
    "image": "img/45.webp"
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
    "brand": "Veet",
    "category": "Hair Remover Cream",
    "name": "Veet HRC",
    "ml": 400,
    "available": true,
    "image": "img/48.webp"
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
    "category": "Shimmer Fragrance Lotion",
    "name": "Velvet Petals Bubbly",
    "ml": 236,
    "available": true,
    "image": "img/96.webp"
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
    "brand": "Bath & Body Works",
    "category": "Body Lotion",
    "name": "Warm Vanilla Sugar",
    "ml": 236,
    "available": true,
    "image": "img/134.webp"
  },
  {
    "brand": "Bath & Body Works",
    "category": "Travel Size Fine Fragrance Mist",
    "name": "Warm Vanilla Sugar",
    "ml": 75,
    "available": true,
    "image": "img/133.webp"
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
    "brand": "Victoria's Secret",
    "category": "Cream Body Wash",
    "name": "White Peach Mango",
    "ml": 296,
    "available": true,
    "image": "img/55.webp"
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
  }
];
