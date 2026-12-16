export const OFFICIAL_LOGO_PATH = '/assets/aistudio/__________350_8b078e47.png';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/%D9%87%D9%88%D8%A7%D9%86%D8%A7%E2%80%AD/@24.6516621,46.595407,15z/data=!4m6!3m5!1s0x3e2f1f7545eff479:0xb778da1f954577c1!8m2!3d24.65296!4d46.5901759!16s%2Fg%2F11ls35_y8g?entry=ttu';

export const IMAGES = {
  heroTable: '/src/assets/images/vf_hero_table_scene_1797422390590.jpg',
  conservatory: '/src/assets/images/vf_conservatory_hall_1797422392263.jpg',
  mezzeFeast: '/src/assets/images/vf_mezze_feast_1797422393675.jpg',
  charcoalGrills: '/src/assets/images/vf_charcoal_grills_1797422392469.jpg',
  kunafaLounge: '/src/assets/images/vf_kunafa_lounge_1797422395248.jpg',
  cateringBanquet: '/src/assets/images/vf_catering_banquet_1797422394514.jpg',
};

export interface GallerySlide {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  image: string;
}

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'dining-conservatory',
    eyebrow: 'Riyadh Conservatory',
    title: 'Glass-Walled Evening Sanctuary',
    caption: 'Architectural twilight conservatory framed with olive trees, floral stone planters, and warm brass lanterns.',
    image: IMAGES.conservatory,
  },
  {
    id: 'table-setting',
    eyebrow: 'Royal Hospitality',
    title: 'Marble Tables & Sage Velvet',
    caption: 'Gold-rimmed porcelain, cut-crystal glassware, and intimate brushed brass illumination.',
    image: IMAGES.heroTable,
  },
  {
    id: 'mezze-art',
    eyebrow: 'Cold & Hot Mezze',
    title: 'Levantine & Anatolian Starters',
    caption: 'Whipped pine nut hummus, crisp kibbeh, ruby pomegranate fattoush, and stone-baked bread.',
    image: IMAGES.mezzeFeast,
  },
  {
    id: 'charcoal-hearth',
    eyebrow: 'Oak Charcoal Hearth',
    title: 'Signature Turkish & Lebanese Grills',
    caption: 'Hand-minced Adana pistachio skewers, prime lamb chops, and oak-seared shish taouk.',
    image: IMAGES.charcoalGrills,
  },
  {
    id: 'lounge-sweets',
    eyebrow: 'Desserts & Lounge',
    title: 'Golden Kunafa & Saffron Elixirs',
    caption: 'Crisp pistachio kunafa served hot alongside cardamom coffee and aromatic botanicals.',
    image: IMAGES.kunafaLounge,
  },
  {
    id: 'private-banquets',
    eyebrow: 'Private Catering',
    title: 'Bespoke Majlis & Royal Banquets',
    caption: 'Full-service private event dining staged with Hawana’s porcelain, florals, and culinary directors.',
    image: IMAGES.cateringBanquet,
  },
];

export type MenuCategory =
  | 'breakfast'
  | 'cold-mezze'
  | 'hot-mezze'
  | 'grills'
  | 'international'
  | 'desserts';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  calories: string;
  price: string;
  dietary?: string;
  image?: string;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string; subtitle: string }[] = [
  {
    id: 'breakfast',
    label: 'Breakfast & Bakery',
    subtitle: 'Served daily 9:00 AM – 12:30 PM · Stone oven flatbreads & classic platters',
  },
  {
    id: 'cold-mezze',
    label: 'Cold Mezze',
    subtitle: 'Traditional Lebanese & Anatolian starters crafted fresh daily',
  },
  {
    id: 'hot-mezze',
    label: 'Hot Mezze & Salads',
    subtitle: 'Crisp pastries, seasonal garden herbs, and warm signature plates',
  },
  {
    id: 'grills',
    label: 'Charcoal Grills',
    subtitle: 'Prime meats and skewers seared over natural oak and olive charcoal',
  },
  {
    id: 'international',
    label: 'International Mains',
    subtitle: 'Global culinary craftsmanship paired with Eastern aromatics',
  },
  {
    id: 'desserts',
    label: 'Desserts & Beverages',
    subtitle: 'Handcrafted Levantine sweets, coffee, and zero-proof elixirs',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast & Bakery
  {
    id: 'b1',
    category: 'breakfast',
    name: 'Hawana Morning Spread',
    description:
      'Whipped mountain labneh, wild thyme olive oil, aged halloumi, organic honeycomb, marinated olives, and warm stone-baked bread.',
    calories: '640 kcal',
    price: '95 SAR',
    dietary: 'Vegetarian',
    image: IMAGES.mezzeFeast,
  },
  {
    id: 'b2',
    category: 'breakfast',
    name: 'Anatolian Menemen & Sujuk',
    description:
      'Slow-simmered heirloom tomatoes, sweet Anatolian peppers, farm eggs, and spiced beef sujuk finished with chili butter.',
    calories: '510 kcal',
    price: '68 SAR',
  },
  {
    id: 'b3',
    category: 'breakfast',
    name: 'Zaatar & Akkawi Stone Manakish',
    description:
      'Crisp stone-baked flatbread topped with wild Lebanese zaatar, melted Akkawi cheese, and toasted sesame.',
    calories: '430 kcal',
    price: '44 SAR',
    dietary: 'Vegetarian',
  },
  {
    id: 'b4',
    category: 'breakfast',
    name: 'Foul Moudamas Beiruty',
    description:
      'Slow-cooked fava beans dressed with fresh lemon juice, garlic, chopped parsley, tomato, and extra virgin olive oil.',
    calories: '380 kcal',
    price: '42 SAR',
    dietary: 'Vegan',
  },

  // Cold Mezze
  {
    id: 'cm1',
    category: 'cold-mezze',
    name: 'Hawana Signature Hummus',
    description:
      'Velvety chickpea puree whipped with artisanal tahini, toasted pine nuts, and cold-pressed olive oil.',
    calories: '340 kcal',
    price: '46 SAR',
    dietary: 'Vegan',
    image: IMAGES.mezzeFeast,
  },
  {
    id: 'cm2',
    category: 'cold-mezze',
    name: 'Hummus Beiruty',
    description:
      'Classic Beirut-style hummus folded with finely chopped parsley, mild green chili, and crisp garlic.',
    calories: '320 kcal',
    price: '44 SAR',
    dietary: 'Vegan',
  },
  {
    id: 'cm3',
    category: 'cold-mezze',
    name: 'Smoked Black Truffle Mutabbal',
    description:
      'Char-grilled eggplant blended with tahini, pomegranate jewels, and shaved winter black truffle.',
    calories: '310 kcal',
    price: '58 SAR',
    dietary: 'Vegetarian',
  },
  {
    id: 'cm4',
    category: 'cold-mezze',
    name: 'Stuffed Vine Leaves (Warak Enab)',
    description:
      'Hand-rolled tender grape leaves filled with aromatic rice, tomato, mint, and aged pomegranate molasses.',
    calories: '280 kcal',
    price: '48 SAR',
    dietary: 'Vegan',
  },

  // Hot Mezze & Salads
  {
    id: 'hm1',
    category: 'hot-mezze',
    name: 'Crisp Lamb & Pine Nut Kibbeh',
    description:
      'Golden bulgur shells stuffed with spiced minced lamb, caramelized onions, and roasted pine nuts.',
    calories: '460 kcal',
    price: '62 SAR',
    image: IMAGES.mezzeFeast,
  },
  {
    id: 'hm2',
    category: 'hot-mezze',
    name: 'Grilled Halloumi & Roasted Fig',
    description:
      'Seared Cypriot halloumi glazed with wildflower honey, caramelized black figs, and crushed pistachio.',
    calories: '410 kcal',
    price: '56 SAR',
    dietary: 'Vegetarian',
  },
  {
    id: 'hm3',
    category: 'hot-mezze',
    name: 'Hawana Orchard Fattoush',
    description:
      'Crisp garden greens, heirloom radish, purslane, sumac-toasted pita shards, and pomegranate vinaigrette.',
    calories: '260 kcal',
    price: '48 SAR',
    dietary: 'Vegan',
  },
  {
    id: 'hm4',
    category: 'hot-mezze',
    name: 'Classic Lebanese Tabbouleh',
    description:
      'Finely hand-cut flat-leaf parsley, ripe vine tomatoes, fresh mint, fine bulgur, and lemon dressing.',
    calories: '210 kcal',
    price: '46 SAR',
    dietary: 'Vegan',
  },

  // Charcoal Grills
  {
    id: 'g1',
    category: 'grills',
    name: 'Royal Turkish Iskender Kebab',
    description:
      'Thinly sliced wood-roasted tenderloin over warm pita cubes, rich tomato sauce, cultured yogurt, and browned butter.',
    calories: '820 kcal',
    price: '148 SAR',
    image: IMAGES.charcoalGrills,
  },
  {
    id: 'g2',
    category: 'grills',
    name: 'Wagyu Adana & Pistachio Skewers',
    description:
      'Hand-minced Wagyu beef seasoned with Urfa pepper and Gaziantep pistachio, charcoal-grilled with charred tomatoes.',
    calories: '760 kcal',
    price: '165 SAR',
    image: IMAGES.charcoalGrills,
  },
  {
    id: 'g3',
    category: 'grills',
    name: 'Lebanese Shish Taouk',
    description:
      'Marinated chicken skewers grilled over white oak coals, served with whipped garlic sauce and grilled vegetables.',
    calories: '610 kcal',
    price: '118 SAR',
  },
  {
    id: 'g4',
    category: 'grills',
    name: 'Hawana Grand Mixed Grill',
    description:
      'Curated platter of lamb chops, Adana kebab, shish taouk, and beef fillet skewers for sharing.',
    calories: '1120 kcal',
    price: '245 SAR',
  },

  // International Mains
  {
    id: 'i1',
    category: 'international',
    name: 'Charred Wagyu Tenderloin & Sumac Jus',
    description:
      '250g prime tenderloin seared over olive-wood embers with truffle pomme puree and sumac reduction.',
    calories: '790 kcal',
    price: '260 SAR',
    image: IMAGES.charcoalGrills,
  },
  {
    id: 'i2',
    category: 'international',
    name: 'Olive-Wood Glazed Lamb Cutlets',
    description:
      'Herb-crusted prime rack cutlets served over smoky eggplant silk and caramelized shallots.',
    calories: '680 kcal',
    price: '195 SAR',
  },
  {
    id: 'i3',
    category: 'international',
    name: 'Wild Turbot in Fig Leaf',
    description:
      'Line-caught turbot roasted over white oak embers with saffron beurre blanc and coastal sea fennel.',
    calories: '540 kcal',
    price: '195 SAR',
    dietary: 'Gluten-Free',
  },
  {
    id: 'i4',
    category: 'international',
    name: 'Saffron & Black Truffle Risotto',
    description:
      'Aged Carnaroli rice slow-simmered in aromatic stock, Persian saffron threads, and shaved winter truffle.',
    calories: '590 kcal',
    price: '155 SAR',
    dietary: 'Vegetarian',
  },

  // Desserts & Beverages
  {
    id: 'd1',
    category: 'desserts',
    name: 'Hawana Pistachio Kunafa',
    description:
      'Crisp golden kataifi pastry baked to order with warm Akkawi cheese, orange blossom syrup, and crushed Gaziantep pistachios.',
    calories: '560 kcal',
    price: '76 SAR',
    dietary: 'Vegetarian',
    image: IMAGES.kunafaLounge,
  },
  {
    id: 'd2',
    category: 'desserts',
    name: 'Lebanese Cardamom Coffee & Baklava',
    description:
      'Slow-brewed traditional coffee served alongside crisp layered walnut and pistachio baklava.',
    calories: '240 kcal',
    price: '48 SAR',
    image: IMAGES.kunafaLounge,
  },
  {
    id: 'd3',
    category: 'desserts',
    name: 'Saffron & Rose Iced Elixir',
    description:
      'Zero-proof distilled botanical infusion, Persian saffron nectar, bergamot mist, and fresh garden mint.',
    calories: '95 kcal',
    price: '54 SAR',
    dietary: 'Zero-Proof',
  },
  {
    id: 'd4',
    category: 'desserts',
    name: 'Ashta & Honey Katayef',
    description:
      'Delicate folded pancakes filled with house-churned clotted cream, rose petals, and wild blossom honey.',
    calories: '420 kcal',
    price: '64 SAR',
    dietary: 'Vegetarian',
  },
];

export const CATERING_PACKAGES = [
  {
    id: 'royal-majlis',
    title: 'Private Gatherings & Majlis',
    subtitle: '15 – 40 Guests · Full Table Service',
    description:
      'Bring Hawana’s complete Turkish, Lebanese, and international dining table directly to your private residence or majlis with dedicated servers.',
  },
  {
    id: 'corporate-gala',
    title: 'Corporate & Diplomatic Banquets',
    subtitle: '40 – 250 Guests · Live Grill Stations',
    description:
      'Seamless hospitality for executive luncheons, diplomatic dinners, and galas in Riyadh featuring live charcoal grill chefs and mezze displays.',
  },
  {
    id: 'bespoke-celebrations',
    title: 'Weddings & Milestone Celebrations',
    subtitle: 'Custom Multi-Course Tasting Menus',
    description:
      'Collaborate directly with our international culinary directors to tailor custom tasting courses, artisanal sweets, and lounge beverage bars.',
  },
];
