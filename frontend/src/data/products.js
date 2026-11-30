/**
 * Static Product Catalogue for Vedas Ananda (No Database Required)
 * Flagship products use the uploaded images in frontend/public/images/
 */
export const PRODUCT_CATEGORIES = [
  'All',
  "Men's Vitality & Strength",
  'Detox & Immunity',
  'Skin & Hair Care',
];

export const PRODUCTS = [
  {
    id: 'ojes-supreme',
    name: 'Ojes Supreme',
    subtitle: "ओजस सुप्रीम • For Men's Vitality & Strength",
    category: "Men's Vitality & Strength",
    price: 999,
    mrp: 1299,
    packSize: '40 Capsules',
    badge: "Men's Power & Performance",
    image: '/images/ojes-supreme.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Ashwagandha', 'Safed Musli', 'Kaunch Beej', 'Gokshura', 'Black Pepper'],
    shortDescription:
      "Ayurvedic dietary supplement crafted for men's vitality and strength—supporting healthy weight gain, daily stamina, lean muscle growth, and overall wellness.",
    benefits: [
      'Supports healthy weight gain and lean muscle growth',
      'Boosts daily physical stamina, energy, and endurance',
      "Enhances men's strength, power, and active recovery",
      'Promotes overall wellness in convenient vegetarian capsules',
    ],
    dosage:
      'Take 1–2 capsules twice daily after meals with lukewarm milk or water, or as advised by an Ayurvedic wellness expert.',
    ingredientsDetail:
      'Withania somnifera (Ashwagandha Root), Chlorophytum borivilianum (Safed Musli), Mucuna pruriens (Kaunch Beej), Tribulus terrestris (Gokshura), Asparagus racemosus (Shatavari), Piper nigrum (Black Pepper extract for bioavailability).',
  },
  {
    id: 'aanand-ved-shakti-oil',
    name: 'Aanand Ved Shakti Oil',
    subtitle: 'आनंद वेद शक्ति तैल • Science of Ayurveda, Promise of Purity',
    category: "Men's Vitality & Strength",
    price: 1999,
    mrp: null,
    packSize: '20 ml Bottle',
    badge: 'Pure Herbal • External Use',
    image: '/images/aanand-ved-shakti-oil.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Ashwagandha Taila', 'Malkangni', 'Jaiphal', 'Lavang (Clove)', 'Til Taila'],
    shortDescription:
      'Pure herbal topical muscle tonic formulated specifically for men to support improved stamina, vitality, and enhanced performance through classical Taila Paka Vidhi.',
    benefits: [
      'Supports improved stamina and sustained male vitality',
      'Acts as a nourishing herbal muscle tonic for men',
      'Helps enhance performance and localized warmth & tone',
      '100% pure herbal formulation — for external use only',
    ],
    dosage:
      'For external use only. Gently massage 4–6 drops onto the target area with clean hands once or twice daily, preferably before sleep.',
    ingredientsDetail:
      'Ashwagandha (Withania somnifera), Jyotishmati (Malkangni), Jatiphala (Nutmeg), Lavanga (Clove Bud), Dalchini (Cinnamon), Shatavari, infused in cold-pressed Black Sesame Oil.',
  },
  {
    id: 'v-detox-agni',
    name: 'V-Detox Agni',
    subtitle: 'वी-डिटॉक्स अग्नि • Herbal Detox & Immunity Blend',
    category: 'Detox & Immunity',
    price: 699,
    mrp: 899,
    packSize: '250 g Jar',
    badge: 'FSSAI Certified',
    image: '/images/v-detox-agni.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Dry Ginger (Sonth)', 'Trikatu', 'Giloy', 'Neem', 'Cardamom', 'Triphala'],
    shortDescription:
      'Your path to inner wellness—a pure herbal detox and immunity blend crafted with Trikatu spices, Giloy, Neem, and Triphala to rekindle digestive fire (Agni).',
    benefits: [
      'Rekindles sluggish digestive fire (Agni) and reduces bloating',
      'Gently flushes accumulated metabolic toxins (Ama)',
      'Strengthens daily immunity with Giloy, Neem & warming spices',
      'Pure whole-herb blend prepared under FSSAI-certified standards',
    ],
    dosage:
      'Mix ½ to 1 teaspoon (3–5 g) in lukewarm water every morning on an empty stomach or 30 minutes after meals.',
    ingredientsDetail:
      'Zingiber officinale (Dry Ginger/Sonth), Piper nigrum (Black Pepper), Piper longum (Pippali), Tinospora cordifolia (Giloy), Azadirachta indica (Neem), Elettaria cardamomum (Green Cardamom), Cinnamomum verum (Cinnamon), Clove & Triphala.',
  },
  {
    id: 'vedas-chyawanprash-gold',
    name: 'Vedas Chyawanprash Gold',
    subtitle: 'अष्टवर्ग च्यवनप्राश • Immunity & Stamina Booster',
    category: 'Detox & Immunity',
    price: 849,
    mrp: 999,
    packSize: '500 g Glass Jar',
    badge: 'Classical Rasayana',
    image: '/images/product-1.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Wild Forest Amla', 'Kashmir Saffron', 'Ashwagandha', 'Giloy', 'Cardamom'],
    shortDescription:
      'Slow-simmered in pure A2 Bilona ghee and raw forest honey with 42 classical herbs to fortify family immunity and daily vitality.',
    benefits: [
      'Strengthens natural respiratory & seasonal immunity',
      'Supports sustained daily energy and physical stamina',
      'Rich in natural Vitamin C from wild-harvested Amla',
      'Gentle on digestion and suitable for all age groups',
    ],
    dosage:
      'Take 1 teaspoon (10 g) every morning on an empty stomach or with warm milk/water.',
    ingredientsDetail:
      'Emblica officinalis (Wild Amla), Crocus sativus (Saffron), Withania somnifera (Ashwagandha), Tinospora cordifolia (Giloy), Pippali, Cardamom, Cinnamon, A2 Cow Ghee, Raw Wild Honey.',
  },
  {
    id: 'kumkumadi-tailam-radiance-elixir',
    name: 'Kumkumadi Tailam Radiance Elixir',
    subtitle: 'कुंकुमादि तैलम् • Ayurvedic Facial Oil',
    category: 'Skin & Hair Care',
    price: 1299,
    mrp: 1499,
    packSize: '30 ml Dropper Bottle',
    badge: 'Youth Elixir',
    image: '/images/product-3.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Pampore Saffron', 'Red Sandalwood', 'Manjistha', 'Lotus Stamen', 'Vetiver'],
    shortDescription:
      'Authentic Ashtanga Hridaya night facial oil crafted with 26 skin-illuminating botanicals in cold-pressed sesame oil.',
    benefits: [
      'Visibly brightens dull skin and promotes even complexion',
      'Reduces appearance of dark spots and fine lines',
      'Deeply nourishes without synthetic fragrances or silicones',
      'Restores natural overnight skin barrier hydration',
    ],
    dosage:
      'Warm 3–4 drops between palms and gently massage onto damp cleansed face before bedtime.',
    ingredientsDetail:
      'Crocus sativus (Pampore Kesar), Pterocarpus santalinus (Rakta Chandan), Rubia cordifolia (Manjistha), Nelumbo nucifera (Kamal Kesar), Vetiver, Yashtimadhu, Goat Milk & Cold-Pressed Til Taila.',
  },
  {
    id: 'bhringraj-amla-kesh-tailam',
    name: 'Bhringraj & Amla Kesh Tailam',
    subtitle: 'भृंगराज केश तैलम् • Hair Fall Control & Nourishment',
    category: 'Skin & Hair Care',
    price: 599,
    mrp: 720,
    packSize: '200 ml Amber Bottle',
    badge: 'Root Therapy',
    image: '/images/product-5.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    keyHerbs: ['Bhringraj', 'Amla', 'Brahmi', 'Hibiscus', 'Neem', 'Black Sesame Oil'],
    shortDescription:
      'Traditional Kshirapaka Vidhi hair oil slow-infused in iron vessels to strengthen hair follicles, cool the scalp, and curb hair fall.',
    benefits: [
      'Reduces hair fall and strengthens roots from within',
      'Promotes thicker, lustrous, naturally dark hair growth',
      'Soothes dry, flaky scalp and relieves tension headaches',
      'Mineral oil, paraben, and artificial perfume free',
    ],
    dosage:
      'Massage gently into scalp and hair lengths 2–3 times weekly; leave overnight or at least 1 hour before washing.',
    ingredientsDetail:
      'Eclipta alba (Bhringraj), Emblica officinalis (Amla), Bacopa monnieri (Brahmi), Hibiscus rosa-sinensis, Fenugreek, Curry Leaves, Cold-Pressed Black Sesame & Coconut Oils.',
  },
];
