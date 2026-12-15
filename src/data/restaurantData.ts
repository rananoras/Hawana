export type Language = 'ar' | 'en';

export interface SignatureEssence {
  id: string;
  index: string;
  title: Record<Language, string>;
  character: Record<Language, string>;
  evocation: Record<Language, string>;
  description: Record<Language, string>;
  pyramid: {
    top: Record<Language, string>;
    heart: Record<Language, string>;
    base: Record<Language, string>;
  };
  pairing: Record<Language, string>;
  price: string;
  image: string;
  ambientGlow: string;
}

export interface DiningSpace {
  id: string;
  index: string;
  title: Record<Language, string>;
  moment: Record<Language, string>;
  description: Record<Language, string>;
  capacity: Record<Language, string>;
  image: string;
}

export interface MenuItem {
  id: string;
  courseNumber: string;
  category: 'earth' | 'hearth' | 'elixir' | 'sweet';
  name: Record<Language, string>;
  description: Record<Language, string>;
  dietary: Record<Language, string>;
  price: string;
  image?: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_botanical_dining_1797313864666.jpg',
  wildFig: '/src/assets/images/dish_wild_fig_ember_1797313864740.jpg',
  smokedTruffle: '/src/assets/images/dish_smoked_truffle_1797313865323.jpg',
  saffronNectar: '/src/assets/images/dish_saffron_nectar_1797313865110.jpg',
  elixirBar: '/src/assets/images/cocktail_elixir_bar_1797313868631.jpg',
};

export const SIGNATURE_ESSENCES: SignatureEssence[] = [
  {
    id: 'wild-fig',
    index: '01',
    title: {
      ar: 'تين برّي وجمر الأرز',
      en: 'Wild Fig & Ember',
    },
    character: {
      ar: 'دافئ · مدخّن · عميق',
      en: 'Warm · Smoked · Deep',
    },
    evocation: {
      ar: 'يستحضر لحظة الغروب في بستان قديم يعبق بخشب الزيتون المحترق والتين الأسود.',
      en: 'Evokes dusk inside an ancient orchard wrapped in olive-wood smoke and black fig.',
    },
    description: {
      ar: 'صدر بط معتّق مشوي ببطء على جمر خشب الزيتون، مغلّف بخلاصة التين المكرمل وإكليل الجبل المدخّن.',
      en: 'Slow-roasted dry-aged duck over olive wood embers, glazed with caramelized black fig and charred rosemary.',
    },
    pyramid: {
      top: { ar: 'إكليل الجبل المشوي · ملح البحر', en: 'Charred Rosemary · Sea Salt' },
      heart: { ar: 'تين أسود مكرمل · رمان معتّق', en: 'Caramelized Fig · Aged Pomegranate' },
      base: { ar: 'جمر خشب الزيتون · عسل الغابة', en: 'Olive Wood Ember · Forest Honey' },
    },
    pairing: {
      ar: 'إكسير الزعتر البري المدخّن',
      en: 'Solstice Smoked Thyme Elixir',
    },
    price: '$54',
    image: IMAGES.wildFig,
    ambientGlow: 'rgba(201, 158, 76, 0.14)',
  },
  {
    id: 'smoked-truffle',
    index: '02',
    title: {
      ar: 'كمأة الغابة والأرز',
      en: 'Smoked Cedar & Truffle',
    },
    character: {
      ar: 'أرضي · مخملي · نادر',
      en: 'Earthy · Velvety · Rare',
    },
    evocation: {
      ar: 'يستحضر صمت الغابات الرطبة بعد المطر وعبق الأخشاب العطرية العتيقة.',
      en: 'Evokes the quiet floor of a rain-kissed forest and aromatic cedarwood.',
    },
    description: {
      ar: 'أنيولوتي محضّرة يدوياً ومحشوة بفطر البورشيني والزعتر البري، تُقدّم في رغوة خشب الأرز وشرائح الكمأة السوداء.',
      en: 'Hand-folded agnolotti filled with wild porcini and thyme, bathed in cedar-smoked velvet foam and black truffle.',
    },
    pyramid: {
      top: { ar: 'زعتر برّي · أوراق الحماض', en: 'Wild Thyme · Garden Sorrel' },
      heart: { ar: 'فطر البورشيني · عجين طازج', en: 'Roasted Porcini · Handmade Pasta' },
      base: { ar: 'كمأة شتوية سوداء · دخان الأرز', en: 'Black Winter Truffle · Cedar Smoke' },
    },
    pairing: {
      ar: 'منقوع البرغموت والمرّ الجاف',
      en: 'Bergamot & Dry Myrrh Infusion',
    },
    price: '$48',
    image: IMAGES.smokedTruffle,
    ambientGlow: 'rgba(118, 138, 102, 0.14)',
  },
  {
    id: 'saffron-nectar',
    index: '03',
    title: {
      ar: 'زعفران ورحيق العنبر',
      en: 'Saffron & Amber Nectar',
    },
    character: {
      ar: 'مشرق · ذهبي · حسي',
      en: 'Luminous · Golden · Sensual',
    },
    evocation: {
      ar: 'يستحضر دفء الضوء الذهبي عبر زجاج الكراميل المنسوج وعبير الزعفران الفاخر.',
      en: 'Evokes golden twilight gleaming through spun amber sugar and warm saffron.',
    },
    description: {
      ar: 'كمثرى شتوية منقوعة لاثنتي عشرة ساعة في رحيق الزعفران، تحت قبة رقيقة من الكراميل المنسوج والفستق البري.',
      en: 'Twelve-hour saffron-poached pear beneath a delicate spun caramel dome and roasted wild pistachio crumble.',
    },
    pyramid: {
      top: { ar: 'خيوط الزعفران · نعناع برّي', en: 'Saffron Threads · Wild Mint' },
      heart: { ar: 'كمثرى البستان · رحيق العسل', en: 'Orchard Pear · Warm Honey' },
      base: { ar: 'كراميل العنبر · فستق محمّص', en: 'Amber Caramel · Roasted Pistachio' },
    },
    pairing: {
      ar: 'شاي الهيل بالعسل أو باسيتو متأخر',
      en: 'Cardamom Honey Tea or Late Passito',
    },
    price: '$32',
    image: IMAGES.saffronNectar,
    ambientGlow: 'rgba(226, 194, 125, 0.16)',
  },
];

export const DINING_SPACES: DiningSpace[] = [
  {
    id: 'conservatory',
    index: '01',
    title: {
      ar: 'الحديقة الليلية المغطاة',
      en: 'The Nocturnal Conservatory',
    },
    moment: {
      ar: 'تنبض بالحياة عند الغسق',
      en: 'Comes alive at dusk',
    },
    description: {
      ar: 'طاولات حجرية محاطة بأشجار الزيتون والسرخس المضاءة درامياً، حيث يمتزج ضوء الشموع مع نسيم النباتات.',
      en: 'Dark travertine tables nestled beneath backlit palms and olive trees, bathed in warm candlelight.',
    },
    capacity: {
      ar: '2 – 6 ضيوف · إطلالة نباتية كاملة',
      en: '2 – 6 Guests · Full Canopy View',
    },
    image: IMAGES.hero,
  },
  {
    id: 'hearth-counter',
    index: '02',
    title: {
      ar: 'مقابل الموقد المفتوح',
      en: 'The Open-Hearth Counter',
    },
    moment: {
      ar: 'قلب النار والحركة الحيّة',
      en: 'Theatre of living embers',
    },
    description: {
      ar: 'مقاعد مباشرة أمام المطبخ المفتوح لمتابعة تحضير الأطباق على الجمر وتقطير المستخلصات أمامك.',
      en: 'Front-row counter seating facing the stone hearth, watching each dish glazed over glowing olive coals.',
    },
    capacity: {
      ar: '1 – 4 ضيوف · تجربة الشيف المباشرة',
      en: '1 – 4 Guests · Chef Interaction',
    },
    image: IMAGES.elixirBar,
  },
  {
    id: 'obsidian-cellar',
    index: '03',
    title: {
      ar: 'المقصورة الحجرية الخاصة',
      en: 'The Private Obsidian Vault',
    },
    moment: {
      ar: 'للسهرات الحميمة والخاصة',
      en: 'For unhurried private gatherings',
    },
    description: {
      ar: 'مساحة معزولة ذات جدران من البازلت الأسود، مصممة للعشاء الخاص والاحتفالات الهادئة مع خدمة سوميلييه مخصصة.',
      en: 'An intimate basalt-walled alcove reserved for private tasting dinners with dedicated sommelier service.',
    },
    capacity: {
      ar: '6 – 12 ضيفاً · حجز خاص مسبق',
      en: '6 – 12 Guests · Private Service',
    },
    image: IMAGES.wildFig,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    courseNumber: '01',
    category: 'earth',
    name: {
      ar: 'تارتار الخرشوف المشوي واللوز الأخضر',
      en: 'Charred Artichoke & Green Almond Tartare',
    },
    description: {
      ar: 'مستحلب زيت الزيتون البكر، كبر زهر البيلسان المخلل، ورقائق العجين المخمّر.',
      en: 'Cold-pressed olive oil emulsion, pickled elderflower capers, and crispy sourdough veil.',
    },
    dietary: { ar: 'نباتي · نيء ومشوي', en: 'Botanical · Raw & Charred' },
    price: '$28',
  },
  {
    id: 'm2',
    courseNumber: '02',
    category: 'earth',
    name: {
      ar: 'أنيولوتي الغابة مع الكمأة الشتوية السوداء',
      en: 'Forest Agnolotti with Black Winter Truffle',
    },
    description: {
      ar: 'حشوة فطر البورشيني المشوي، رغوة خشب الأرز المدخّن، وأوراق الحماض الطازجة.',
      en: 'Roasted wild porcini filling, smoked cedar foam, and garden sorrel leaves.',
    },
    dietary: { ar: 'نباتي · باستا يدوية', en: 'Vegetarian · Handmade Pasta' },
    price: '$48',
    image: IMAGES.smokedTruffle,
  },
  {
    id: 'm3',
    courseNumber: '03',
    category: 'hearth',
    name: {
      ar: 'بط مشوي على خشب الزيتون مع التين البري',
      en: 'Olive-Wood Glazed Duck & Wild Fig',
    },
    description: {
      ar: 'صدر بط معتّق مقرمش، تين أسود مكرمل، وصلصة إكليل الجبل المشوي.',
      en: 'Dry-aged breast seared crisp, caramelized black figs, and charred rosemary jus.',
    },
    dietary: { ar: 'خالٍ من الألبان · نار حطب', en: 'Dairy-Free · Hearth Fired' },
    price: '$54',
    image: IMAGES.wildFig,
  },
  {
    id: 'm4',
    courseNumber: '04',
    category: 'hearth',
    name: {
      ar: 'سمك التيربوت البري في ورق التين المخمّر',
      en: 'Wild Turbot in Fermented Fig Leaf',
    },
    description: {
      ar: 'مشوي كاملاً على جمر البلوط الأبيض، مع صلصة الزعفران والشمر البحري.',
      en: 'Roasted whole on white oak embers with saffron beurre blanc and sea fennel.',
    },
    dietary: { ar: 'خالٍ من الغلوتين · صيد ساحلي', en: 'Gluten-Free · Coastal Catch' },
    price: '$62',
  },
  {
    id: 'm5',
    courseNumber: '05',
    category: 'elixir',
    name: {
      ar: 'إكسير الزعتر البري المدخّن',
      en: 'Solstice Smoked Thyme Elixir',
    },
    description: {
      ar: 'مقطّر نباتي عطري، خلاصة الكمثرى المشوية، ولمسة دخان الزعتر البري.',
      en: 'Distilled botanical infusion, roasted pear cordial, and burning wild thyme.',
    },
    dietary: { ar: 'إكسير خاص · يتوفر خالٍ من الكحول', en: 'Signature · Zero-Proof Available' },
    price: '$24',
    image: IMAGES.elixirBar,
  },
  {
    id: 'm6',
    courseNumber: '06',
    category: 'elixir',
    name: {
      ar: 'مشروب المرّ الذهبي والبرغموت',
      en: 'Amber Myrrh & Bergamot Highball',
    },
    description: {
      ar: 'منقوع نباتي راتنجي، زيت البرغموت الصقلي، وتونيك جاف بعبق الأرز.',
      en: 'Resinous botanical infusion, Sicilian bergamot oil, and dry cedar tonic.',
    },
    dietary: { ar: 'خالٍ من الكحول · تقطير نباتي', en: 'Zero-Proof · Botanical Distillation' },
    price: '$20',
  },
  {
    id: 'm7',
    courseNumber: '07',
    category: 'sweet',
    name: {
      ar: 'كمثرى بالزعفران وقبة الكراميل الذهبي',
      en: 'Saffron Poached Pear & Amber Dome',
    },
    description: {
      ar: 'نقيع الزعفران لـ 12 ساعة، قبة سكر مكرمل رقيقة، وفتات الفستق المحمّص.',
      en: 'Twelve-hour saffron reduction, spun caramel lace, and roasted Bronte pistachio.',
    },
    dietary: { ar: 'نباتي · ختام موسمي', en: 'Vegetarian · Seasonal Finale' },
    price: '$32',
    image: IMAGES.saffronNectar,
  },
  {
    id: 'm8',
    courseNumber: '08',
    category: 'sweet',
    name: {
      ar: 'كاكاو أوبسيديان وملح البحر المدخّن',
      en: 'Obsidian Cacao & Smoked Sea Salt',
    },
    description: {
      ar: 'غاناش شوكولاتة داكنة 78%، برالين البندق المكرمل، وخلاصة الإسبريسو الدافئة.',
      en: 'Single-origin 78% ganache, hazelnut praline, and warm espresso reduction.',
    },
    dietary: { ar: 'خالٍ من الغلوتين · كاكاو معتّق', en: 'Gluten-Free · Dark Reserve' },
    price: '$29',
  },
];

export const UI_COPY = {
  ar: {
    brand: 'هوانا',
    nav: {
      story: 'الحكاية',
      essences: 'الثلاثية',
      spaces: 'الأجواء',
      concierge: 'اسأل هوانا',
      reserve: 'احجز طاولة',
    },
    hero: {
      kicker: 'فن الحضور · مطعم وحديقة تذوّق ليلية',
      title: 'هوانا',
      subtitle: 'حيث يترك أثر الطبيعة البريّة بصمته على المائدة',
      desc: 'رحلة حسّية عبر الظلال الدافئة، نار الحطب الحيّة، والمستخلصات النباتية المقطّرة في قلب ليلٍ هادئ.',
      ctaPrimary: 'اكتشف الرحلة',
      ctaSecondary: 'احجز طاولتك',
      scrollHint: 'مرّر للاستكشاف',
    },
    manifesto: {
      kicker: 'حكايتنا — فن الحضور',
      lines: [
        'لم نُخلق لنمرّ مروراً عابراً.',
        'في هوانا، نؤمن أن الطبق الحقيقي يُشبه العطر النادر:',
        'يبدأ بلمسة عشبية مشرقة، يغوص في دفء الجمر والخشب،',
        'ويترك في الذاكرة أثراً لا يزول.',
      ],
      footnote: 'قطاف موسمي يومي · طهي على جمر خشب الزيتون · تقطير نباتي خاص بالدار',
    },
    essences: {
      kicker: 'المجموعة الأساسية',
      title: 'ثلاث نكهات ليلية',
      subtitle: 'ثلاثة إبداعات متباينة في قوامها ورائحتها، مصممة لتحوّل الأمسية إلى تجربة حسية متكاملة.',
      topLabel: 'المقدمة',
      heartLabel: 'القلب',
      baseLabel: 'القاعدة',
      pairingLabel: 'الإكسير المرافق',
      cta: 'احجز هذا التذوّق',
    },
    spaces: {
      kicker: 'عالم هوانا',
      title: 'مساحات تتنفس مع ساعات المساء',
      subtitle: 'لكل زاوية في هوانا إيقاعها وإضاءتها الخاصة.',
      bookSpace: 'احجز في هذه المساحة',
    },
    icon: {
      kicker: 'أيقونة هوانا',
      title: 'مائدة التذوّق الكبرى · سبعة فصول',
      subtitle:
        'تُحضّر حسب الطلب لعدد محدود من الضيوف كل ليلة. رحلة متدرّجة من سبعة أطباق وإكسيرات نباتية مقطّرة تحتفي بالطبيعة الخالصة.',
      priceLabel: 'للشخص الواحد · يشمل مرافقة الإكسير',
      priceValue: '$145',
      ctaMenu: 'استعرض قائمة التذوّق الكاملة',
      ctaReserve: 'احجز المائدة الكبرى',
    },
    menu: {
      kicker: 'القائمة الموسمية',
      title: 'قائمة الخريف والشتاء',
      filters: {
        all: 'الكل',
        earth: 'الأرض والغابة',
        hearth: 'الموقد والجمر',
        elixir: 'الإكسيرات',
        sweet: 'الحلويات',
      },
    },
    concierge: {
      kicker: 'مستشار المذاق التفاعلي',
      title: 'اسأل مستشار هوانا',
      subtitle:
        'أخبرنا كيف تتخيل أمسيتك أو النكهات التي تستهويك، وسنقترح عليك الطبق والإكسير الأنسب لمزاجك.',
      placeholder: 'مثال: أمسية دافئة على ضوء الشموع مع نكهات مدخنة أو لمسة زعفران...',
      submit: 'اقترح لي',
      quickPrompts: [
        'أمسية دافئة ونكهات مدخنة عميقة',
        'نكهات غابات وكمأة ومذاق مخملي',
        'ختام ذهبي بالزعفران والعسل',
      ],
      resultLabel: 'توصية هوانا المخصصة لك',
      bookResult: 'احجز هذه التوصية',
    },
    reservation: {
      title: 'حجز طاولة في هوانا',
      subtitle: 'نستقبلكم من الثلاثاء إلى الأحد · 18:30 – 23:30',
      guests: 'عدد الضيوف',
      date: 'التاريخ',
      time: 'وقت الجلوس',
      room: 'اختيار المساحة',
      rooms: ['الحديقة الليلية المغطاة', 'مقابل الموقد المفتوح', 'المقصورة الحجرية الخاصة'],
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      notes: 'ملاحظات أو طلب خاص (اختياري)',
      submit: 'تأكيد الحجز',
      confirmedTitle: 'تم تأكيد طاولتك في هوانا',
      confirmedCode: 'مرجع الحجز',
      confirmedMessage: 'يسعدنا استقبالكم في هوانا. تم حفظ جميع تفاصيل أمسيتكم.',
      done: 'إغلاق',
      modify: 'تعديل الحجز',
    },
    footer: {
      tagline: 'هوانا — فن الطهي النباتي والمائدة الليلية',
      address: 'حي الفنون، شارع الحدائق 18',
      hours: 'الثلاثاء – الأحد · 18:30 – 23:30',
      contact: 'concierge@hawana-dining.com · +966 50 842 1900',
      copyright: '© 2026 مطعم هوانا. جميع الحقوق محفوظة.',
    },
  },
  en: {
    brand: 'HAWANA',
    nav: {
      story: 'Story',
      essences: 'Trio',
      spaces: 'Spaces',
      concierge: 'Ask Hawana',
      reserve: 'Reserve Table',
    },
    hero: {
      kicker: 'The Art of Presence · Nocturnal Gastronomy',
      title: 'HAWANA',
      subtitle: 'Where untamed nature leaves its mark upon the table',
      desc: 'A nocturnal sensory journey through warm shadows, olive-wood embers, and house-distilled botanical elixirs.',
      ctaPrimary: 'Explore the Journey',
      ctaSecondary: 'Reserve a Table',
      scrollHint: 'Scroll to discover',
    },
    manifesto: {
      kicker: 'Our Story — The Art of Presence',
      lines: [
        'We were never meant to pass unnoticed.',
        'At Hawana, a dish unfolds like a rare fragrance:',
        'opening with luminous wild herbs, deepening into wood-fired embers,',
        'and lingering long after the evening fades.',
      ],
      footnote: 'Daily Wild Foraging · Olive-Wood Open Hearth · House Botanical Distillation',
    },
    essences: {
      kicker: 'Core Collection',
      title: 'Three Nocturnal Expressions',
      subtitle: 'Three contrasting culinary essences crafted to transform your evening into an intimate sensory ritual.',
      topLabel: 'Top Notes',
      heartLabel: 'Heart',
      baseLabel: 'Base',
      pairingLabel: 'Elixir Pairing',
      cta: 'Reserve This Tasting',
    },
    spaces: {
      kicker: 'The World of Hawana',
      title: 'Spaces That Breathe With the Night',
      subtitle: 'Each room reveals a distinct atmosphere as evening deepens.',
      bookSpace: 'Reserve This Space',
    },
    icon: {
      kicker: 'Hawana Icon',
      title: 'The Grand Seven-Chapter Tasting',
      subtitle:
        'Prepared to order for a select number of tables each evening. Seven progressive courses paired with smoked botanical infusions.',
      priceLabel: 'Per Guest · Includes Elixir Progression',
      priceValue: '$145',
      ctaMenu: 'View Full Tasting Menu',
      ctaReserve: 'Reserve Grand Tasting',
    },
    menu: {
      kicker: 'Seasonal Carte',
      title: 'Autumn & Winter Menu',
      filters: {
        all: 'All',
        earth: 'Earth & Canopy',
        hearth: 'Hearth & Ember',
        elixir: 'Elixirs',
        sweet: 'Sweet Alchemy',
      },
    },
    concierge: {
      kicker: 'Interactive Flavor Concierge',
      title: 'Ask Hawana Concierge',
      subtitle:
        'Describe the atmosphere you seek or the flavors you are drawn to, and receive a tailored dish and elixir recommendation.',
      placeholder: 'e.g. A candlelit evening with wood smoke, dark fruit, or warm saffron...',
      submit: 'Compose Pairing',
      quickPrompts: [
        'Warm candlelit mood with deep wood smoke',
        'Forest truffle and velvety earth notes',
        'Golden saffron, honey, and delicate spice',
      ],
      resultLabel: 'Your Bespoke Hawana Recommendation',
      bookResult: 'Reserve This Pairing',
    },
    reservation: {
      title: 'Reserve Your Table at Hawana',
      subtitle: 'Open Tuesday – Sunday · 18:30 – 23:30',
      guests: 'Guests',
      date: 'Date',
      time: 'Seating Time',
      room: 'Select Space',
      rooms: ['The Nocturnal Conservatory', 'The Open-Hearth Counter', 'The Private Obsidian Vault'],
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      notes: 'Dietary Notes or Occasion (Optional)',
      submit: 'Confirm Reservation',
      confirmedTitle: 'Table Confirmed at Hawana',
      confirmedCode: 'Reference',
      confirmedMessage: 'We await your arrival beneath the canopy. Your evening has been reserved.',
      done: 'Close',
      modify: 'Modify Booking',
    },
    footer: {
      tagline: 'HAWANA — Botanical Gastronomy & Nocturnal Dining',
      address: 'Arts Quarter, 18 Al-Hadaeq Street',
      hours: 'Tuesday – Sunday · 18:30 – 23:30',
      contact: 'concierge@hawana-dining.com · +966 50 842 1900',
      copyright: '© 2026 HAWANA Restaurant. All rights reserved.',
    },
  },
};
