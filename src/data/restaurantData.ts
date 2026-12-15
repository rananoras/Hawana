export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/%D9%87%D9%88%D8%A7%D9%86%D8%A7%E2%80%AD/@24.6516621,46.595407,15z/data=!4m6!3m5!1s0x3e2f1f7545eff479:0xb778da1f954577c1!8m2!3d24.65296!4d46.5901759!16s%2Fg%2F11ls35_y8g?entry=ttu';

export const IMAGES = {
  hero: '/src/assets/images/hero_botanical_dining_1797313864666.jpg',
  wildFig: '/src/assets/images/dish_wild_fig_ember_1797313864740.jpg',
  smokedTruffle: '/src/assets/images/dish_smoked_truffle_1797313865323.jpg',
  saffronNectar: '/src/assets/images/dish_saffron_nectar_1797313865110.jpg',
  elixirBar: '/src/assets/images/cocktail_elixir_bar_1797313868631.jpg',
};

export interface SignaturePlate {
  id: string;
  romanIndex: string;
  title: string;
  origin: string;
  description: string;
  notes: string[];
  price: string;
  calories: string;
  image: string;
}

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
    subtitle: 'Served daily until 12:30 PM · Wood-fired stone oven',
  },
  {
    id: 'cold-mezze',
    label: 'Cold Mezze',
    subtitle: 'Heritage Lebanese & Anatolian starters',
  },
  {
    id: 'hot-mezze',
    label: 'Hot Mezze & Salads',
    subtitle: 'Crisp pastries, garden herbs, and warm plates',
  },
  {
    id: 'grills',
    label: 'Turkish & Levantine Grills',
    subtitle: 'Charcoal-seared meats over oak and olive embers',
  },
  {
    id: 'international',
    label: 'International Mains',
    subtitle: 'Global technique meets Eastern aromatics',
  },
  {
    id: 'desserts',
    label: 'Desserts & Lounge',
    subtitle: 'Handcrafted sweets, coffee, and zero-proof elixirs',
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
  },
  {
    id: 'b2',
    category: 'breakfast',
    name: 'Anatolian Menemen & Sujuk',
    description:
      'Slow-simmered heirloom tomatoes, sweet Anatolian peppers, organic eggs, and spiced beef sujuk finished with Aleppo chili butter.',
    calories: '510 kcal',
    price: '68 SAR',
  },
  {
    id: 'b3',
    category: 'breakfast',
    name: 'Zaatar & Akkawi Stone Manakish',
    description:
      'Crisp artisan flatbread brushed with wild Lebanese zaatar, melted Akkawi cheese, and roasted sesame.',
    calories: '430 kcal',
    price: '44 SAR',
    dietary: 'Vegetarian',
  },
  {
    id: 'b4',
    category: 'breakfast',
    name: 'Foul Moudamas Beiruty',
    description:
      'Simmered fava beans dressed with cold-pressed lemon juice, garlic, fresh parsley, and extra virgin olive oil.',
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
  },
  {
    id: 'cm2',
    category: 'cold-mezze',
    name: 'Hummus Beiruty',
    description:
      'Classic Beirut-style hummus folded with finely chopped parsley, mild green chili, and garlic.',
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
      'Crisp garden greens, heirloom radish, purslane, sumac-toasted pita shards, and aged pomegranate vinaigrette.',
    calories: '260 kcal',
    price: '48 SAR',
    dietary: 'Vegan',
  },
  {
    id: 'hm4',
    category: 'hot-mezze',
    name: 'Classic Lebanese Tabbouleh',
    description:
      'Finely hand-cut flat-leaf parsley, ripe vine tomatoes, mint, fine bulgur, and fresh lemon dressing.',
    calories: '210 kcal',
    price: '46 SAR',
    dietary: 'Vegan',
  },

  // Turkish & Levantine Grills
  {
    id: 'g1',
    category: 'grills',
    name: 'Royal Turkish Iskender Kebab',
    description:
      'Thinly sliced wood-roasted tenderloin layered over warm pita cubes, San Marzano tomato sauce, cultured yogurt, and browned butter.',
    calories: '820 kcal',
    price: '148 SAR',
  },
  {
    id: 'g2',
    category: 'grills',
    name: 'Wagyu Adana & Pistachio Skewers',
    description:
      'Hand-minced Wagyu beef infused with Urfa pepper and Gaziantep pistachio, charcoal-grilled with charred tomatoes.',
    calories: '760 kcal',
    price: '165 SAR',
  },
  {
    id: 'g3',
    category: 'grills',
    name: 'Lebanese Shish Taouk',
    description:
      'Marinated free-range chicken breast grilled over white oak coals, served with whipped toum and grilled vegetables.',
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
    name: 'Olive-Wood Glazed Duck & Wild Fig',
    description:
      'Slow-roasted dry-aged duck breast over olive wood embers, glazed with caramelized black figs and charred rosemary jus.',
    calories: '680 kcal',
    price: '175 SAR',
    image: IMAGES.wildFig,
  },
  {
    id: 'i2',
    category: 'international',
    name: 'Forest Agnolotti with Black Truffle',
    description:
      'Hand-folded pasta filled with roasted wild porcini and thyme, bathed in smoked cedar velvet foam and shaved black truffle.',
    calories: '590 kcal',
    price: '155 SAR',
    dietary: 'Vegetarian',
    image: IMAGES.smokedTruffle,
  },
  {
    id: 'i3',
    category: 'international',
    name: 'Wild Turbot in Fermented Fig Leaf',
    description:
      'Line-caught turbot roasted over white oak coals with saffron beurre blanc and coastal sea fennel.',
    calories: '540 kcal',
    price: '195 SAR',
    dietary: 'Gluten-Free',
  },
  {
    id: 'i4',
    category: 'international',
    name: 'Charred Wagyu Tenderloin & Sumac Jus',
    description:
      '250g prime tenderloin seared over glowing embers, accompanied by truffle pomme puree and sumac bone reduction.',
    calories: '790 kcal',
    price: '260 SAR',
  },

  // Desserts & Lounge
  {
    id: 'd1',
    category: 'desserts',
    name: 'Saffron Poached Pear & Amber Dome',
    description:
      'Twelve-hour saffron reduction pear beneath a hand-spun amber caramel dome and roasted Bronte pistachio crumble.',
    calories: '420 kcal',
    price: '84 SAR',
    dietary: 'Vegetarian',
    image: IMAGES.saffronNectar,
  },
  {
    id: 'd2',
    category: 'desserts',
    name: 'Hawana Pistachio Kunafa',
    description:
      'Crisp golden kataifi pastry layered with warm Akkawi cheese, orange blossom syrup, and crushed Gaziantep pistachios.',
    calories: '560 kcal',
    price: '76 SAR',
    dietary: 'Vegetarian',
  },
  {
    id: 'd3',
    category: 'desserts',
    name: 'Solstice Smoked Thyme Elixir',
    description:
      'Zero-proof distilled botanical infusion, roasted pear cordial, bergamot mist, and burning wild thyme.',
    calories: '95 kcal',
    price: '54 SAR',
    dietary: 'Zero-Proof Signature',
    image: IMAGES.elixirBar,
  },
  {
    id: 'd4',
    category: 'desserts',
    name: 'Turkish Cardamom Coffee & Baklava',
    description:
      'Traditional slow-brewed copper-pot coffee paired with two crisp layered walnut and pistachio baklava pieces.',
    calories: '240 kcal',
    price: '48 SAR',
  },
];

export const SIGNATURE_PLATES: SignaturePlate[] = [
  {
    id: 'wild-fig',
    romanIndex: 'I / III',
    title: 'Olive-Wood Duck & Wild Fig',
    origin: 'Turkish & International Hearth',
    description:
      'A study in open-fire elegance: crisp dry-aged duck glazed in black fig molasses with charred garden rosemary.',
    notes: ['olive wood smoke', 'caramelized fig', 'charred rosemary'],
    price: '175 SAR',
    calories: '680 kcal',
    image: IMAGES.wildFig,
  },
  {
    id: 'saffron-nectar',
    romanIndex: 'II / III',
    title: 'Saffron Pear & Amber Dome',
    origin: 'Levantine Sweet Alchemy',
    description:
      'Twelve-hour saffron-infused orchard pear veiled beneath hand-spun caramel lace and roasted green pistachios.',
    notes: ['saffron threads', 'spun amber sugar', 'wild pistachio'],
    price: '84 SAR',
    calories: '420 kcal',
    image: IMAGES.saffronNectar,
  },
  {
    id: 'smoked-truffle',
    romanIndex: 'III / III',
    title: 'Forest Truffle Agnolotti',
    origin: 'Global Craftsmanship',
    description:
      'Handmade pasta parcels filled with wild mushrooms, cedar-smoked velvet emulsion, and shaved winter truffle.',
    notes: ['black truffle', 'smoked cedar', 'wild porcini'],
    price: '155 SAR',
    calories: '590 kcal',
    image: IMAGES.smokedTruffle,
  },
];

export const SITE_COPY = {
  hero: {
    kicker: 'Turkish, Lebanese, And Worldwide Luxury',
    headline: 'Where Worldwide Cuisine Meets Luxury Dining',
    subcopy:
      'Levantine and international dining, presenting a masterclass in culinary refinement where heritage is honored through exquisite execution',
    primaryCta: 'Reserve a Table',
    secondaryCta: 'Explore Menu',
  },
  aboutUs: {
    kicker: 'About Us',
    heading: 'A Masterclass In Culinary Elegance',
    body: 'Hawana brings the authentic, vibrant flavors of Turkey and Lebanon to the modern dining stage. We blend exceptional international gastronomy with a luxurious, welcoming lounge atmosphere, creating an elevated dining experience where every guest is treated like royalty.',
  },
  distinction: {
    kicker: 'Culinary Distinction',
    heading: 'We Serve The Finest Secrets Of Global Cooking',
    body: 'Hawana curates an exclusive menu bridging the rich traditions of Turkish and Lebanese kitchens with global sophistication.',
    tagline: 'Where precision meets passion',
  },
  standard: {
    kicker: 'Philosophy',
    heading: 'The Hawana Standard',
    p1: 'Rooted in the storied culinary traditions of the East, Hawana offers an elevated journey of refined gastronomy.',
    p2: 'Our dedication to culinary artistry is evident in every element, from the sourcing of rare, authentic spices to the flawless presentation of each plate.',
    p3: 'By seamlessly blending time-honored heritage with contemporary luxury, our vision is to deliver an unmatched dining experience.',
  },
  signaturePlates: {
    kicker: 'Hawana’s Signature Plates',
    heading: 'Crafted with Heritage, Served with Elegance',
    body: 'Experience a menu where timeless Eastern traditions meet contemporary global gastronomy. Each plate at Hawana is a study in honoring authentic Turkish and Lebanese roots while embracing refined international techniques.',
  },
  globalExpertise: {
    kicker: 'The Kitchen',
    heading: 'Global Expertise on Every Plate',
    body: 'Led by an accomplished roster of international chefs, Hawana’s kitchen is built on world-class standards. Merging global culinary distinction with the unmistakable soul of Turkish and Lebanese dining, our chefs craft every plate with precision, poise, and quiet passion.',
  },
  experience: {
    kicker: 'Sanctuary in Saudi Arabia',
    heading: 'Our Hawana Experience',
    p1: 'Inspired by the storied culinary traditions of Turkey, Lebanon, and the world, Hawana is where timeless taste meets understated luxury.',
    p2: 'From thoughtfully sourced ingredients to masterful execution by our international chefs, we curate more than a meal, we create a sanctuary of refined warmth, bringing elevated dining and lounge culture to Saudi Arabia.',
  },
};
