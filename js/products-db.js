/* ============================================================
   KHUSHI MEHNDI STUDIO — Products & Category Database Engine
   Manages Main Categories, Subcategories, Variations,
   Individual Prices, Stock, Cart Items & Orders.
   ============================================================ */

(function () {
  'use strict';

  // -- Database Version / Key ---------------------------------
  const DB_STORAGE_KEY = 'mehndi_catalog_v17';
  const ORDERS_STORAGE_KEY = 'mehndi_orders_v3';

  // -- Main Categories Definition --------------------------
  const DEFAULT_CATEGORIES = [
    {
      id: 'mehndi-powder',
      name: 'Mehndi Powder',
      icon: '✨',
      description: 'Triple-sifted 100% natural organic henna powder for rich mahogany color.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Filter / Grade',
      sizeLabel: 'Weight',
      image: 'images/mehndi powder.jpeg',
      images: ['images/mehndi powder.jpeg']
    },
    {
      id: 'mehndi-oil',
      name: 'Mehndi Oil',
      icon: '🫙',
      description: 'Pure essential darkening oils formulated for intense dye release and longevity.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Oil Type',
      sizeLabel: 'Volume',
      image: 'images/special bridal oil.jpeg',
      images: ['images/special bridal oil.jpeg', 'images/Red oil.jpeg']
    },
    {
      id: 'after-care-product',
      name: 'After Care Product',
      icon: '🌸',
      description: 'Herbal balms and botanical oils that seal in color and nourish the skin.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Product Type',
      sizeLabel: 'Pack Size',
      image: 'images/after care balm.jpeg',
      images: ['images/after care balm.jpeg', 'images/after care oil.jpeg']
    },
    {
      id: 'mehndi-cone',
      name: 'Mehndi Cone',
      icon: '🌀',
      description: 'Freshly mixed organic henna cones crafted for smooth flow and fine lines.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Pack Type',
      sizeLabel: 'Quantity',
      image: 'images/mehndi cone.jpeg',
      images: ['images/mehndi cone.jpeg']
    },
    {
      id: 'pre-rolled-cone',
      name: 'Pre-Rolled Cone',
      icon: '📐',
      description: 'Empty hand-rolled cellophane cones ready for mess-free paste filling.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Cone Style',
      sizeLabel: 'Pack Count',
      image: 'images/silver pre rolled cone.jpeg',
      images: ['images/silver pre rolled cone.jpeg', 'images/printed pre rolled cone.jpeg']
    },
    {
      id: 'mehndi-kit',
      name: 'Mehndi Kit',
      icon: '🎁',
      description: 'Curated kits for bridal artists, classes, practice, and beginners.',
      hasSubcategory: true,
      hasSize: false,
      subcategoryLabel: 'Kit Type',
      sizeLabel: 'Edition',
      image: 'images/professional mehndi kit.jpeg',
      images: ['images/professional mehndi kit.jpeg', 'images/basic kit.jpeg', 'images/Trail kit.jpeg']
    },
    {
      id: 'mehndi-cushion',
      name: 'Mehndi Cushion',
      icon: '🛏️',
      description: 'Ergonomic plush velvet hand rest cushions for steady bridal sessions.',
      hasSubcategory: false,
      hasSize: true,
      subcategoryLabel: 'Cushion Type',
      sizeLabel: 'Set Count',
      image: 'images/mehndi cushion 1pcs.jpeg',
      images: ['images/mehndi cushion 1pcs.jpeg', 'images/mehndi cushion combo.jpeg']
    },
    {
      id: 'mehndi-practice-paper',
      name: 'Mehndi Practice Paper',
      icon: '📝',
      description: 'A4 reusable and template practice sheets for hands, legs, and fingers.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Template Type',
      sizeLabel: 'Pack Count',
      image: 'images/2 hand paper(A4 size)10pcs.jpeg',
      images: ['images/2 hand paper(A4 size)10pcs.jpeg', 'images/1 hand paper(A4 size)10pcs.jpeg']
    },
    {
      id: 'cone-rolling-pin',
      name: 'Cone Rolling Pin',
      icon: '📌',
      description: 'Precision stainless steel pins (0.38mm, 0.32mm, 0.25mm) for tip rolling.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Pin Gauge',
      sizeLabel: 'Pack Count',
      image: 'images/cone rolling pin(0.32,0.38,025).jpeg',
      images: ['images/cone rolling pin(0.32,0.38,025).jpeg']
    },
    {
      id: 'portrait-product',
      name: 'Portrait Product',
      icon: '🎨',
      description: 'Specialized portrait transfers, gels, and papers for photo-realistic mehndi.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Product Type',
      sizeLabel: 'Quantity',
      image: 'images/portrait gel.jpeg',
      images: ['images/portrait kit.jpeg', 'images/portrait gel.jpeg', 'images/portrait paper.jpeg']
    },
    {
      id: 'cellotape-accessories',
      name: 'Cellotape & Accessories',
      icon: '✂️',
      description: 'Essential tools including tape machines, spatulas, scales, cups, and piping bags.',
      hasSubcategory: true,
      hasSize: true,
      subcategoryLabel: 'Accessory Type',
      sizeLabel: 'Size / Variant',
      image: 'images/small cellotape bundle.jpeg',
      images: ['images/small cellotape bundle.jpeg', 'images/Big cellotape bundle.jpeg', 'images/spatula(big_small).jpeg']
    },
    {
      id: 'sheet',
      name: 'Sheet',
      icon: '📄',
      description: 'Cellophane, printed, and silver sheets for cone rolling and practice.',
      hasSubcategory: true,
      hasSize: false,
      subcategoryLabel: 'Sheet Finish',
      sizeLabel: 'Variant',
      image: 'images/silver sheet.jpeg',
      images: ['images/silver sheet.jpeg']
    }
  ];

  // -- All Variations & Products Catalog (12 Categories, 104 Products) ------
  const DEFAULT_VARIATIONS = [
    {
      sku: "powder-5f-1kg",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "5 filters",
      variation: "1 kg",
      name: "Mehndi Powder (5 filters) 1 kg",
      price: 450,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Triple-sifted 100% natural organic henna powder (5 filters, 1 kg) for smooth paste and rich color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-5f-500gm",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "5 filters",
      variation: "500 gm",
      name: "Mehndi Powder (5 filters) 500 gm",
      price: 250,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Triple-sifted 100% natural organic henna powder (5 filters, 500 gm) for smooth paste and rich color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-5f-200gm",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "5 filters",
      variation: "200 gm",
      name: "Mehndi Powder (5 filters) 200 gm",
      price: 180,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Triple-sifted 100% natural organic henna powder (5 filters, 200 gm) for smooth paste and rich color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-bridal-1kg",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "Bridal Special",
      variation: "1 kg",
      name: "Mehndi Powder (Bridal Special) 1 kg",
      price: 490,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bridal Special",
      stock: "out-of-stock",
      stockCount: 0,
      description: "Bridal Special organic henna powder (1 kg) crafted for deep mahogany wedding stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-bridal-500gm",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "Bridal Special",
      variation: "500 gm",
      name: "Mehndi Powder (Bridal Special) 500 gm",
      price: 270,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bridal Special",
      stock: "out-of-stock",
      stockCount: 0,
      description: "Bridal Special organic henna powder (500 gm) crafted for deep mahogany wedding stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-bridal-200gm",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "Bridal Special",
      variation: "200 gm",
      name: "Mehndi Powder (Bridal Special) 200 gm",
      price: 190,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bridal Special",
      stock: "out-of-stock",
      stockCount: 0,
      description: "Bridal Special organic henna powder (200 gm) crafted for deep mahogany wedding stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-5f-5kg",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "5 filters",
      variation: "5 kg",
      name: "Mehndi Powder (5 filters) 5 kg",
      price: 2199,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk studio pack of organic henna powder (5 filters, 5 kg) for professional artists.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "powder-bridal-5kg",
      categoryId: "mehndi-powder",
      categoryName: "Mehndi Powder",
      subCategory: "Bridal Special",
      variation: "5 kg",
      name: "Mehndi Powder (Bridal Special) 5 kg",
      price: 2399,
      original: null,
      img: "images/mehndi powder.jpeg",
      imgs: ["images/mehndi powder.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "out-of-stock",
      stockCount: 0,
      description: "Bulk studio pack of Bridal Special organic henna powder (5 kg) for bridal artists.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-bridal-1l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Special Bridal Oil",
      variation: "1 liter",
      name: "Special Bridal Oil 1 liter",
      price: 1500,
      original: null,
      img: "images/special bridal oil.jpeg",
      imgs: ["images/special bridal oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bridal Special",
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Special Bridal essential darkening oil (1 liter) for intense dye release and rich stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-bridal-200ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Special Bridal Oil",
      variation: "200 ml",
      name: "Special Bridal Oil 200 ml",
      price: 300,
      original: null,
      img: "images/special bridal oil.jpeg",
      imgs: ["images/special bridal oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Special Bridal essential darkening oil (200 ml) for intense dye release and rich stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-bridal-100ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Special Bridal Oil",
      variation: "100 ml",
      name: "Special Bridal Oil 100 ml",
      price: 170,
      original: null,
      img: "images/special bridal oil.jpeg",
      imgs: ["images/special bridal oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Special Bridal essential darkening oil (100 ml) for intense dye release and rich stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-red-1l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Red Oil",
      variation: "1 liter",
      name: "Red Oil 1 liter",
      price: 1400,
      original: null,
      img: "images/Red oil.jpeg",
      imgs: ["images/Red oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Red essential darkening mehndi oil (1 liter) for vibrant deep red henna stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-red-200ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Red Oil",
      variation: "200 ml",
      name: "Red Oil 200 ml",
      price: 280,
      original: null,
      img: "images/Red oil.jpeg",
      imgs: ["images/Red oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Red essential darkening mehndi oil (200 ml) for vibrant deep red henna stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-red-100ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Red Oil",
      variation: "100 ml",
      name: "Red Oil 100 ml",
      price: 160,
      original: null,
      img: "images/Red oil.jpeg",
      imgs: ["images/Red oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pure Red essential darkening mehndi oil (100 ml) for vibrant deep red henna stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-mix-1l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Mix Oil",
      variation: "1 liter",
      name: "Mix Oil 1 liter",
      price: 1300,
      original: null,
      img: "images/mix oil.jpeg",
      imgs: ["images/mix oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Balanced Mix essential mehndi oil blend (1 liter) for smooth mixing and deep stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-mix-200ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Mix Oil",
      variation: "200 ml",
      name: "Mix Oil 200 ml",
      price: 260,
      original: null,
      img: "images/mix oil.jpeg",
      imgs: ["images/mix oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Balanced Mix essential mehndi oil blend (200 ml) for smooth mixing and deep stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-mix-100ml",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Mix Oil",
      variation: "100 ml",
      name: "Mix Oil 100 ml",
      price: 150,
      original: null,
      img: "images/mix oil.jpeg",
      imgs: ["images/mix oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Balanced Mix essential mehndi oil blend (100 ml) for smooth mixing and deep stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-bridal-5l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Special Bridal Oil",
      variation: "5 liters",
      name: "Special Bridal Oil 5 liters",
      price: 7000,
      original: null,
      img: "images/special bridal oil.jpeg",
      imgs: ["images/special bridal oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Wholesale studio pack of Special Bridal essential darkening oil (5 liters).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-red-5l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Red Oil",
      variation: "5 liters",
      name: "Red Oil 5 liters",
      price: 6500,
      original: null,
      img: "images/Red oil.jpeg",
      imgs: ["images/Red oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Wholesale studio pack of Red essential mehndi oil (5 liters).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "oil-mix-5l",
      categoryId: "mehndi-oil",
      categoryName: "Mehndi Oil",
      subCategory: "Mix Oil",
      variation: "5 liters",
      name: "Mix Oil 5 liters",
      price: 6000,
      original: null,
      img: "images/mix oil.jpeg",
      imgs: ["images/mix oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Wholesale studio pack of Mix essential mehndi oil blend (5 liters).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-oil-1",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Oil",
      variation: "1 Pcs",
      name: "After Care Oil 1 Pcs",
      price: 40,
      original: null,
      img: "images/after care oil.jpeg",
      imgs: ["images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Botanical after care oil (1 Pcs) to lock in moisture and deepen your mehndi stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-balm-1",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Balm",
      variation: "1 Pcs",
      name: "After Care Balm 1 Pcs",
      price: 55,
      original: null,
      img: "images/after care balm.jpeg",
      imgs: ["images/after care balm.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Herbal after care balm (1 Pcs) that seals in color and protects henna from water.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-balm-3",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Balm",
      variation: "Combo 3 Pcs",
      name: "After Care Balm Combo 3 Pcs",
      price: 160,
      original: null,
      img: "images/after care balm.jpeg",
      imgs: ["images/after care balm.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Combo",
      stock: "in-stock",
      stockCount: 100,
      description: "Combo pack of 3 herbal after care balms for long-lasting dark henna stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-oil-3",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Oil",
      variation: "Combo 3 Pcs",
      name: "After Care Oil Combo 3 Pcs",
      price: 120,
      original: null,
      img: "images/after care oil.jpeg",
      imgs: ["images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Combo",
      stock: "in-stock",
      stockCount: 100,
      description: "Combo pack of 3 botanical after care oils for richer henna stain development.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-balm-oil-combo",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "Balm & Oil Combo",
      variation: "Combo",
      name: "Balm and Oil Combo",
      price: 90,
      original: null,
      img: "images/after care balm & after care oil.jpeg",
      imgs: ["images/after care balm & after care oil.jpeg", "images/after care balm.jpeg", "images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Complete after care duo featuring After Care Balm and After Care Oil.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "ac-balm-10",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Balm",
      variation: "10 Pcs",
      name: "After Care Balm 10 Pcs",
      price: 500,
      original: null,
      img: "images/after care balm.jpeg",
      imgs: ["images/after care balm.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bulk Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk pack of 10 After Care Balms — ₹50 per pcs (₹500 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 50,
      priceDisplay: "₹50 (₹500)",
      priceNote: "₹50 per pcs • ₹500 total for 10 Pcs"
    },
    {
      sku: "ac-oil-10",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Oil",
      variation: "10 Pcs",
      name: "After Care Oil 10 Pcs",
      price: 350,
      original: null,
      img: "images/after care oil.jpeg",
      imgs: ["images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bulk Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk pack of 10 After Care Oils — ₹35 per pcs (₹350 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 35,
      priceDisplay: "₹35 (₹350)",
      priceNote: "₹35 per pcs • ₹350 total for 10 Pcs"
    },
    {
      sku: "ac-balm-25",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Balm",
      variation: "25 Pcs",
      name: "After Care Balm 25 Pcs",
      price: 1125,
      original: null,
      img: "images/after care balm.jpeg",
      imgs: ["images/after care balm.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Wholesale",
      stock: "in-stock",
      stockCount: 100,
      description: "Wholesale pack of 25 After Care Balms — ₹45 per pcs (₹1125 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 45,
      priceDisplay: "₹45 (₹1125)",
      priceNote: "₹45 per pcs • ₹1125 total for 25 Pcs"
    },
    {
      sku: "ac-oil-25",
      categoryId: "after-care-product",
      categoryName: "After Care Product",
      subCategory: "After Care Oil",
      variation: "25 Pcs",
      name: "After Care Oil 25 Pcs",
      price: 750,
      original: null,
      img: "images/after care oil.jpeg",
      imgs: ["images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Wholesale",
      stock: "in-stock",
      stockCount: 100,
      description: "Wholesale pack of 25 After Care Oils — ₹30 per pcs (₹750 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 30,
      priceDisplay: "₹30 (₹750)",
      priceNote: "₹30 per pcs • ₹750 total for 25 Pcs"
    },
    {
      sku: "cone-instant-black-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Instant Mehndi Cone (Black)",
      variation: "15 gm",
      name: "Instant Mehndi Cone 15 gm (Black)",
      price: 20,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Ready-to-use Instant Mehndi Cone 15 gm (Black) for quick dark design application.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-karachi-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Karachi Mehndi Cone",
      variation: "15 gm",
      name: "Karachi Mehndi Cone 15 gm",
      price: 20,
      original: null,
      img: "images/karachi mehndi cone(15cm).jpeg",
      imgs: ["images/karachi mehndi cone(15cm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Smooth-flowing Karachi Mehndi Cone 15 gm for rich bold festive designs.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-instant-nail-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Instant Nail Mehndi Cone",
      variation: "15 gm",
      name: "Instant Nail Mehndi Cone 15 gm",
      price: 20,
      original: null,
      img: "images/instant nail mehndi cone(15gm).jpeg",
      imgs: ["images/instant nail mehndi cone(15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Instant Nail Mehndi Cone 15 gm formulated for deep nail color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-nail-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Nail Mehndi Cone",
      variation: "15 gm",
      name: "Nail Mehndi Cone 15 gm",
      price: 20,
      original: null,
      img: "images/nail mehndi cone(15gm).jpeg",
      imgs: ["images/nail mehndi cone(15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Nail Mehndi Cone 15 gm crafted for rich traditional nail henna stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-organic-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Organic Mehndi Cone",
      variation: "15 gm",
      name: "Organic Mehndi Cone 15 gm",
      price: 15,
      original: null,
      img: "images/organic mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/organic mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Freshly hand-rolled 100% Organic Mehndi Cone 15 gm for fine smooth lines.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-organic-20",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Organic Mehndi Cone",
      variation: "20 gm",
      name: "Organic Mehndi Cone 20 gm",
      price: 20,
      original: null,
      img: "images/organic mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/organic mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Freshly hand-rolled 100% Organic Mehndi Cone 20 gm for bridal and festive art.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-organic-25",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Organic Mehndi Cone",
      variation: "25 gm",
      name: "Organic Mehndi Cone 25 gm",
      price: 25,
      original: null,
      img: "images/organic mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/organic mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Freshly hand-rolled 100% Organic Mehndi Cone 25 gm ideal for full hand designs.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-instant-maroon-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Instant Mehndi Cone (Maroon)",
      variation: "15 gm",
      name: "Instant Mehndi Cone 15 gm (Maroon)",
      price: 20,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Ready-to-use Instant Mehndi Cone 15 gm (Maroon) for quick maroon stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-instant-red-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Instant Mehndi Cone (Red)",
      variation: "15 gm",
      name: "Instant Mehndi Cone 15 gm (Red)",
      price: 20,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Ready-to-use Instant Mehndi Cone 15 gm (Red) for vibrant red designs.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-combo-10pcs-ac",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Cone Combo",
      variation: "10 Pcs + Balm & Oil",
      name: "Cone Combo (10 Pcs Mehndi Cone, After Care Balm & Oil)",
      price: 280,
      original: null,
      img: "images/cone combo(10pcs cone, after care balm & oil).jpeg",
      imgs: ["images/cone combo(10pcs cone, after care balm & oil).jpeg", "images/mehndi cone.jpeg", "images/after care balm.jpeg", "images/after care oil.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Combo",
      stock: "in-stock",
      stockCount: 100,
      description: "Complete combo including 10 Pcs Mehndi Cone with After Care Balm & Oil.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-pack5-20-22",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Cone Packs",
      variation: "Pack of 5 (20-22 gm)",
      name: "Pack of 5 Mehndi Cone (20-22 gm)",
      price: 100,
      original: null,
      img: "images/mehndi cone.jpeg",
      imgs: ["images/mehndi cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 5 fresh Mehndi Cones (20-22 gm each) for smooth application.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-pack7-20-22",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Cone Packs",
      variation: "Pack of 7 (20-22 gm)",
      name: "Pack of 7 Mehndi Cone (20-22 gm)",
      price: 140,
      original: null,
      img: "images/mehndi cone.jpeg",
      imgs: ["images/mehndi cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 7 fresh Mehndi Cones (20-22 gm each) for smooth application.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-pack50-15",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Bulk Pack of 50",
      variation: "15 gm (50 Pcs)",
      name: "Pack of 50 Mehndi Cone 15 gm",
      price: 650,
      original: null,
      img: "images/pack of 50 mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/pack of 50 mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bulk Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk pack of 50 Mehndi Cones (15 gm each) for artists and events.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-pack50-20",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Bulk Pack of 50",
      variation: "20 gm (50 Pcs)",
      name: "Pack of 50 Mehndi Cone 20 gm",
      price: 900,
      original: null,
      img: "images/pack of 50 mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/pack of 50 mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bulk Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk pack of 50 Mehndi Cones (20 gm each) for artists and events.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-pack50-25",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Bulk Pack of 50",
      variation: "25 gm (50 Pcs)",
      name: "Pack of 50 Mehndi Cone 25 gm",
      price: 1199,
      original: null,
      img: "images/pack of 50 mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/pack of 50 mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Bulk Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Bulk pack of 50 Mehndi Cones (25 gm each) for professional bridal work.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-organic",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Organic Mehndi Cone",
      name: "Mehndi Cone Box 12 Pcs (Organic Mehndi Cone)",
      price: 220,
      original: null,
      img: "images/organic mehndi cone(15,20,25gm).jpeg",
      imgs: ["images/organic mehndi cone(15,20,25gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Organic Mehndi Cones for smooth flow and deep natural stain.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-inst-black",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Instant Black 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Instant Mehndi Cone (Black) 15 gm)",
      price: 220,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Instant Mehndi Cones (Black) 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-inst-maroon",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Instant Maroon 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Instant Mehndi Cone (Maroon) 15 gm)",
      price: 220,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Instant Mehndi Cones (Maroon) 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-inst-red",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Instant Red 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Instant Mehndi Cone (Red) 15 gm)",
      price: 220,
      original: null,
      img: "images/instant mehndi cone(black, maroon, red-15gm).jpeg",
      imgs: ["images/instant mehndi cone(black, maroon, red-15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Instant Mehndi Cones (Red) 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-karachi",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Karachi 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Karachi Mehndi Cone 15 gm)",
      price: 220,
      original: null,
      img: "images/karachi mehndi cone(15cm).jpeg",
      imgs: ["images/karachi mehndi cone(15cm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Karachi Mehndi Cones 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-inst-nail",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Instant Nail 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Instant Nail Mehndi Cone 15 gm)",
      price: 220,
      original: null,
      img: "images/instant nail mehndi cone(15gm).jpeg",
      imgs: ["images/instant nail mehndi cone(15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Instant Nail Mehndi Cones 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-box12-nail",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Box of 12 Pcs",
      variation: "Nail 15 gm",
      name: "Mehndi Cone Box 12 Pcs (Nail Mehndi Cone 15 gm)",
      price: 220,
      original: null,
      img: "images/nail mehndi cone(15gm).jpeg",
      imgs: ["images/nail mehndi cone(15gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Box Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Box of 12 Nail Mehndi Cones 15 gm.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-gud-kumkum-5",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Gud kumkum Mehndi Cone",
      variation: "5 Pcs",
      name: "Gud kumkum Mehndi Cone 5 Pcs",
      price: 250,
      original: null,
      img: "images/Gud kumkum mehndi cone(5,10pcs).jpeg",
      imgs: ["images/Gud kumkum mehndi cone(5,10pcs).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 5 Gud kumkum Mehndi Cones for rich traditional festive color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cone-gud-kumkum-10",
      categoryId: "mehndi-cone",
      categoryName: "Mehndi Cone",
      subCategory: "Gud kumkum Mehndi Cone",
      variation: "10 Pcs",
      name: "Gud kumkum Mehndi Cone 10 Pcs",
      price: 480,
      original: null,
      img: "images/Gud kumkum mehndi cone(5,10pcs).jpeg",
      imgs: ["images/Gud kumkum mehndi cone(5,10pcs).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 Gud kumkum Mehndi Cones for rich traditional festive color.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "preroll-silver-50",
      categoryId: "pre-rolled-cone",
      categoryName: "Pre-Rolled Cone",
      subCategory: "Silver Pre Rolled Cone",
      variation: "50 Pcs",
      name: "Silver Pre Rolled Cone 50 Pcs",
      price: 150,
      original: null,
      img: "images/silver pre rolled cone.jpeg",
      imgs: ["images/silver pre rolled cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Empty Silver Pre Rolled Cones (50 Pcs) ready for easy paste filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "preroll-silver-100",
      categoryId: "pre-rolled-cone",
      categoryName: "Pre-Rolled Cone",
      subCategory: "Silver Pre Rolled Cone",
      variation: "100 Pcs",
      name: "Silver Pre Rolled Cone 100 Pcs",
      price: 300,
      original: null,
      img: "images/silver pre rolled cone.jpeg",
      imgs: ["images/silver pre rolled cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Empty Silver Pre Rolled Cones (100 Pcs) ready for easy paste filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "preroll-printed-50",
      categoryId: "pre-rolled-cone",
      categoryName: "Pre-Rolled Cone",
      subCategory: "Printed Pre Rolled Cone",
      variation: "50 Pcs",
      name: "Printed Pre Rolled Cone 50 Pcs",
      price: 100,
      original: null,
      img: "images/printed pre rolled cone(50,100pcs).jpeg",
      imgs: ["images/printed pre rolled cone(50,100pcs).jpeg", "images/printed pre rolled cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Empty Printed Pre Rolled Cones (50 Pcs) ready for easy paste filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "preroll-printed-100",
      categoryId: "pre-rolled-cone",
      categoryName: "Pre-Rolled Cone",
      subCategory: "Printed Pre Rolled Cone",
      variation: "100 Pcs",
      name: "Printed Pre Rolled Cone 100 Pcs",
      price: 200,
      original: null,
      img: "images/printed pre rolled cone(50,100pcs).jpeg",
      imgs: ["images/printed pre rolled cone(50,100pcs).jpeg", "images/printed pre rolled cone.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Empty Printed Pre Rolled Cones (100 Pcs) ready for easy paste filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "kit-class",
      categoryId: "mehndi-kit",
      categoryName: "Mehndi Kit",
      subCategory: "Mehndi Class Kit",
      variation: null,
      name: "Mehndi Class Kit",
      price: 1200,
      original: null,
      img: "images/mehndi class kit.jpeg",
      imgs: ["images/mehndi class kit.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Complete Mehndi Class Kit curated for students and training sessions.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "kit-professional",
      categoryId: "mehndi-kit",
      categoryName: "Mehndi Kit",
      subCategory: "Professional Mehndi Kit",
      variation: null,
      name: "Professional Mehndi Kit",
      price: 750,
      original: null,
      img: "images/professional mehndi kit.jpeg",
      imgs: ["images/professional mehndi kit.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Professional Mehndi Kit tailored for bridal and studio artists.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "kit-basic-beginners",
      categoryId: "mehndi-kit",
      categoryName: "Mehndi Kit",
      subCategory: "Basic Kit (Beginner's Kit)",
      variation: null,
      name: "Basic Kit (Beginner's Kit)",
      price: 450,
      original: null,
      img: "images/basic kit.jpeg",
      imgs: ["images/basic kit.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Beginner-friendly Basic Mehndi Kit with essential tools to start practicing.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "kit-trial",
      categoryId: "mehndi-kit",
      categoryName: "Mehndi Kit",
      subCategory: "Trial Kit",
      variation: null,
      name: "Trial Kit",
      price: 300,
      original: null,
      img: "images/Trail kit.jpeg",
      imgs: ["images/Trail kit.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Compact Trial Kit to experience Khushi Mehndi Studio essentials.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cushion-1pcs",
      categoryId: "mehndi-cushion",
      categoryName: "Mehndi Cushion",
      subCategory: null,
      variation: "1 Pcs",
      name: "Mehndi Cushion 1 Pcs",
      price: 400,
      original: null,
      img: "images/mehndi cushion 1pcs.jpeg",
      imgs: ["images/mehndi cushion 1pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Comfortable hand rest Mehndi Cushion (1 Pcs) for steady bridal sessions.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "cushion-combo-2pcs",
      categoryId: "mehndi-cushion",
      categoryName: "Mehndi Cushion",
      subCategory: null,
      variation: "Combo 2 Pcs",
      name: "Mehndi Cushion Combo 2 Pcs",
      price: 700,
      original: null,
      img: "images/mehndi cushion combo.jpeg",
      imgs: ["images/mehndi cushion combo.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Combo",
      stock: "in-stock",
      stockCount: 100,
      description: "Value combo set of 2 Mehndi Cushions for comfortable dual-hand support.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-reusable-book",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "Reusable Book",
      variation: "1 Book",
      name: "Reusable Practice Book",
      price: 500,
      original: null,
      img: "images/reusable book.jpeg",
      imgs: ["images/reusable book.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Best Seller",
      stock: "in-stock",
      stockCount: 100,
      description: "Wipe-clean Reusable Practice Book for unlimited mehndi design practice.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-2hand-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "2 Hand Paper (A4 size)",
      variation: "10 Pcs",
      name: "2 Hand Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/2 hand paper(A4 size)10pcs.jpeg",
      imgs: ["images/2 hand paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size 2 Hand template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-1hand-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "1 Hand Paper (A4 size)",
      variation: "10 Pcs",
      name: "1 Hand Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/1 hand paper(A4 size)10pcs.jpeg",
      imgs: ["images/1 hand paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size 1 Hand template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-2leg-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "2 Leg's Paper (A4 size)",
      variation: "10 Pcs",
      name: "2 Leg's Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/2 leg's paper(A4 size)10pcs.jpeg",
      imgs: ["images/2 leg's paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size 2 Leg's template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-1leg-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "1 Leg's Paper (A4 size)",
      variation: "10 Pcs",
      name: "1 Leg's Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/1 leg's paper(A4 size)10pcs.jpeg",
      imgs: ["images/1 leg's paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size 1 Leg's template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-finger-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "Finger Paper (A4 size)",
      variation: "10 Pcs",
      name: "Finger Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/finger paper(A4 size)10pcs.jpeg",
      imgs: ["images/finger paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size Finger template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "paper-before-after-a4-10",
      categoryId: "mehndi-practice-paper",
      categoryName: "Mehndi Practice Paper",
      subCategory: "Before & After Paper (A4 size)",
      variation: "10 Pcs",
      name: "Before & After Paper (A4 size) 10 Pcs",
      price: 180,
      original: null,
      img: "images/Before & after paper(A4 size)10pcs.jpeg",
      imgs: ["images/Before & after paper(A4 size)10pcs.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 10 A4 size Before & After template practice sheets.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-038-10",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.38 mm",
      variation: "10 Pcs",
      name: "Cone Rolling Pin (0.38 mm) 10 Pcs",
      price: 80,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Precision stainless steel 0.38 mm cone rolling pins (Pack of 10 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-038-25",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.38 mm",
      variation: "25 Pcs",
      name: "Cone Rolling Pin (0.38 mm) 25 Pcs",
      price: 200,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Precision stainless steel 0.38 mm cone rolling pins (Pack of 25 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-032-10",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.32 mm",
      variation: "10 Pcs",
      name: "Cone Rolling Pin (0.32 mm) 10 Pcs",
      price: 90,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Precision stainless steel 0.32 mm cone rolling pins (Pack of 10 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-032-25",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.32 mm",
      variation: "25 Pcs",
      name: "Cone Rolling Pin (0.32 mm) 25 Pcs",
      price: 225,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Precision stainless steel 0.32 mm cone rolling pins (Pack of 25 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-025-10",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.25 mm",
      variation: "10 Pcs",
      name: "Cone Rolling Pin (0.25 mm) 10 Pcs",
      price: 100,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Ultra-fine stainless steel 0.25 mm cone rolling pins (Pack of 10 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "pin-025-25",
      categoryId: "cone-rolling-pin",
      categoryName: "Cone Rolling Pin",
      subCategory: "0.25 mm",
      variation: "25 Pcs",
      name: "Cone Rolling Pin (0.25 mm) 25 Pcs",
      price: 250,
      original: null,
      img: "images/cone rolling pin(0.32,0.38,025).jpeg",
      imgs: ["images/cone rolling pin(0.32,0.38,025).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Ultra-fine stainless steel 0.25 mm cone rolling pins (Pack of 25 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-gel-3",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Gel",
      variation: "3 Pcs",
      name: "Portrait Gel 3 Pcs",
      price: 170,
      original: null,
      img: "images/portrait gel.jpeg",
      imgs: ["images/portrait gel.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Portrait stencil transfer gel (Pack of 3 Pcs) for crisp photo-realistic mehndi.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-gel-7",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Gel",
      variation: "7 Pcs",
      name: "Portrait Gel 7 Pcs",
      price: 390,
      original: null,
      img: "images/portrait gel.jpeg",
      imgs: ["images/portrait gel.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Portrait stencil transfer gel (Pack of 7 Pcs) for crisp photo-realistic mehndi.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-kit",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Kit",
      variation: "1 Kit",
      name: "Portrait Kit",
      price: 200,
      original: null,
      img: "images/portrait kit.jpeg",
      imgs: ["images/portrait kit.jpeg", "images/portrait gel.jpeg", "images/portrait paper.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Complete Portrait Kit with essentials for portrait bridal mehndi transfers.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-paper-2",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Paper",
      variation: "2 Pcs",
      name: "Portrait Paper 2 Pcs",
      price: 230,
      original: null,
      img: "images/portrait paper.jpeg",
      imgs: ["images/portrait paper.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Specialized Portrait transfer paper (Pack of 2 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-paper-7",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Paper",
      variation: "7 Pcs",
      name: "Portrait Paper 7 Pcs",
      price: 699,
      original: null,
      img: "images/portrait paper.jpeg",
      imgs: ["images/portrait paper.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Value Pack",
      stock: "in-stock",
      stockCount: 100,
      description: "Specialized Portrait transfer paper (Pack of 7 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "portrait-gel-1",
      categoryId: "portrait-product",
      categoryName: "Portrait Product",
      subCategory: "Portrait Gel",
      variation: "1 Pcs",
      name: "Portrait Gel 1 Pcs",
      price: 60,
      original: null,
      img: "images/portrait gel.jpeg",
      imgs: ["images/portrait gel.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Single tube of Portrait stencil transfer gel (1 Pcs).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-cup-medium-50ml",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Measurement Cup",
      variation: "Medium 50 ml",
      name: "Measurement Cup (Medium) 50 ml",
      price: 35,
      original: null,
      img: "images/measurement cup(medium).jpeg",
      imgs: ["images/measurement cup(medium).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Durable 50 ml medium measurement cup for accurate oil and paste ratios.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-cup-big-100ml",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Measurement Cup",
      variation: "Big 100 ml",
      name: "Measurement Cup (Big) 100 ml",
      price: 50,
      original: null,
      img: "images/measurement cup(Big).jpeg",
      imgs: ["images/measurement cup(Big).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Durable 100 ml big measurement cup for batch mehndi paste preparation.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-tape-small-12",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Cellotape Bundle",
      variation: "Small 12 Pcs",
      name: "Small Cellotape Bundle 12 Pcs",
      price: 100,
      original: null,
      img: "images/small cellotape bundle.jpeg",
      imgs: ["images/small cellotape bundle.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Bundle of 12 small cellotape rolls for neat cone sealing.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-tape-big-12",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Cellotape Bundle",
      variation: "Big 12 Pcs",
      name: "Big Cellotape Bundle 12 Pcs",
      price: 170,
      original: null,
      img: "images/Big cellotape bundle.jpeg",
      imgs: ["images/Big cellotape bundle.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Bundle of 12 big cellotape rolls for studio cone rolling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-peeping-bag-s-100",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Piping Bag",
      variation: "S (100 Pcs)",
      name: "Piping Bag (S) 100 Pcs",
      price: 150,
      original: null,
      img: "images/piping bag(big_small).jpeg",
      imgs: ["images/piping bag(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 100 Small piping bags for clean cone filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-peeping-bag-m-100",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Piping Bag",
      variation: "M (100 Pcs)",
      name: "Piping Bag (M) 100 Pcs",
      price: 200,
      original: null,
      img: "images/piping bag(big_small).jpeg",
      imgs: ["images/piping bag(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Pack of 100 Medium piping bags for clean cone filling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-weighing-machine",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Weighting Machine",
      variation: "Standard",
      name: "Weighting Machine",
      price: 290,
      original: null,
      img: "images/weighting machine.jpeg",
      imgs: ["images/weighting machine.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Digital weighting machine for precise henna powder and oil measurements.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-spatula-small",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Spatula",
      variation: "Small",
      name: "Spatula (Small)",
      price: 50,
      original: null,
      img: "images/spatula(big_small).jpeg",
      imgs: ["images/spatula(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Small stainless mixing spatula for smooth henna paste blending.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-spatula-big",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Spatula",
      variation: "Big",
      name: "Spatula (Big)",
      price: 85,
      original: null,
      img: "images/spatula(big_small).jpeg",
      imgs: ["images/spatula(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Big stainless mixing spatula for larger studio batches.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-cellotap-machine-small",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Cellotap Machine",
      variation: "Small",
      name: "Cellotap Machine (Small)",
      price: 65,
      original: null,
      img: "images/cellotape machine(big_small).jpeg",
      imgs: ["images/cellotape machine(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Compact small cellotape dispenser machine for faster cone rolling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-cellotap-machine-big",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Cellotap Machine",
      variation: "Big",
      name: "Cellotap Machine (Big)",
      price: 160,
      original: null,
      img: "images/cellotape machine(big_small).jpeg",
      imgs: ["images/cellotape machine(big_small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Heavy-duty big cellotape dispenser machine for high-volume rolling.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-plastic-pen-100gm",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Plastic Pin",
      variation: "100 gm",
      name: "Plastic Pin 100 gm",
      price: 100,
      original: null,
      img: "images/plastic pin(100gm).jpeg",
      imgs: ["images/plastic pin(100gm).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Plastic cone pin tool (100 gm) for controlled application.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-acrylic-hand",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Acrylic Practice",
      variation: "Acrylic Hand",
      name: "Acrylic Hand",
      price: 110,
      original: null,
      img: "images/acrylic hand.jpeg",
      imgs: ["images/acrylic hand.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Reusable Acrylic Hand board for practicing bridal and intricate designs.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-acrylic-leg",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Acrylic Practice",
      variation: "Acrylic leg",
      name: "Acrylic leg",
      price: 110,
      original: null,
      img: "images/acrylic leg.jpeg",
      imgs: ["images/acrylic leg.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Reusable Acrylic leg board for practicing bridal leg designs.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-acrylic-combo",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Acrylic Practice",
      variation: "Combo (Hand, leg)",
      name: "Practice Acrylic Combo (Hand, leg)",
      price: 200,
      original: null,
      img: "images/pratical acrylic combo(hand, leg).jpeg",
      imgs: ["images/pratical acrylic combo(hand, leg).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Combo",
      stock: "in-stock",
      stockCount: 100,
      description: "Value Practice Acrylic Combo including both Hand and leg boards.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-stockings-pair",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Stockings",
      variation: "Pair",
      name: "Stockings (Pair)",
      price: 40,
      original: null,
      img: "images/stocking.jpeg",
      imgs: ["images/stocking.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Fine nylon stockings (Pair) for effortless lump-free henna paste straining.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-cup-small-25ml",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Measurement Cup",
      variation: "Small 25 ml",
      name: "Measurement Cup (Small) 25 ml",
      price: 25,
      original: null,
      img: "images/measurement cup(small).jpeg",
      imgs: ["images/measurement cup(small).jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Compact 25 ml small measurement cup for precise essential oil dosing.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "acc-halal-nail-black-6",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Halal Nail Powder",
      variation: "Black 6 Pcs",
      name: "Halal Nail Powder (Black) 6 Pcs",
      price: 300,
      original: null,
      img: "images/halal nail powder black.jpeg",
      imgs: ["images/halal nail powder black.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Halal Nail Powder (Black) 6 Pcs — ₹50 per pcs (₹300 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 50,
      priceDisplay: "₹50 (₹300)",
      priceNote: "₹50 per pcs • ₹300 total for 6 Pcs"
    },
    {
      sku: "acc-halal-nail-brown-6",
      categoryId: "cellotape-accessories",
      categoryName: "Cellotape & Accessories",
      subCategory: "Halal Nail Powder",
      variation: "Brown 6 Pcs",
      name: "Halal Nail Powder (Brown) 6 Pcs",
      price: 300,
      original: null,
      img: "images/halal nail powder brown.jpeg",
      imgs: ["images/halal nail powder brown.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Halal Nail Powder (Brown) 6 Pcs — ₹50 per pcs (₹300 total).",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"],
      unitPrice: 50,
      priceDisplay: "₹50 (₹300)",
      priceNote: "₹50 per pcs • ₹300 total for 6 Pcs"
    },
    {
      sku: "sheet-cellophane",
      categoryId: "sheet",
      categoryName: "Sheet",
      subCategory: "Transparent Sheet",
      variation: null,
      name: "Transparent Sheet",
      price: 180,
      original: null,
      img: "images/Transparent sheet.jpeg",
      imgs: ["images/Transparent sheet.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Clear transparent sheets for hand-rolling smooth professional henna cones.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "sheet-cellophane-printed",
      categoryId: "sheet",
      categoryName: "Sheet",
      subCategory: "Transparent Printed Sheet",
      variation: null,
      name: "Transparent Printed Sheet",
      price: 100,
      original: null,
      img: "images/transparent printed sheet.jpeg",
      imgs: ["images/transparent printed sheet.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: null,
      stock: "in-stock",
      stockCount: 100,
      description: "Decorative printed transparent sheets for attractive hand-rolled cones.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    },
    {
      sku: "sheet-silver",
      categoryId: "sheet",
      categoryName: "Sheet",
      subCategory: "Silver Sheet",
      variation: null,
      name: "Silver Sheet",
      price: 200,
      original: null,
      img: "images/silver sheet.jpeg",
      imgs: ["images/silver sheet.jpeg"],
      rating: 4.9,
      reviews: 95,
      badge: "Popular",
      stock: "in-stock",
      stockCount: 100,
      description: "Premium metallic silver sheets for sleek bridal pre-rolled henna cones.",
      ingredients: ["Authentic Khushi Mehndi Studio Quality"],
      usage: ["Use as directed for best results", "Store in a cool, dry place"],
      benefits: ["Trusted by professional mehndi artists", "Quality checked before dispatch"]
    }
  ];

  // -- Soap Products Definition (22 Natural Handmade Soaps) ------
  const SOAPS_STORAGE_KEY = 'mehndi_soaps_v5';
  const DEFAULT_SOAPS = [
    {
      sku: 'soap-1',
      id: 'soap-1',
      name: 'Saffron Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 100,
      original: 130,
      img: 'images/saffron soap.png',
      imgs: ['images/saffron soap.png'],
      badge: '⭐ Best Seller',
      naturalBadge: '🌿 100% Organic',
      stock: 'in-stock',
      stockCount: 65,
      rating: 4.9,
      reviews: 184,
      unit: 'bar',
      description: 'Handcrafted saffron soap enriched with pure Kashmiri saffron strands, almond oil, and goat milk for deep radiance and luminous skin.',
      variants: [
        { name: 'Pack of 1', price: 100, original: 130 },
        { name: 'Pack of 2', price: 190, original: 260 },
        { name: 'Pack of 3', price: 270, original: 390 },
        { name: 'Pack of 5', price: 425, original: 650 }
      ],
      benefits: [
        'Natural Glow — Helps brighten the skin and provide a healthy-looking radiance.',
        'Skin Brightening — Helps reduce the appearance of dark spots and pigmentation.',
        'Deep Cleansing — Removes dirt and impurities while keeping skin soft.',
        'Gentle Care — Made with natural ingredients for gentle daily cleansing.',
        'Anti-Inflammatory — Saffron is traditionally known for soothing properties.',
        'Improved Texture — Regular use helps skin look smoother and more even-toned.'
      ]
    },
    {
      sku: 'soap-2',
      id: 'soap-2',
      name: 'Beetroot Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/beetroot soap.png',
      imgs: ['images/beetroot soap.png'],
      badge: '🌸 Antioxidant',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 50,
      rating: 4.8,
      reviews: 142,
      unit: 'bar',
      description: 'Pure beetroot extract packed with natural antioxidants, vitamin C, and hydrating botanical oils for a youthful rosy complexion.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Natural Glow — Beetroot contains antioxidants that help support healthy-looking skin.',
        'Skin Brightening — Contains vitamin C, which supports skin health.',
        'Moisture Support — Formulated to leave skin feeling soft and moisturized.',
        'Anti-Aging Care — May help reduce the visible signs of skin fatigue.',
        'Gentle Exfoliation — Mild formulation helps remove surface impurities.',
        'Even Skin Tone — Regular use may promote a clearer-looking complexion.'
      ]
    },
    {
      sku: 'soap-3',
      id: 'soap-3',
      name: 'Charcoal Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/charcoal soap.png',
      imgs: ['images/charcoal soap.png'],
      badge: '🖤 Detox',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 75,
      rating: 4.9,
      reviews: 198,
      unit: 'bar',
      description: 'Activated bamboo charcoal draws out deep toxins, excess sebum, and pollution micro-particles without stripping moisture.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Deep Cleansing — Activated charcoal draws out dirt, impurities, and excess oil from pores.',
        'Oil Control — Helps balance sebum production, ideal for oily and combination skin.',
        'Gentle Exfoliation — Lightly buffs away dead skin cells to reveal smoother skin.',
        'Detoxifying Care — Helps clear pollution residue and environmental buildup.',
        'Reduces Blemishes — Supports clearer-looking skin with regular daily use.',
        'Non-Drying Finish — Formulated with nourishing oils to prevent skin tightness.'
      ]
    },
    {
      sku: 'soap-4',
      id: 'soap-4',
      name: 'Aloe Vera Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/Aloe vera soap.png',
      imgs: ['images/Aloe vera soap.png'],
      badge: '🌿 Soothing',
      naturalBadge: '🌿 Organic',
      stock: 'in-stock',
      stockCount: 90,
      rating: 4.8,
      reviews: 165,
      unit: 'bar',
      description: 'Freshly harvested aloe vera gel combined with olive and coconut oils to hydrate, soothe sunburns, and calm irritated skin.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Soothing Relief — Aloe vera helps calm redness, irritation, and sunburned skin.',
        'Intense Hydration — Delivers lightweight moisture that keeps skin supple and soft.',
        'Skin Repair — Contains enzymes that support natural skin barrier healing.',
        'Gentle for Sensitive Skin — Mild and hypoallergenic for daily whole-body use.',
        'Cooling Sensation — Leaves skin feeling refreshed after every wash.',
        'Smooth Finish — Helps soften rough patches on elbows, knees, and hands.'
      ]
    },
    {
      sku: 'soap-5',
      id: 'soap-5',
      name: 'Honey Kesar Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/honey kesar soap.jpeg',
      imgs: ['images/honey kesar soap.jpeg'],
      badge: '🍯 Moisturizing',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 80,
      rating: 4.9,
      reviews: 177,
      unit: 'bar',
      description: 'Golden organic raw forest honey blended with handpicked saffron stigmas for deep cellular hydration and golden radiance.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Deep Moisture Lock — Raw honey is a natural humectant that locks moisture into skin cells.',
        'Golden Complexion — Saffron promotes a natural, luminous bridal glow.',
        'Antibacterial Support — Honey helps keep skin clear of acne-causing bacteria.',
        'Skin Softening — Leaves skin velvet-smooth and delicately scented.',
        'Protective Barrier — Reinforces the skin against dry weather and pollution.',
        'Rich Lather — Produces a luxurious, creamy lather without synthetic foaming agents.'
      ]
    },
    {
      sku: 'soap-6',
      id: 'soap-6',
      name: 'Neem Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/neem soap.png',
      imgs: ['images/neem soap.png'],
      badge: '🍃 Purifying',
      naturalBadge: '🌿 100% Herbal',
      stock: 'in-stock',
      stockCount: 100,
      rating: 4.8,
      reviews: 210,
      unit: 'bar',
      description: 'Traditional Ayurvedic cold-pressed neem leaf extract and neem oil providing potent antibacterial and antifungal protection.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Antibacterial Power — Pure neem fights bacteria that cause body acne, boils, and rashes.',
        'Purifies Pores — Deeply cleanses congested skin without disrupting natural pH balance.',
        'Soothes Itching — Relieves itchy, irritated, or allergy-prone skin.',
        'Natural Deodorant — Helps neutralize body odor caused by sweat and bacteria.',
        'Herbal Healing — Accelerates recovery of minor skin abrasions and blemishes.',
        'Daily Protection — Perfect for family wellness during hot and humid seasons.'
      ]
    },
    {
      sku: 'soap-7',
      id: 'soap-7',
      name: 'Milky Jelly Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 100,
      original: 130,
      img: 'images/milky jelly soap.png',
      imgs: ['images/milky jelly soap.png'],
      badge: '🥛 Nourishing',
      naturalBadge: '🌿 Gentle',
      stock: 'in-stock',
      stockCount: 45,
      rating: 4.9,
      reviews: 130,
      unit: 'bar',
      description: 'Ultra-creamy goat milk protein base with bouncy jelly texture for velvety soft, baby-smooth skin.',
      variants: [
        { name: 'Pack of 1', price: 100, original: 130 },
        { name: 'Pack of 2', price: 190, original: 260 },
        { name: 'Pack of 3', price: 270, original: 390 },
        { name: 'Pack of 5', price: 425, original: 650 }
      ],
      benefits: [
        'Milk Protein Nutrition — Nourishes skin with vitamins A, B, and D for lasting resilience.',
        'Silky Soft Feel — Leaves skin supple with zero post-wash dryness.',
        'Lactic Acid Renewal — Gently dissolves dull surface cells for a refreshed look.',
        'Rich Cream Lather — Generates dense cushion foam for a spa-like shower.',
        'Moisture Barrier Support — Ideal for dry, sensitive, or aging skin types.',
        'Subtle Sweet Scent — Delightful calming milky aroma that lingers gently.'
      ]
    },
    {
      sku: 'soap-8',
      id: 'soap-8',
      name: 'Lavender Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/lavender soap.png',
      imgs: ['images/lavender soap.png'],
      badge: '💜 Relaxing',
      naturalBadge: '🌿 Aromatherapy',
      stock: 'in-stock',
      stockCount: 60,
      rating: 4.9,
      reviews: 156,
      unit: 'bar',
      description: 'Infused with pure French lavender essential oil and crushed lavender buds to de-stress the mind and soothe stressed skin.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Aromatherapy Relaxation — Calming floral aroma relieves tension and prepares body for sleep.',
        'Anti-Inflammatory — Eases skin redness, swelling, and minor irritations.',
        'Gentle Antiseptic — Keeps skin hygienic and protects against microbial growth.',
        'Hydrates Dry Skin — Enriched with shea butter for lasting softness.',
        'Soothing Evening Bath — Perfect for an unwinding nighttime ritual.',
        'Natural Color & Scent — Colored naturally with lavender herbs, no artificial fragrance.'
      ]
    },
    {
      sku: 'soap-9',
      id: 'soap-9',
      name: 'Lemon Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/lemon soap.png',
      imgs: ['images/lemon soap.png'],
      badge: '🍋 Refreshing',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 85,
      rating: 4.8,
      reviews: 140,
      unit: 'bar',
      description: 'Zesty cold-pressed lemon rind oil with natural fruit AHAs to wake up tired skin, eliminate grease, and brighten skin tone.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Energizing Citrus Burst — Uplifts mood and invigorates the senses with pure lemon zest.',
        'Astringent Action — Tightens enlarged pores and removes oily shine.',
        'Skin Clarifying — Lightens blemishes and uneven tanning over regular use.',
        'Natural Deodorizer — Keeps you feeling and smelling fresh all day long.',
        'Antioxidant Vitamin C — Fights free radical damage caused by sun and pollution.',
        'Cleanses Thoroughly — Rinses away cleanly leaving squeaky-clean skin.'
      ]
    },
    {
      sku: 'soap-10',
      id: 'soap-10',
      name: 'Milky Rose Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 100,
      original: 130,
      img: 'images/milky rose soap.png',
      imgs: ['images/milky rose soap.png'],
      badge: '🌹 Hydrating',
      naturalBadge: '🌿 Organic',
      stock: 'in-stock',
      stockCount: 55,
      rating: 4.9,
      reviews: 190,
      unit: 'bar',
      description: 'Luxurious fusion of steam-distilled Kannauj rose water, fresh goat milk, and cold-pressed rosehip seed oil.',
      variants: [
        { name: 'Pack of 1', price: 100, original: 130 },
        { name: 'Pack of 2', price: 190, original: 260 },
        { name: 'Pack of 3', price: 270, original: 390 },
        { name: 'Pack of 5', price: 425, original: 650 }
      ],
      benefits: [
        'Rose Petal Radiance — Imparts a delicate rose-petal glow and softness to the body.',
        'Deep Hydration — Goat milk proteins nourish parched skin cells.',
        'Soothes Inflammation — Rose water balances skin pH and calms heat sensations.',
        'Romantic Floral Fragrance — Authentic rose aroma without synthetic perfumes.',
        'Improves Skin Elasticity — Rosehip antioxidants support firmness and youthful bounce.',
        'Bridal Pampering — Popular choice for pre-wedding bridal skincare routines.'
      ]
    },
    {
      sku: 'soap-11',
      id: 'soap-11',
      name: 'Honey Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/Honey soap.png',
      imgs: ['images/Honey soap.png'],
      badge: '🍯 Antioxidant',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 70,
      rating: 4.8,
      reviews: 148,
      unit: 'bar',
      description: '100% pure raw apiary honey loaded with natural enzymes to gently cleanse, nourish, and preserve vital skin moisture.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Moisture Magnet — Honey draws environmental moisture into the skin for 24h hydration.',
        'Antioxidant Shield — Protects cellular collagen from oxidative environmental damage.',
        'Natural Antimicrobial — Keeps minor breakouts and body acne in check.',
        'Ultra-Gentle Cleanser — Ideal for babies, elderly, and sensitive skin.',
        'Non-Comedogenic — Hydrates thoroughly without clogging facial or body pores.',
        'Warm Amber Aroma — Natural honey scent creates a comforting bath atmosphere.'
      ]
    },
    {
      sku: 'soap-12',
      id: 'soap-12',
      name: 'Herbal Hair Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/herbal hair soap.png',
      imgs: ['images/herbal hair soap.png'],
      badge: '🌿 Hair Care',
      naturalBadge: '🌿 Ayurvedic',
      stock: 'in-stock',
      stockCount: 60,
      rating: 4.8,
      reviews: 135,
      unit: 'bar',
      description: 'Solid herbal shampoo bar crafted with Amla, Reetha, Shikakai, and Bhringraj to strengthen roots and cleanse the scalp naturally.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Zero Sulfates & Silicones — Cleanses hair without toxic chemicals or plastic bottle waste.',
        'Root Strengthening — Bhringraj and Amla nourish hair follicles to reduce fall.',
        'Natural Foam — Reetha and Shikakai create gentle botanical suds that wash clean.',
        'Dandruff Control — Ayurvedic herbs soothe itchy scalp and prevent fungal flakes.',
        'Natural Shine & Volume — Leaves hair bouncy, lightweight, and lustrous.',
        'Travel-Friendly Bar — Leakproof solid bar perfect for travel and daily gym carry.'
      ]
    },
    {
      sku: 'soap-13',
      id: 'soap-13',
      name: 'Ubtan Powder',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 200,
      original: 260,
      img: 'images/ubtan powder.png',
      imgs: ['images/ubtan powder.png'],
      badge: '✨ Traditional',
      naturalBadge: '🌿 100% Ayurvedic',
      stock: 'in-stock',
      stockCount: 85,
      rating: 5.0,
      reviews: 245,
      unit: 'pouch',
      description: 'Royal Ayurvedic bridal ubtan blend of chickpea flour, turmeric, sandalwood, saffron, and almond powder for timeless radiance.',
      variants: [
        { name: 'Pack 1: 100g Pouch', price: 200, original: 260 },
        { name: 'Pack 2: 200g Value Pack', price: 390, original: 490 }
      ],
      benefits: [
        'Pre-Wedding Radiance — The traditional Ayurvedic bridal glow recipe handed down generations.',
        'Deep Exfoliation — Clears dead skin cells, tan lines, and micro-ingrown hairs.',
        'Tan Removal — Reverses stubborn sun tan and restores natural skin tone.',
        'Customizable Paste — Mix with milk for dry skin, rose water for oily skin, or yogurt for glow.',
        'Chemical Free — 100% edible-grade botanical ingredients, completely preservative-free.',
        'Full Body & Face — Safe for whole body polishing, elbows, neck, and face mask.'
      ]
    },
    {
      sku: 'soap-14',
      id: 'soap-14',
      name: "Fuller's Earth Soap",
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: "images/Fuller's earth soap(multani mati).png",
      imgs: ["images/Fuller's earth soap(multani mati).png"],
      badge: '🌿 Cooling',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 65,
      rating: 4.8,
      reviews: 155,
      unit: 'bar',
      description: 'Authentic Multani Mitti (Fuller\'s Earth) bar that absorbs excess oil, shrinks pores, and cools overheated summer skin.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Oil Absorption — Multani Mitti soaks up sebum and controls facial shine all day.',
        'Pore Refining — Helps tighten enlarged pores and prevent blackhead formation.',
        'Cooling Relief — Calms prickly heat, rashes, and sweat irritations in summer.',
        'Natural Clay Detox — Binds to heavy metals and airborne pollutants for a clean wash.',
        'Even Complexion — Clears blemishes, dark spots, and stubborn discoloration.',
        'Earthy Aromatherapy — Natural clay petrichor scent evokes soothing fresh rain.'
      ]
    },
    {
      sku: 'soap-15',
      id: 'soap-15',
      name: 'Turmeric Sandalwood Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/turmeric sandalwood soap.png',
      imgs: ['images/turmeric sandalwood soap.png'],
      badge: '✨ Anti-aging',
      naturalBadge: '🌿 Ayurvedic',
      stock: 'in-stock',
      stockCount: 80,
      rating: 4.9,
      reviews: 215,
      unit: 'bar',
      description: 'Curcumin-rich Kasturi Manjal paired with pure red sandalwood (Chandan) extract to protect, tone, and illuminate.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Curcumin Healing — Turmeric combats bacteria and speeds recovery of blemishes.',
        'Sandalwood Cooling — Chandan pacifies skin heat, reducing sun redness and irritation.',
        'Firming & Toning — Supports youthful elasticity and helps diminish fine lines.',
        'Golden Complexion — Delivers a warm, natural radiance without yellow staining.',
        'Sacred Fragrance — Uplifting divine sandalwood aroma promotes inner calm.',
        'Gentle Daily Ritual — Suitable for morning bath rituals and pre-event skincare.'
      ]
    },
    {
      sku: 'soap-16',
      id: 'soap-16',
      name: 'D-Tan Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/D-tan soap.png',
      imgs: ['images/D-tan soap.png'],
      badge: '☀️ De-Tan',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 95,
      rating: 4.9,
      reviews: 172,
      unit: 'bar',
      description: 'Specially engineered tan-reversing formula with tomato extract, licorice root, and niacinamide to fade sun-darkened patches.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Reverses Sun Tan — Lightens tanned arms, neck, hands, and feet after sun exposure.',
        'Licorice Brightening — Glabridin in licorice inhibits melanin overproduction naturally.',
        'Gentle Micro-Exfoliation — Buffs away dead hyper-pigmented skin layers safely.',
        'Restores Natural Hue — Brings back your natural skin undertone within weeks.',
        'Safe & Bleach-Free — Absolutely zero harsh chemical bleaches, peroxides, or parabens.',
        'Daily Outdoor Defense — Perfect for daily use by commuters, travelers, and athletes.'
      ]
    },
    {
      sku: 'soap-17',
      id: 'soap-17',
      name: 'Camphor Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/camphor soap.png',
      imgs: ['images/camphor soap.png'],
      badge: '❄️ Cooling',
      naturalBadge: '🌿 Pure Herbal',
      stock: 'in-stock',
      stockCount: 50,
      rating: 4.8,
      reviews: 128,
      unit: 'bar',
      description: 'Infused with edible Bhimseni camphor and menthol crystals for an icy tingling freshness that relieves itching and muscle tension.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Instant Ice Sensation — Delivers a refreshing cooling blast that instantly beats summer heat.',
        'Anti-Itch Specialist — Stops persistent fungal itching, hives, and skin irritation.',
        'Muscle Relaxation — Camphor promotes blood flow and relieves sore, fatigued muscles.',
        'Antiseptic Wash — Guards against fungal skin infections and sweat buildup.',
        'Aromatic Clarity — Invigorating herbal vapors clear nasal passage and focus mind.',
        'Long Lasting Freshness — Keeps skin cool and comfortable for hours post-shower.'
      ]
    },
    {
      sku: 'soap-18',
      id: 'soap-18',
      name: 'Casudo Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/casudo soap.png',
      imgs: ['images/casudo soap.png'],
      badge: '🌺 Summer Care',
      naturalBadge: '🌿 Heritage',
      stock: 'in-stock',
      stockCount: 60,
      rating: 4.8,
      reviews: 115,
      unit: 'bar',
      description: 'Traditional Gujarati herbal formulation of Casudo (Palash / Butea monosperma) flowers to heal heat boils and prickly heat.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Heritage Flower Healing — Palash flower extract is celebrated for cooling summer ailments.',
        'Clears Prickly Heat — Resolves heat rashes, red bumps, and summer sweat boils.',
        'Blood Purifier — Traditional herbs purify micro-circulation in outer skin layers.',
        'Gentle On Children — Highly recommended for children and seniors during summer.',
        'Hydrating Cold-Pressed Base — Crafted with coconut and sesame oils for balanced hydration.',
        'Authentic Folk Wisdom — Time-tested home remedy in a convenient handmade bar.'
      ]
    },
    {
      sku: 'soap-19',
      id: 'soap-19',
      name: 'Rose Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/Rose soap.jpeg',
      imgs: ['images/Rose soap.jpeg'],
      badge: '🌹 Floral',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 75,
      rating: 4.8,
      reviews: 160,
      unit: 'bar',
      description: 'Handmade cold-process bar infused with crushed desi gulab (damask rose) petals and virgin olive oil for satin-like smoothness.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Classic Desi Gulab — Captures the pure essence of wild Indian damask roses.',
        'Satin Skin Feel — Olive oil and rose extract leave skin silky soft to touch.',
        'Natural Pore Toner — Helps tighten pores and balances surface oiliness.',
        'Uplifting Aroma — Natural rose fragrance reduces stress and promotes peace.',
        'Free from Artificial Color — Colored naturally by real steeped rose petals.',
        'Universal Everyday Soap — Perfect gentle wash for all family members.'
      ]
    },
    {
      sku: 'soap-20',
      id: 'soap-20',
      name: 'Orange Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/orange soap.png',
      imgs: ['images/orange soap.png'],
      badge: '🍊 Vitamin C',
      naturalBadge: '🌿 Natural',
      stock: 'in-stock',
      stockCount: 85,
      rating: 4.8,
      reviews: 145,
      unit: 'bar',
      description: 'Bursting with Nagpur orange peel oil and dried orange zest for natural citric exfoliation and glowing clarity.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Pure Vitamin C Power — Brightens fatigued, dull skin and fades dark spots.',
        'Micro-Peel Exfoliation — Fine orange peel particles gently buff away dead cells.',
        'Energizing Citrus Aroma — Fresh citrus fragrance sparks energy and positivity.',
        'Balances Sebum — Keeps oily skin clear without stripping vital hydration.',
        'Collagen Support — Citrus antioxidants encourage natural skin elasticity.',
        'Smooth Body Polishing — Great for smoothing rough arms and legs in the morning.'
      ]
    },
    {
      sku: 'soap-21',
      id: 'soap-21',
      name: 'Rice Potato Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 80,
      original: 110,
      img: 'images/rice potato soap.png',
      imgs: ['images/rice potato soap.png'],
      badge: '✨ Brightening',
      naturalBadge: '🌿 Korean Glass Skin',
      stock: 'in-stock',
      stockCount: 70,
      rating: 4.9,
      reviews: 178,
      unit: 'bar',
      description: 'Viral brightening remedy combining fermented rice water and raw potato enzyme (catecholase) to fade dark circles and blemishes.',
      variants: [
        { name: 'Pack of 1', price: 80, original: 110 },
        { name: 'Pack of 2', price: 150, original: 220 },
        { name: 'Pack of 3', price: 215, original: 330 },
        { name: 'Pack of 5', price: 340, original: 550 }
      ],
      benefits: [
        'Potato Catecholase Enzyme — Proven traditional remedy for fading dark spots and pigmentation.',
        'Fermented Rice Water — Promotes glass skin radiance and refines skin texture.',
        'Starch Soothing — Natural starches calm irritation and create a velvet barrier.',
        'Tones Uneven Skin — Balances patchy skin tone on face, neck, and underarms.',
        'Non-Comedogenic — Safe for acne-prone skin that needs blemish reduction.',
        'Gentle Daily Polish — Mild enough for twice-daily facial and whole-body washing.'
      ]
    },
    {
      sku: 'soap-22',
      id: 'soap-22',
      name: 'Pimple Soap',
      categoryId: 'soap',
      categoryName: 'Handmade Soap',
      price: 90,
      original: 120,
      img: 'images/pimple soap.png',
      imgs: ['images/pimple soap.png'],
      badge: '🎯 Acne Care',
      naturalBadge: '🌿 Targeted Care',
      stock: 'in-stock',
      stockCount: 90,
      rating: 4.9,
      reviews: 230,
      unit: 'bar',
      description: 'Potent targeted anti-acne therapy featuring tea tree oil, clove extract, and willow bark salicylic acid to eliminate breakout cycles.',
      variants: [
        { name: 'Pack of 1', price: 90, original: 120 },
        { name: 'Pack of 2', price: 170, original: 240 },
        { name: 'Pack of 3', price: 245, original: 360 },
        { name: 'Pack of 5', price: 385, original: 600 }
      ],
      benefits: [
        'Targeted Blemish Defense — Penetrates deep into pores to dissolve acne-causing plugs.',
        'Tea Tree & Clove Extract — Powerful antibacterial agents neutralize pimple bacteria.',
        'Reduces Inflammation — Calms angry red pimples, cystic spots, and swelling.',
        'Prevents Post-Acne Marks — Gentle botanicals prevent dark marks after breakouts heal.',
        'Controls T-Zone Oil — Keeps forehead, nose, and chin shine-free all day.',
        'Back & Chest Acne — Highly effective for clearing stubborn body breakouts.'
      ]
    }
  ];

  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // -------------------------------------------------------------------------
  // -------------------------------------------------------------------------
  const BLOG_STORAGE_KEY = 'mehndi_blogs_v5';

  const BLOG_CATEGORIES = [
    {
      id: 'bridal-tips',
      name: 'Bridal Tips',
      desc: 'Wedding Henna Prep & Design Guides',
      badge: 'Bridal Guide'
    },
    {
      id: 'product-use',
      name: 'Product Use',
      desc: 'Cones, Powder, Oils & Tools Tutorials',
      badge: 'Product Tutorial'
    },
    {
      id: 'after-care',
      name: 'After Care',
      desc: 'Balms, Oils & Stain Longevity Secrets',
      badge: 'Aftercare Guide'
    }
  ];

  const DEFAULT_BLOGS = [
    // -- BRIDAL TIPS ------------------------------------------
    {
      id: 'bridal-mehndi-tips',
      slug: 'bridal-mehndi-tips',
      title: 'Bridal Mehndi Tips: How to Get Beautiful, Darker & Long-Lasting Mehndi',
      category: 'bridal-tips',
      categoryName: 'Bridal Tips',
      badge: 'Bridal Guide',
      author: 'Khushi Bridal Specialist',
      date: 'March 1, 2025',
      readTime: '8 min read',
      img: 'images/Bridal Mehndi Tips and Inspiration.png',
      imgAlt: 'Beautiful bridal mehndi designs on hands with traditional wedding bangles.',
      featured: true,
      seoTitle: 'Bridal Mehndi Tips for Beautiful & Long-Lasting Stain | Khushi Mehndi Studio',
      metaDesc: 'Discover useful bridal mehndi tips, from choosing natural henna and preparing your hands to proper mehndi aftercare for a beautiful wedding look.',
      tags: ['Bridal Mehndi', 'Natural Henna', 'Mehndi Tips', 'Bridal Preparation', 'Mehndi Aftercare', 'Khushi Mehndi Studio'],
      excerpt: 'Discover essential bridal mehndi tips for a breathtaking, deep mahogany stain on your wedding day. Learn how to choose 100% natural henna, prepare your hands, time your session 48 hours in advance, apply natural sealants, and master aftercare rituals.',
      content: `<p>Every bride dreams of walking down the aisle with hands adorned in rich, deep, dark mahogany mehndi. In Indian wedding traditions, the bridal henna ceremony is not just a beloved ritualâ€”it symbolizes joy, auspicious beginnings, and the depth of love in married life. However, achieving that coveted intense, long-lasting stain requires understanding how pure natural henna interacts with your skin.</p>

<p>At <strong>Khushi Mehndi Studio</strong>, our master bridal artists have decorated thousands of brides across Gujarat and India. In this comprehensive guide, we share our proven professional secretsâ€”from selecting genuine chemical-free henna to optimal pre-wedding prep, application techniques, and grandmother-approved aftercare ritualsâ€”to ensure your bridal mehndi looks breathtaking throughout all your wedding celebrations.</p>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">1. Choose 100% Pure, Organic Henna (Never Chemical "Instant" Cones)</h3>

<p>The foundation of an authentic, deep, safe bridal stain is using pure, certified natural henna powder. Real henna contains <em>Lawsone</em>, a natural dye molecule that slowly binds to keratin proteins in the outer layers of your skin.</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>5-Filter or Bridal Special Mehndi Powder:</strong> Insist on micro-filtered Rajasthani Sojat henna powder. Superfine sifting ensures a silky smooth paste that glides effortlessly through fine-gauge 0.38mm cone tips without clogging.</li>
  <li><strong>Natural Essential Oils:</strong> Authentic henna paste must be mixed with certified eucalyptus (nilgiri), tea tree, or cajeput oil. High levels of natural terpineols in these pure essential oils darken the henna stain safely and naturally.</li>
  <li><strong>Say NO to Black Henna &amp; Instant Cones:</strong> Never use chemical cones that promise a pitch-black stain in 15 minutes. These commercial products frequently contain toxic chemicals like PPD (paraphenylenediamine), kerosene, or synthetic dyes that can trigger severe allergic reactions, chemical burns, and lasting skin damage.</li>
</ul>

<div style="background:var(--cream);border:1.5px solid var(--gold-light);border-radius:var(--radius-md);padding:1.2rem;margin:1.5rem 0;">
  <strong style="color:var(--maroon-dark);display:block;margin-bottom:0.35rem;">ðŸŒ¿ Pro Tip from Khushi Mehndi Studio:</strong>
  Pure natural henna always stains bright pumpkin orange immediately upon crust removal, then oxidizes into deep reddish-brown and rich mahogany over the subsequent 36 to 48 hours. A slow darkening curve is the hallmark of genuine organic henna!
</div>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">2. The Golden 48-Hour Timing Rule</h3>

<p>One of the most critical bridal planning decisions is scheduling your mehndi ceremony at the optimal time. Henna requires <strong>36 to 48 hours to reach peak darkness</strong> as it oxidizes in contact with ambient air and natural body warmth.</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>48 Hours Before the Main Wedding / Pheras:</strong> Schedule your bridal mehndi 2 days in advance. If your wedding reception or pheras are on Saturday evening, have your bridal mehndi applied on Thursday. By Saturday, your stain will have transitioned from orange to dark chocolate-maroon.</li>
  <li><strong>Avoid Last-Minute Application:</strong> Applying mehndi only the night before will result in bright orange hands in all your prime wedding photography.</li>
</ul>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">3. Essential Pre-Mehndi Skin Preparation</h3>

<p>Proper skin preparation ensures the henna paste adheres smoothly and absorbs deeply into the epidermis:</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>Salon Grooming 48 Hours Ahead:</strong> Complete all waxing, shaving, threading, manicures, and pedicures at least 24 to 48 hours before the henna appointment. Freshly waxed skin has open, sensitive pores that can become irritated, while shaving removes the topmost layer of skin which reduces stain longevity.</li>
  <li><strong>Wash Thoroughly with Gentle Soap:</strong> Right before your artist arrives, wash your hands and feet thoroughly with a basic cleanser and warm water. Remove all dirt, dead skin, and surface oils.</li>
  <li><strong>Strictly No Moisturizers or Oils:</strong> Do not apply lotions, body butter, sunscreens, or cuticle oils on the day of your appointment. Any oily film creates a barrier that prevents henna dye molecules from penetrating your skin.</li>
  <li><strong>Exfoliate Gently 2 Days Prior:</strong> Use our gentle Ubtan Powder or a mild body scrub 48 hours before the session to remove dull dead cells, leaving a fresh, receptive canvas.</li>
</ul>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">4. During Application: Comfort &amp; Warmth</h3>

<p>Bridal henna sessions typically take 4 to 7 hours. Maintaining your comfort and body warmth directly impacts the final stain:</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>Wear Comfortable, Button-Down Clothing:</strong> Wear loose, comfortable traditional attire with half sleeves or front buttons so you can change easily without touching wet mehndi.</li>
  <li><strong>Use Ergonomic Mehndi Cushions:</strong> Support your arms and legs on dedicated mehndi cushions to prevent muscle fatigue, trembling, and involuntary twitches that can smudge delicate lines.</li>
  <li><strong>Stay Warm:</strong> Henna thrives in warmth! Avoid sitting under direct cold blasts from air conditioning. Warm body temperature accelerates dye uptake.</li>
  <li><strong>Stay Hydrated &amp; Relaxed:</strong> Drink water through a straw and have someone feed you light snacks. High stress levels constrict blood vessels in your hands, which can cool extremities and reduce stain intensity.</li>
</ul>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">5. Enhancing the Wet Paste: The Lemon-Sugar &amp; Clove Secrets</h3>

<p>Once the artist completes your intricate bridal design, two traditional techniques help lock in the dye:</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>Lemon Juice &amp; Sugar Sealant (Nimbu-Cheeni):</strong> Wait until the paste is completely touch-dry (approx. 30â€“45 minutes). Lightly dab a mixture of equal parts fresh lemon juice and dissolved sugar using a cotton ball. The citric acid gently stimulates dye release, while the sugar creates a sticky protective film that prevents the paste from crumbling off too early. <em>Note:</em> Do not over-saturate, as excess liquid can cause fine lines to bleed.</li>
  <li><strong>Clove Smoke (Laung Bhaap):</strong> Heat 5 to 8 whole cloves (laung) on a dry tawa or pan until aromatic smoke rises. Carefully hold your dried, sealed hands a safe distance above the smoke for a couple of minutes. The natural eugenol vapor and gentle heat significantly deepen the developing stain.</li>
</ul>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">6. The Golden Rule of Removal: Zero Water Contact</h3>

<p>This is where many brides make their biggest mistake: <strong>NEVER wash off your bridal mehndi with water!</strong></p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>Keep Paste on for 8 to 12 Hours:</strong> Keep the dried henna crust intact overnight or for a minimum of 8 to 10 hours. The longer the paste rests on your warm skin, the deeper the dye penetrates.</li>
  <li><strong>Scrape Off Gently:</strong> When removing, use the back of a butter knife, a dry credit card edge, or simply rub your palms together gently. The crust will flake off easily.</li>
  <li><strong>Immediately Apply After Care Balm or Oil:</strong> Massage a generous layer of Khushi Mehndi Studio After Care Balm or After Care Oil into your palms, arms, and feet. Natural waxes, nilgiri oil, and clove extract seal the pores, protect the delicate orange dye, and accelerate the oxidation process.</li>
  <li><strong>Zero Water for First 24 Hours:</strong> Strictly avoid water contact for at least 18 to 24 hours after scraping. Water interrupts the natural oxidation reaction and prevents the stain from reaching its darkest potential.</li>
</ul>

<h3 style="color:var(--maroon-dark);font-family:var(--font-heading);font-size:1.3rem;margin:1.8rem 0 0.8rem;border-left:4px solid var(--gold);padding-left:0.75rem;">7. Preserving Your Bridal Henna Throughout Wedding Festivities</h3>

<p>Your wedding celebrations will involve haldi, sangeet, bathing, and ceremonies. Keep your mehndi radiant and dark for 2 to 3 weeks with these protective habits:</p>

<ul style="padding-left:1.5rem;line-height:1.8;margin-bottom:1.2rem;color:var(--text-dark);">
  <li><strong>Shield During Bathing:</strong> Before taking a shower, coat your hands and arms generously with After Care Balm, virgin coconut oil, or mustard oil. Oil forms a hydrophobic barrier that repels water.</li>
  <li><strong>Wear Protective Gloves:</strong> When touching hot water, shampoo, or face cleansers, wear loose rubber gloves.</li>
  <li><strong>Beware of Haldi (Turmeric) Stains:</strong> During the Haldi ceremony, ask relatives to apply turmeric paste gently onto your arms rather than rubbing it directly onto your freshly darkened mehndi palms.</li>
  <li><strong>Avoid Harsh Soaps &amp; Sanitizers:</strong> Frequent hand washing with harsh liquid soaps or alcohol-based hand sanitizers causes rapid epidermal exfoliation and prematurely fades your henna.</li>
</ul>

<div style="background:linear-gradient(135deg, rgba(74,15,26,0.06), rgba(201,151,58,0.12));border:1.5px solid var(--gold);border-radius:var(--radius-lg);padding:1.75rem;margin:2rem 0;text-align:center;">
  <h4 style="font-family:var(--font-heading);color:var(--maroon-dark);font-size:1.2rem;margin-bottom:0.5rem;">âœ¨ Get Ready for Your Dream Bridal Look</h4>
  <p style="color:var(--text-mid);font-size:0.92rem;line-height:1.65;max-width:600px;margin:0 auto 1.25rem;">Explore our professional Bridal Special Mehndi Powder (5 Filter), Nilgiri Oils, Pre-Rolled Cones, and After Care Balms crafted specifically for brides and henna artists.</p>
  <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
    <a href="mehndiproduct.html?cat=mehndi-powder" class="btn btn-primary btn-sm">Shop Bridal Henna Powder</a>
    <a href="mehndiproduct.html?cat=after-care-product" class="btn btn-outline btn-sm">Shop After Care Products</a>
  </div>
</div>`
    },
    {
      id: 'bridal-1',
      title: '10 Things Every Bride Should Know About Mehndi',
      category: 'bridal-tips',
      categoryName: 'Bridal Tips',
      badge: 'Bridal Guide',
      author: 'Meena Devi (Lead Bridal Artist)',
      date: 'January 15, 2025',
      readTime: '8 min read',
      img: 'images/mehndi cone.jpeg',
      featured: false,
      excerpt: 'The complete guide to getting the darkest, longest-lasting bridal mehndi stain — from timing your session 48 hours before the wedding to grandmothers aftercare secrets.',
      content: `Getting married is one of the most memorable milestones in life, and your bridal mehndi holds a deeply sacred and artistic place in your wedding celebrations. At Khushi Mehndi Studio, having adorned thousands of brides across Gujarat and India, we have perfected the essential rules for a breathtaking, rich mahogany stain.

First and foremost, timing is everything. Always book your bridal mehndi ceremony 48 hours prior to the main wedding day. Henna reaches its deepest color through natural oxidation, which takes between 36 to 48 hours to peak. If your ceremony is on a Thursday night, your mehndi will look its absolute darkest and most radiant for your Saturday reception.

Second, prepare your skin thoughtfully. Ensure all waxing, threading, manicures, and pedicures are completed at least 24 to 48 hours before your henna session. Applying mehndi right after waxing can cause mild skin irritation and prevent the dye from absorbing evenly. On the day of your appointment, wash your hands and feet thoroughly with gentle soap to eliminate all residual body lotion, sunscreen, and oils.

During the application, sit in a comfortably warm room with adequate back support. Cold skin slows down dye transfer, while gentle warmth encourages the natural Lawsone molecules to bind with your epidermal keratin. Once the application is complete, allow the paste to dry naturally for at least 6 to 8 hours before gentle scraping.`
    },
    {
      id: 'bridal-2',
      title: 'Bridal Mehndi Design Trends: Traditional Rajasthani to Modern Minimalist',
      category: 'bridal-tips',
      categoryName: 'Bridal Tips',
      badge: 'Bridal Guide',
      author: 'Khushi Studio Bridal Team',
      date: 'February 2, 2025',
      readTime: '6 min read',
      img: 'images/professional mehndi kit.jpeg',
      featured: false,
      excerpt: 'Explore popular bridal motifs — intricate portraits, jharokha arches, peacock feathers, lotus mandalas, and personalized wedding date storytelling.',
      content: `Bridal mehndi styles are evolving beautifully, blending centuries-old cultural motifs with contemporary elegance. Today's brides are curating bespoke designs that narrate their unique love story on their palms and arms.

Traditional Rajasthani bridal patterns remain a perennial favorite. Characterized by royal doli-baraat processions, majestic peacocks, kalash elements, and intricate fine-line jali (lattice work), these designs offer unparalleled richness and full forearm coverage.

Simultaneously, Modern Minimalist & Arabic Fusion has captured the hearts of modern brides who prefer airy, breathable layouts. Featuring bold negative-space floral mandalas, delicate cuff bracelets, and leafy vines, this style creates a sophisticated statement that pairs gracefully with diamond jewellery and pastel lehengas.

At Khushi Mehndi Studio, we customize every bridal layout to complement your wedding attire, sleeve length, and personal aesthetic so you look breathtaking from every angle in your wedding album.`
    },
    {
      id: 'bridal-3',
      title: 'The 48-Hour Bridal Mehndi Preparation Timeline',
      category: 'bridal-tips',
      categoryName: 'Bridal Tips',
      badge: 'Bridal Guide',
      author: 'Pooja Sharma (Senior Bridal Consultant)',
      date: 'February 18, 2025',
      readTime: '5 min read',
      img: 'images/special bridal oil.jpeg',
      featured: false,
      excerpt: 'Hour-by-hour countdown to your bridal henna appointment: waxing schedules, avoiding skin oils, setting up a warm room, and post-application rest.',
      content: `Smooth preparation is the key to enjoying a relaxing bridal mehndi day. Here is our recommended timeline practiced by professional bridal stylists:

• 3 Days Before: Complete all salon grooming, body waxing, hair removal, and exfoliating scrubs. This gives pores time to close and ensures smooth skin.
• 2 Days Before (Morning): Enjoy your manicure and pedicure treatments. Opt for clean, unpolished nails or neutral polish so henna does not stain acrylic tips.
• Day of Mehndi: Eat a wholesome, energizing meal before the artist arrives. Wear loose, comfortable clothing with half sleeves or button-down fronts so you can move without smudging fresh designs.
• Night of Mehndi: Keep the dry paste intact for 8 hours. Before sleeping, wrap hands lightly with cotton or stockings to trap warmth while sleeping.`
    },

    // -- PRODUCT USE ------------------------------------------
    {
      id: 'product-1',
      title: 'Master Guide: How to Mix Organic Mehndi Powder, Mehndi Oil & Water for Silk Paste',
      category: 'product-use',
      categoryName: 'Product Use',
      badge: 'Product Tutorial',
      author: 'Khushi Formulation Lab',
      date: 'January 28, 2025',
      readTime: '7 min read',
      img: 'images/mehndi powder.jpeg',
      featured: false,
      excerpt: 'Learn exact professional mixing ratios: 100g Sojat Mehndi Powder, 30ml Bridal Oil, and filtered water. Master dye release timing and stocking filtration for clump-free cones.',
      content: `Creating velvety, stringy, clump-free henna paste is both an art and a science. The secret lies in using 100% organic, triple-sifted micro-fine henna powder and pure terpene-rich mehndi oil.

Step 1 — The Base Measurement:
Weigh exactly 100 grams of Khushi Organic Mehndi Powder in a clean ceramic or stainless steel bowl using our precision Digital Weight Machine. Gradually add 150ml to 180ml of lukewarm filtered water or brewed tea, stirring continuously with our silicone Spatula until a thick mashed potato consistency forms.

Step 2 — Dye Release & Essential Oil Addition:
Add exactly 30ml of Khushi Bridal Mehndi Oil (or Red Oil / Mix Oil). The natural monoterpene alcohols in cajeput and eucalyptus oils trigger the Lawsone dye molecules to release from plant cell walls, transforming the stain from dull orange to intense deep maroon. Mix vigorously for 5 minutes until glossy and smooth.

Step 3 — Resting & Stocking Straining:
Cover the bowl directly with plastic wrap touching the paste surface to eliminate air pockets. Allow the paste to rest at room temperature (25°C - 30Â°C) for 8 to 12 hours until a dark brown puddle forms on top. Finally, stretch an 80-denier Khushi Stocking over a tall cup, pour the rested paste inside, and squeeze firmly to filter out every micro-fiber for an ultra-smooth flow that never clogs your cone tip.`
    },
    {
      id: 'product-2',
      title: 'Piping Bags, Spatulas & Cone Rolling: How Professionals Fill Cones Without Air Bubbles',
      category: 'product-use',
      categoryName: 'Product Use',
      badge: 'Product Tutorial',
      author: 'Senior Henna Technician',
      date: 'February 10, 2025',
      readTime: '6 min read',
      img: 'images/spatula(big_small).jpeg',
      featured: false,
      excerpt: 'A complete walkthrough on using our cellophane Sheets, 0.38mm Pins, Tap Cutters, Spatulas, and heavy-duty Piping Bags to roll precision henna cones that never burst.',
      content: `Every henna artist knows that the finest mehndi art requires an airtight, perfectly weighted cone that provides consistent line control without straining your hand.

1. Rolling the Cone Sheet:
Take a Khushi Pre-cut Cellophane Sheet (Soft for flexible grip, Medium for standard durability, or Hard for firm precision). Roll diagonally from the corner into a tight funnel. Insert a Khushi 0.38mm Pin at the tip to guarantee an ultra-fine, uniform opening. Secure the seam firmly using our Tap Roll and Tap Cutter.

2. Using the Piping Bag & Spatula:
Never spoon henna directly into small cones — this introduces stubborn air pockets that cause henna to sputter. Instead, transfer your strained paste into a large Khushi Piping Bag using our broad Spatula. Snip the piping bag tip to a 3mm opening.

3. Bubble-Free Filling:
Slide the piping bag tip deep into the rolled cone, gently squeeze the paste filling 2/3 of the cone, and slowly withdraw. Fold the top edges down in neat triangles, seal with heavy-duty tape, and remove the 0.38mm pin only when ready to draw. Store filled cones in the freezer to keep them fresh for up to 6 months!`
    },
    {
      id: 'product-3',
      title: 'Why Precision Tools Matter: Digital Weight Machine & Measuring Cup Guide',
      category: 'product-use',
      categoryName: 'Product Use',
      badge: 'Product Tutorial',
      author: 'Henna Quality Control',
      date: 'February 24, 2025',
      readTime: '5 min read',
      img: 'images/measurement cup(Big).jpeg',
      featured: false,
      excerpt: 'Why guessing measurements causes runny or cracking paste. Learn how 0.1g digital weight machines and 25ml-100ml measuring cups give consistent professional stains every batch.',
      content: `The difference between an amateur paste that cracks off skin in 20 minutes and a professional elastic paste that stays glued for 8 hours is strict measurement accuracy.

Measuring by eye often leads to too much water (causing bleeding fine lines) or too much essential oil (which can cause mild skin warmth without adding extra stain depth). 

By utilizing our 0.1g Digital Weight Machine:
• 100g powder + 30g sugar + 30ml oil = The golden standard formula.
• In dry summer weather, increase sugar to 35g for superior humidity retention and skin adhesion.
• In humid monsoon seasons, reduce sugar to 25g to keep the paste drying at the optimal speed.

Our 25ml, 50ml, and 100ml graduated Measuring Cups make measuring your Bridal Oil and lemon-sugar sealants effortless, ensuring batch-to-batch consistency every single time.`
    },

    // -- AFTER CARE ------------------------------------------
    {
      id: 'aftercare-1',
      title: 'How to Make Your Mehndi Last 3+ Weeks: The Oxidation & Heat Guide',
      category: 'after-care',
      categoryName: 'After Care',
      badge: 'Aftercare Guide',
      author: 'Radhika Patel (Stain Specialist)',
      date: 'January 20, 2025',
      readTime: '6 min read',
      img: 'images/after care balm.jpeg',
      featured: false,
      excerpt: 'Preserve deep rich mahogany color for weeks. Secrets to keeping paste on for 8+ hours, avoiding water for the first 24 hours, clove smoke steaming, and natural sealing.',
      content: `Once the henna paste is expertly applied, your aftercare routine determines 60% of the final color depth and longevity. Follow these time-tested aftercare rules for unmatched stain longevity:

1. Keep Paste On for 6 to 8 Hours:
The longer the dried paste remains in contact with the skin, the deeper the dye penetrates. Many brides prefer keeping the paste on overnight.

2. Never Wash with Water:
When you are ready to remove the paste, gently scrape it off using a butter knife, card edge, or your fingers. Strictly avoid washing hands with water or soap for the first 24 hours! Water halts the oxidation reaction and dilutes the stain before it has matured.

3. Clove Steam (Laung Ka Dhua):
Heat 4 to 5 whole cloves on a tawa or pan until aromatic smoke rises. Hold your hands 8 inches above the smoke for 2 to 3 minutes. The natural eugenol fumes and gentle warmth accelerate the oxidation process, turning bright orange into deep maroon.

4. Protect When Bathing:
Before taking showers, apply a generous layer of Khushi After Care Balm. The natural beeswax and botanical oils form a waterproof shield, repelling water and harsh soaps.`
    },
    {
      id: 'aftercare-2',
      title: 'After Care Balm vs After Care Oil: Which One to Use & When',
      category: 'after-care',
      categoryName: 'After Care',
      badge: 'Aftercare Guide',
      author: 'Natural Skincare Formulator',
      date: 'February 5, 2025',
      readTime: '5 min read',
      img: 'images/after care oil.jpeg',
      featured: false,
      excerpt: 'Comparing our herbal beeswax After Care Balm and essential After Care Oil. Learn when to apply oil post-scraping and how balm creates a waterproof barrier before showers.',
      content: `Both Khushi After Care Balm and After Care Oil are handcrafted from 100% natural ingredients, but each plays a distinct, complementary role in preserving your henna stain.

Khushi After Care Oil:
Formulated with concentrated eucalyptus, clove, and sweet almond oils, this liquid oil is designed to be applied immediately after scraping off the dry paste. The light essential oils penetrate the top layer of skin, trapping body heat and feeding the developing dye without any synthetic mineral oils or parabens.

Khushi After Care Balm:
Infused with pure organic beeswax, shea butter, and coconut extracts, our balm is a richer, solid salve. It is specifically formulated to create a durable, water-resistant barrier. Apply a smooth coat before taking a shower, washing dishes, or swimming to shield your stain from water, chlorinated pools, and soaps.

Together, using the Oil on day one and the Balm daily for the next two weeks will keep your mehndi looking rich, vibrant, and lustrous for up to 21 days!`
    },
    {
      id: 'aftercare-3',
      title: 'The Science of Mehndi Oxidation: Why Henna Darkens Over 48 Hours',
      category: 'after-care',
      categoryName: 'After Care',
      badge: 'Aftercare Guide',
      author: 'Khushi Studio Research',
      date: 'February 22, 2025',
      readTime: '6 min read',
      img: 'images/after care balm.jpeg',
      featured: false,
      excerpt: 'Understand the biochemical process of Lawsone binding with keratin. Why skin warmth, oxygen exposure, and avoiding petroleum jellies ensure the deepest dark maroon finish.',
      content: `Have you ever wondered why your henna stain appears bright pumpkin orange upon removal, but darkens into a gorgeous deep burgundy or chocolate brown 48 hours later? The answer lies in the unique chemistry of Lawsonia inermis.

The active dye compound in henna is Lawsone (2-hydroxy-1,4-naphthoquinone). Lawsone has a strong natural affinity for keratin, the primary protein found in human skin cells, nails, and hair. Because the palms and soles of the feet have the thickest layer of keratinized cells (the stratum corneum), they always yield the darkest and longest-lasting stain.

When you scrape the dried paste away, Lawsone molecules are freshly bound to skin keratin. In the presence of atmospheric oxygen and natural body heat, an oxidation reaction occurs. Over the next 36 to 48 hours, the molecular structure stabilizes and darkens progressively.

Avoid petroleum-based jellies (like Vaseline) during the first 24 hours, as petroleum forms an impenetrable seal that deprives the skin of the oxygen required for oxidation. Stick to breathable botanical balms and oils for the darkest possible stain!`
    }
  ];

  class MehndiDatabase {
    constructor() {
      this.categories = [];
      this.subcategories = [];
      this.variations = [];
      this.soaps = [];
      this.orders = [];
      this.blogs = [];
      this.cloudSynced = false;
      this._unsubCatalog = null;
      this.init();
    }

    init() {
      // Clean up previous v3/v2 catalog if present
      try {
        localStorage.removeItem('mehndi_catalog_v16');
        localStorage.removeItem('mehndi_catalog_v15');
        localStorage.removeItem('mehndi_catalog_v14');
        localStorage.removeItem('mehndi_catalog_v13');
        localStorage.removeItem('mehndi_catalog_v12');
        localStorage.removeItem('mehndi_catalog_v11');
        localStorage.removeItem('mehndi_catalog_v10');
        localStorage.removeItem('mehndi_catalog_v9');
        localStorage.removeItem('mehndi_catalog_v8');
        localStorage.removeItem('mehndi_catalog_v7');
        localStorage.removeItem('mehndi_catalog_v6');
        localStorage.removeItem('mehndi_catalog_v5');
        localStorage.removeItem('mehndi_catalog_v4');
        localStorage.removeItem('mehndi_catalog_v3');
        localStorage.removeItem('mehndi_catalog_v2');
      } catch (e) {}
      // Load or Initialize Catalog
      try {
        const storedCatalog = localStorage.getItem(DB_STORAGE_KEY);
        if (storedCatalog) {
          const parsed = JSON.parse(storedCatalog);
          if (parsed && Array.isArray(parsed.categories) && parsed.categories.length === DEFAULT_CATEGORIES.length &&
              Array.isArray(parsed.variations) && parsed.variations.length >= DEFAULT_VARIATIONS.length) {
            this.categories = parsed.categories;
            this.variations = parsed.variations;
            this.syncImagesFromDefaults();
          } else {
            this.resetCatalogToDefaults();
          }
        } else {
          this.resetCatalogToDefaults();
        }
      } catch (e) {
        console.warn('Error reading MehndiDB from localStorage, using defaults:', e);
        this.resetCatalogToDefaults();
      }

      // Load Orders
      try {
        const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
        this.orders = storedOrders ? JSON.parse(storedOrders) : [];
      } catch (e) {
        this.orders = [];
        this.blogs = [];
      }

      // Load or Initialize Soaps
      try {
        const storedSoaps = localStorage.getItem(SOAPS_STORAGE_KEY);
        if (storedSoaps) {
          const parsedSoaps = JSON.parse(storedSoaps);
          if (parsedSoaps && Array.isArray(parsedSoaps) && parsedSoaps.length === DEFAULT_SOAPS.length) {
            this.soaps = parsedSoaps;
            this.syncSoapImagesFromDefaults();
          } else {
            this.resetSoapsToDefaults();
          }
        } else {
          this.resetSoapsToDefaults();
        }
      } catch (e) {
        console.warn('Error reading soaps from localStorage, using defaults:', e);
        this.resetSoapsToDefaults();
      }

      // Safety self-heal
      if (!this.categories || this.categories.length === 0) {
        this.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      }
      if (!this.variations) {
        this.variations = [];
      }
      if (!this.soaps || this.soaps.length === 0) {
        this.resetSoapsToDefaults();
      }
    }

    syncImagesFromDefaults() {
      const isBrokenOrPlaceholder = (p) => {
        if (!p || typeof p !== 'string') return true;
        return p.includes('placeholder.svg') ||
               p === 'images/cone rolling pin.jpeg' ||
               p === 'images/pack of 50 mehndi cone.jpeg' ||
               p.includes('WhatsApp Image 2026-12-30');
      };
      let updated = false;
      this.categories.forEach(cat => {
        const def = DEFAULT_CATEGORIES.find(d => d.id === cat.id);
        if (def && (isBrokenOrPlaceholder(cat.image) || !Array.isArray(cat.images) || cat.images.some(isBrokenOrPlaceholder))) {
          cat.image = def.image;
          cat.images = def.images;
          updated = true;
        }
      });
      this.variations.forEach(v => {
        const def = DEFAULT_VARIATIONS.find(d => d.sku === v.sku);
        if (def && (isBrokenOrPlaceholder(v.img) || !Array.isArray(v.imgs) || v.imgs.some(isBrokenOrPlaceholder))) {
          v.img = def.img;
          v.imgs = def.imgs;
          updated = true;
        }
      });
      if (updated) this.persist();
    }

    persist() {
      try {
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify({
          version: 2,
          lastUpdated: new Date().toISOString(),
          categories: this.categories,
          variations: this.variations
        }));
        window.dispatchEvent(new CustomEvent('mehndi_db_updated', {
          detail: { timestamp: Date.now() }
        }));
      } catch (e) {
        console.error('Failed to persist MehndiDB to localStorage:', e);
      }
    }

    persistOrders() {
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(this.orders));
        window.dispatchEvent(new CustomEvent('mehndi_orders_updated', {
          detail: { count: this.orders.length }
        }));
      } catch (e) {
        console.error('Failed to persist orders:', e);
      }
    }

    resetCatalogToDefaults() {
      this.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      this.variations = JSON.parse(JSON.stringify(DEFAULT_VARIATIONS));
      this.persist();
      return true;
    }

    resetToDefaults() {
      this.resetCatalogToDefaults();
      this.resetSoapsToDefaults();
      return true;
    }

    // ── Queries ──────────────────────────────────────────────────────
    getCategories() {
      if (!this.categories || this.categories.length === 0) {
        this.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
      }
      return [...this.categories].sort((a, b) => {
        const oa = Number.isFinite(Number(a.order)) ? Number(a.order) : 9999;
        const ob = Number.isFinite(Number(b.order)) ? Number(b.order) : 9999;
        return oa - ob;
      });
    }

    getCategory(categoryId) {
      return this.categories.find(c => c.id === categoryId) || null;
    }

    getAllVariations(includeInactive = true) {
      if (!this.variations) {
        this.variations = [];
      }
      return includeInactive
        ? [...this.variations]
        : this.variations.filter(v => v.active !== false);
    }

    getVariationsByCategory(categoryId, includeInactive = false) {
      return this.variations.filter(v => v.categoryId === categoryId && (includeInactive || v.active !== false));
    }

    getSubcategoryRecords(categoryId = null) {
      const list = Array.isArray(this.subcategories) ? this.subcategories : [];
      const filtered = categoryId ? list.filter(s => s.categoryId === categoryId) : list;
      return [...filtered].sort((a, b) => {
        const oa = Number.isFinite(Number(a.order)) ? Number(a.order) : 9999;
        const ob = Number.isFinite(Number(b.order)) ? Number(b.order) : 9999;
        if (oa !== ob) return oa - ob;
        return String(a.name || '').localeCompare(String(b.name || ''));
      });
    }

    getSubcategories(categoryId) {
      const subs = [];
      this.getSubcategoryRecords(categoryId).forEach(s => {
        if (s.name && !subs.includes(s.name)) subs.push(s.name);
      });
      this.getVariationsByCategory(categoryId, false).forEach(v => {
        if (v.subCategory && !subs.includes(v.subCategory)) {
          subs.push(v.subCategory);
        }
      });
      return subs;
    }

    applyFirestoreCatalog({ categories, subcategories, products }) {
      const hasCloudData = (Array.isArray(categories) && categories.length > 0) ||
                           (Array.isArray(products) && products.length > 0);
      if (!hasCloudData) return false;
      if (Array.isArray(categories) && categories.length > 0) this.categories = categories;
      if (Array.isArray(subcategories)) this.subcategories = subcategories;
      if (Array.isArray(products) && products.length > 0) this.variations = products;
      this.cloudSynced = true;
      window.dispatchEvent(new CustomEvent('mehndi_db_updated', {
        detail: { source: 'firestore', timestamp: Date.now() }
      }));
      return true;
    }

    buildMigrationPayload() {
      const categories = this.getCategories().map((c, idx) => ({
        ...c,
        order: Number.isFinite(Number(c.order)) ? Number(c.order) : idx + 1
      }));
      const subMap = new Map();
      this.getSubcategoryRecords().forEach((s, idx) => {
        subMap.set(s.id, { ...s, order: Number.isFinite(Number(s.order)) ? Number(s.order) : idx + 1 });
      });
      this.getAllVariations(true).forEach(p => {
        if (!p.categoryId || !p.subCategory) return;
        const slug = String(p.subCategory).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const id = p.categoryId + '__' + slug;
        if (!subMap.has(id)) {
          subMap.set(id, { id, categoryId: p.categoryId, name: String(p.subCategory).trim(), order: subMap.size + 1 });
        }
      });
      const products = this.getAllVariations(true).map(p => ({ ...p, active: p.active !== false }));
      const soaps = this.getSoaps().map(s => ({ ...s, sku: s.sku || s.id, id: s.id || s.sku }));
      return { categories, subcategories: Array.from(subMap.values()), products, soaps };
    }

    applyFirestoreSoaps(soaps) {
      if (!Array.isArray(soaps) || (soaps.length === 0 && !this._soapsCloudSynced)) return false;
      this.soaps = soaps;
      this._soapsCloudSynced = true;
      this.cloudSynced = true;
      window.SOAPS = [...this.soaps];
      window.dispatchEvent(new CustomEvent('mehndi_soaps_updated', {
        detail: { source: 'firestore', count: this.soaps.length, timestamp: Date.now() }
      }));
      return true;
    }

    startFirestoreCatalogSync() {
      if (this._unsubCatalog || typeof window === 'undefined' || !window.FirebaseDB) return;
      if (typeof window.FirebaseDB.ensureReady !== 'function') return;
      window.FirebaseDB.ensureReady().then(ok => {
        if (!ok) return;
        if (typeof window.FirebaseDB.listenToCatalog === 'function') {
          this._unsubCatalog = window.FirebaseDB.listenToCatalog(
            (catalog) => this.applyFirestoreCatalog(catalog),
            (err) => console.warn('[MehndiDB] Firestore catalog sync warning:', err)
          );
        }
        if (typeof window.FirebaseDB.listenToSoaps === 'function') {
          this._unsubSoaps = window.FirebaseDB.listenToSoaps(
            (soaps) => this.applyFirestoreSoaps(soaps),
            (err) => console.warn('[MehndiDB] Firestore soaps sync warning:', err)
          );
        }
      });
    }

    getSizes(categoryId, subCategory = null) {
      let vars = this.getVariationsByCategory(categoryId);
      if (subCategory) {
        vars = vars.filter(v => v.subCategory === subCategory);
      }
      const sizes = [];
      vars.forEach(v => {
        if (v.variation && !sizes.includes(v.variation)) {
          sizes.push(v.variation);
        }
      });
      return sizes;
    }

    getVariation(sku) {
      const v = this.variations.find(v => v.sku === sku);
      if (v) return v;
      return this.getSoap(sku);
    }

    // ── Soap Management ──────────────────────────────────────────────
    getSoaps() {
      if (!this.soaps || this.soaps.length === 0) {
        this.soaps = JSON.parse(JSON.stringify(DEFAULT_SOAPS));
      }
      return [...this.soaps];
    }

    getSoap(skuOrId) {
      if (!skuOrId) return null;
      return this.soaps.find(s => s.sku === skuOrId || s.id === skuOrId) || null;
    }

    updateSoapPrice(sku, newPrice, newOriginal = null) {
      const item = this.soaps.find(s => s.sku === sku || s.id === sku);
      if (!item) return false;
      item.price = Number(newPrice);
      if (newOriginal !== null && newOriginal !== undefined) {
        item.original = Number(newOriginal);
      }
      if (item.variants && item.variants.length > 0) {
        item.variants[0].price = item.price;
        if (item.original) item.variants[0].original = item.original;
      }
      this.persistSoaps();
      return true;
    }

    updateSoapStock(sku, newStock, newCount = null) {
      const item = this.soaps.find(s => s.sku === sku || s.id === sku);
      if (!item) return false;
      item.stock = newStock;
      if (newCount !== null && newCount !== undefined) {
        item.stockCount = Number(newCount);
      }
      this.persistSoaps();
      return true;
    }

    persistSoaps() {
      try {
        localStorage.setItem(SOAPS_STORAGE_KEY, JSON.stringify(this.soaps));
        window.dispatchEvent(new CustomEvent('mehndi_soaps_updated', {
          detail: { count: this.soaps.length, timestamp: Date.now() }
        }));
      } catch (e) {
        console.error('Failed to persist soaps:', e);
      }
    }

    resetSoapsToDefaults() {
      this.soaps = JSON.parse(JSON.stringify(DEFAULT_SOAPS));
      this.persistSoaps();
      return true;
    }

    addSoap(soapData) {
      if (!soapData) return null;
      const sku = soapData.sku || soapData.id || ('soap-' + Date.now().toString(36));
      const price = Number(soapData.price) || 0;
      const newSoap = {
        sku,
        id: soapData.id || sku,
        name: soapData.name || 'New Soap',
        categoryId: 'soap',
        categoryName: 'Handmade Soap',
        price,
        original: soapData.original ? Number(soapData.original) : null,
        img: soapData.img || 'images/soap-placeholder.svg',
        imgs: Array.isArray(soapData.imgs) && soapData.imgs.length > 0 ? soapData.imgs : [soapData.img || 'images/soap-placeholder.svg'],
        badge: soapData.badge || null,
        naturalBadge: soapData.naturalBadge || '🌿 Natural',
        stock: soapData.stock || 'in-stock',
        stockCount: soapData.stockCount !== undefined ? Number(soapData.stockCount) : 50,
        rating: Number(soapData.rating) || 4.8,
        reviews: Number(soapData.reviews) || 0,
        unit: soapData.unit || 'bar',
        description: soapData.description || '',
        variants: Array.isArray(soapData.variants) && soapData.variants.length > 0
          ? soapData.variants
          : [{ name: 'Pack of 1', price, original: soapData.original ? Number(soapData.original) : null }],
        benefits: Array.isArray(soapData.benefits) ? soapData.benefits : []
      };
      this.soaps.push(newSoap);
      window.SOAPS = [...this.soaps];
      this.persistSoaps();
      return newSoap;
    }

    updateSoapDetails(sku, updates) {
      const item = this.soaps.find(s => s.sku === sku || s.id === sku);
      if (!item) return false;
      Object.assign(item, updates);
      if (updates.price !== undefined && Array.isArray(item.variants) && item.variants.length > 0) {
        item.variants[0].price = Number(updates.price);
      }
      window.SOAPS = [...this.soaps];
      this.persistSoaps();
      return true;
    }

    deleteSoap(sku) {
      const idx = this.soaps.findIndex(s => s.sku === sku || s.id === sku);
      if (idx === -1) return false;
      this.soaps.splice(idx, 1);
      window.SOAPS = [...this.soaps];
      this.persistSoaps();
      return true;
    }

    syncSoapImagesFromDefaults() {
      let updated = false;
      this.soaps.forEach(soap => {
        const def = DEFAULT_SOAPS.find(d => d.id === soap.id || d.sku === soap.sku);
        if (def && (!soap.img || String(soap.img).includes('placeholder.svg'))) {
          soap.img = def.img;
          soap.imgs = def.imgs;
          updated = true;
        }
      });
      if (updated) this.persistSoaps();
    }

    findVariation(categoryId, subCategory = null, size = null) {
      return this.variations.find(v => {
        if (v.active === false) return false;
        if (v.categoryId !== categoryId) return false;
        if (subCategory && v.subCategory !== subCategory) return false;
        if (size && v.variation !== size) return false;
        return true;
      }) || null;
    }

    // -- Mehndi Product Add/Delete/Clear Methods ---------------
    addVariation(productData) {
      if (!productData) return null;
      const category = this.getCategory(productData.categoryId);
      const sku = productData.sku || ('SKU-' + Date.now().toString().slice(-6));
      const newProd = {
        sku: sku,
        categoryId: productData.categoryId,
        categoryName: category ? category.name : (productData.categoryName || 'Mehndi Product'),
        subCategory: productData.subCategory || null,
        variation: productData.variation || null,
        name: productData.name || (category ? category.name : 'New Product'),
        price: Number(productData.price) || 0,
        original: productData.original ? Number(productData.original) : null,
        img: productData.img || (category?.image) || 'images/mehndi cone.jpeg',
        imgs: Array.isArray(productData.imgs) && productData.imgs.length > 0 ? productData.imgs : [productData.img || (category?.image) || 'images/mehndi cone.jpeg'],
        rating: Number(productData.rating) || 4.9,
        reviews: Number(productData.reviews) || 12,
        badge: productData.badge || 'New',
        stock: productData.stock || 'in-stock',
        stockCount: productData.stockCount !== undefined ? Number(productData.stockCount) : 50,
        description: productData.description || '',
        ingredients: productData.ingredients || [],
        usage: productData.usage || [],
        benefits: productData.benefits || []
      };
      this.variations.push(newProd);
      this.persist();
      return newProd;
    }

    deleteVariation(sku) {
      const idx = this.variations.findIndex(v => v.sku === sku);
      if (idx === -1) return false;
      this.variations.splice(idx, 1);
      this.persist();
      return true;
    }

    clearAllVariations() {
      this.variations = [];
      this.persist();
      return true;
    }

    // -- Admin Updates -----------------------------------------
    updatePrice(sku, newPrice, newOriginal = null) {
      const item = this.variations.find(v => v.sku === sku);
      if (!item) return false;
      item.price = Number(newPrice);
      if (newOriginal !== null && newOriginal !== undefined) {
        item.original = newOriginal ? Number(newOriginal) : null;
      }
      this.persist();
      return true;
    }

    updateStock(sku, stockStatus, stockCount = null) {
      const item = this.variations.find(v => v.sku === sku);
      if (!item) return false;
      item.stock = stockStatus;
      if (stockCount !== null) {
        item.stockCount = Number(stockCount);
      }
      this.persist();
      return true;
    }

    updateVariationDetails(sku, updates) {
      const item = this.variations.find(v => v.sku === sku);
      if (!item) return false;
      Object.assign(item, updates);
      this.persist();
      return true;
    }

    // -- Order Operations --------------------------------------
    saveOrder(orderData) {
      const order = {
        id: orderData.id || ('MHD-' + Date.now().toString().slice(-6)),
        createdAt: new Date().toISOString(),
        customer: orderData.customer || {},
        items: orderData.items || [],
        subtotal: orderData.subtotal || 0,
        shipping: orderData.shipping || 0,
        total: orderData.total || 0,
        paymentMethod: orderData.paymentMethod || 'Cash on Delivery',
        status: orderData.status || 'Placed'
      };

      this.orders.unshift(order);
      this.persistOrders();

      // Sync to Firebase Cloud Firestore only for an authenticated user
      if (typeof window !== 'undefined' && window.FirebaseDB && window.FirebaseDB.isConfigured() && window.FirebaseDB.getAuth()?.currentUser && typeof window.FirebaseDB.saveOrder === 'function') {
        window.FirebaseDB.saveOrder(order).catch(err => console.warn('[Firebase] Order sync error:', err));
      }

      // Decrement stock for purchased variations or soaps
      let soapStockChanged = false;
      order.items.forEach(item => {
        const variant = this.getVariation(item.sku);
        if (variant && variant.stockCount !== undefined) {
          variant.stockCount = Math.max(0, variant.stockCount - (item.qty || 1));
          if (variant.stockCount === 0) variant.stock = 'out-of-stock';
          else if (variant.stockCount < 10) variant.stock = 'low-stock';
          if (variant.categoryId === 'soap') soapStockChanged = true;
        }
      });
      this.persist();
      if (soapStockChanged) this.persistSoaps();

      return order;
    }

    getOrders() {
      return [...this.orders];
    }

    getOrderById(id) {
      return this.orders.find(o => o.id === id) || null;
    }

    updateOrderStatus(orderId, newStatus) {
      const order = this.orders.find(o => o.id === orderId);
      if (!order) return false;
      order.status = newStatus;
      this.persistOrders();

      // Sync status update to Firestore via verified admin helper
      if (typeof window !== 'undefined' && window.FirebaseDB && window.FirebaseDB.isConfigured() && typeof window.FirebaseDB.updateOrderStatus === 'function') {
        window.FirebaseDB.updateOrderStatus(orderId, newStatus).catch(e => console.warn('[Firebase] Status sync error:', e));
      }

      return true;
    }

    // ── Blog Operations ──────────────────────────────────────────────
  loadBlogs() {
    try {
      const stored = localStorage.getItem(BLOG_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.blogs = parsed;
          return this.blogs;
        }
      }
    } catch (e) {
      console.warn('Could not load blogs from storage:', e);
    }
    this.blogs = JSON.parse(JSON.stringify(DEFAULT_BLOGS));
    this.persistBlogs();
    return this.blogs;
  }

  persistBlogs() {
    try {
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(this.blogs));
    } catch (e) {
      console.error('Failed to persist blogs:', e);
    }
  }

  getBlogs() {
    if (!this.blogs || this.blogs.length === 0) {
      this.loadBlogs();
    }
    return [...this.blogs];
  }

  getBlogsByCategory(catId) {
    const all = this.getBlogs();
    if (!catId || catId === 'all') return all;
    return all.filter(b => b.category === catId);
  }

  getBlog(id) {
    const all = this.getBlogs();
    return all.find(b => b.id === id) || null;
  }

  saveBlog(blogData) {
    if (!this.blogs) this.blogs = [];
    const index = this.blogs.findIndex(b => b.id === blogData.id);
    if (index >= 0) {
      this.blogs[index] = { ...this.blogs[index], ...blogData, updatedAt: new Date().toISOString() };
    } else {
      const newBlog = {
        id: blogData.id || ('blog-' + Date.now().toString().slice(-6)),
        createdAt: new Date().toISOString(),
        ...blogData
      };
      this.blogs.unshift(newBlog);
    }
    this.persistBlogs();
    window.dispatchEvent(new CustomEvent('mehndi_blogs_updated', { detail: { blogs: this.blogs } }));
    return true;
  }

  deleteBlog(id) {
    if (!this.blogs) return false;
    const initialLen = this.blogs.length;
    this.blogs = this.blogs.filter(b => b.id !== id);
    if (this.blogs.length !== initialLen) {
      this.persistBlogs();
      window.dispatchEvent(new CustomEvent('mehndi_blogs_updated', { detail: { blogs: this.blogs } }));
      return true;
    }
    return false;
  }

  resetBlogsToDefaults() {
    this.blogs = JSON.parse(JSON.stringify(DEFAULT_BLOGS));
    this.persistBlogs();
    window.dispatchEvent(new CustomEvent('mehndi_blogs_updated', { detail: { blogs: this.blogs } }));
    return this.blogs;
  }
}

  // Create single instance and expose globally
  const db = new MehndiDatabase();
  window.MehndiDB = db;
  window.DEFAULT_CATEGORIES = DEFAULT_CATEGORIES;
  window.DEFAULT_VARIATIONS = DEFAULT_VARIATIONS;
  window.DEFAULT_SOAPS = DEFAULT_SOAPS;
  window.SOAPS = db.getSoaps();
  window.BLOG_CATEGORIES = BLOG_CATEGORIES;
  window.DEFAULT_BLOGS = DEFAULT_BLOGS;
  window.BLOGS = db.getBlogs();
  if (typeof window !== 'undefined') {
    setTimeout(() => {
      if (window.MehndiDB && typeof window.MehndiDB.startFirestoreCatalogSync === 'function') {
        window.MehndiDB.startFirestoreCatalogSync();
      }
    }, 0);
  }

})();


