export interface DemoVariant {
  id: string;
  sizeMl: number;
  label: string;
  sku: string;
  pricePaise: number | null;
  mrpPaise: number | null;
  stock: number;
  stockKnown?: boolean;
  isAvailable: boolean;
  verificationStatus: 'verified' | 'provisional';
}

export interface DemoProduct {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  shortDescriptionGu: string;
  shortDescriptionHi: string;
  detailedDescription: string;
  detailedDescriptionGu: string;
  detailedDescriptionHi: string;
  primaryImage: string;
  gallery: string[];
  fragranceFamily: string;
  concentration: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  notesConfirmed: boolean;
  occasion: string[];
  season: string[];
  genderPreference: 'Unisex' | 'Masculine' | 'Feminine';
  intensity: 'Light' | 'Balanced' | 'Strong';
  longevity: string;
  projection: string;
  packagingDetails: string;
  variants: DemoVariant[];
  isFeatured: boolean;
  isBestseller: boolean;
  isPublished: boolean;
  isArchived: boolean;
  verificationStatus: 'verified' | 'provisional' | 'concept';
  isConceptImage: boolean;
  createdAt: string;
  updatedAt: string;
}

export const INITIAL_DEMO_PRODUCTS: DemoProduct[] = [
  {
    "_id": "prod_ad_special",
    "name": "AD Special",
    "slug": "ad-special",
    "shortDescription": "Cool and sweet, Ashish Dhola’s signature fragrance.",
    "shortDescriptionGu": "આશિષ ધોળાની ખાસ ઠંડી અને મીઠી સુગંધ.",
    "shortDescriptionHi": "आशीष धोला की खास ठंडी और मीठी खुशबू।",
    "detailedDescription": "Cool and sweet, Ashish Dhola’s signature fragrance.",
    "detailedDescriptionGu": "આશિષ ધોળાની ખાસ ઠંડી અને મીઠી સુગંધ.",
    "detailedDescriptionHi": "आशीष धोला की खास ठंडी और मीठी खुशबू।",
    "primaryImage": "/assets/products/ad-special/main.jpg",
    "gallery": [
      "/assets/products/ad-special/main.jpg"
    ],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Balanced",
    "longevity": "",
    "projection": "",
    "packagingDetails": "Concept packaging shown for preview. Confirm final bottle & box on WhatsApp.",
    "variants": [
      {
        "sizeMl": 60,
        "pricePaise": 69900,
        "verificationStatus": "provisional",
        "id": "ad-special-60",
        "label": "60 ml",
        "sku": "DP-AD-SPECIAL-60",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      },
      {
        "sizeMl": 100,
        "pricePaise": 99900,
        "verificationStatus": "provisional",
        "id": "ad-special-100",
        "label": "100 ml",
        "sku": "DP-AD-SPECIAL-100",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      }
    ],
    "isFeatured": true,
    "isBestseller": true,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": true,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  },
  {
    "_id": "prod_dubai_night",
    "name": "Dubai Night",
    "slug": "dubai-night",
    "shortDescription": "For busy days on the move.",
    "shortDescriptionGu": "દિવસભરની દોડધામ માટે.",
    "shortDescriptionHi": "दिनभर की भागदौड़ के लिए।",
    "detailedDescription": "For busy days on the move.",
    "detailedDescriptionGu": "દિવસભરની દોડધામ માટે.",
    "detailedDescriptionHi": "दिनभर की भागदौड़ के लिए।",
    "primaryImage": "/assets/products/dubai-night/main.jpg",
    "gallery": [
      "/assets/products/dubai-night/main.jpg"
    ],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Strong",
    "longevity": "",
    "projection": "",
    "packagingDetails": "Concept packaging shown for preview. Confirm final bottle & box on WhatsApp.",
    "variants": [
      {
        "sizeMl": 60,
        "pricePaise": 79900,
        "verificationStatus": "provisional",
        "id": "dubai-night-60",
        "label": "60 ml",
        "sku": "DP-DUBAI-NIGHT-60",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      },
      {
        "sizeMl": 100,
        "pricePaise": 119900,
        "verificationStatus": "provisional",
        "id": "dubai-night-100",
        "label": "100 ml",
        "sku": "DP-DUBAI-NIGHT-100",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      }
    ],
    "isFeatured": true,
    "isBestseller": false,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": true,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  },
  {
    "_id": "prod_imagination",
    "name": "Imagination",
    "slug": "imagination",
    "shortDescription": "Refined everyday wear from Dada Perfume, Surat. Check live stock, bottle sizes, and INR pricing on WhatsApp.",
    "shortDescriptionGu": "રોજિંદા ઉપયોગ માટે દાદા પરફ્યુમની પસંદગી. સ્ટોક, બોટલ સાઇઝ અને ભાવ માટે WhatsApp પર પૂછો.",
    "shortDescriptionHi": "रोजमर्रा के लिए दादा परफ्यूम की खास पसंद। स्टॉक, बोतल साइज और कीमत के लिए WhatsApp पर पूछें।",
    "detailedDescription": "Ask our Surat team for available sizes and pricing.",
    "detailedDescriptionGu": "Imagination સુરતના દાદા પરફ્યુમ કલેક્શનમાં ઉપલબ્ધ છે. બોટલની સાઇઝ, ભાવ અને તમારા પિનકોડ પર કુરિયર ડિલિવરી માટે WhatsApp પર પૂછો.",
    "detailedDescriptionHi": "Imagination सूरत के दादा परफ्यूम कैटलॉग में शामिल है। बोतल साइज, कीमत और अपने पिन कोड पर कूरियर डिलीवरी की पुष्टि WhatsApp पर करें।",
    "primaryImage": "/assets/products/imagination/main.jpg",
    "gallery": [
      "/assets/products/imagination/main.jpg"
    ],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Balanced",
    "longevity": "",
    "projection": "",
    "packagingDetails": "Concept packaging shown for preview. Confirm final bottle & box on WhatsApp.",
    "variants": [
      {
        "id": "var_im_ask",
        "sizeMl": 100,
        "label": "",
        "sku": "DP-IM-REQ",
        "pricePaise": null,
        "mrpPaise": null,
        "stock": 0,
        "isAvailable": true,
        "verificationStatus": "provisional",
        "stockKnown": false
      }
    ],
    "isFeatured": true,
    "isBestseller": false,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": true,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  },
  {
    "_id": "prod_arabic",
    "name": "Arabic",
    "slug": "arabic",
    "shortDescription": "A cool fragrance for parties and celebrations.",
    "shortDescriptionGu": "પાર્ટી અને પ્રસંગો માટે ઠંડી સુગંધ.",
    "shortDescriptionHi": "पार्टी और समारोह के लिए ठंडी खुशबू।",
    "detailedDescription": "A cool fragrance for parties and celebrations.",
    "detailedDescriptionGu": "પાર્ટી અને પ્રસંગો માટે ઠંડી સુગંધ.",
    "detailedDescriptionHi": "पार्टी और समारोह के लिए ठंडी खुशबू।",
    "primaryImage": "/assets/wordmark.svg",
    "gallery": [],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Balanced",
    "longevity": "",
    "projection": "",
    "packagingDetails": "",
    "variants": [
      {
        "sizeMl": 60,
        "pricePaise": 79900,
        "verificationStatus": "provisional",
        "id": "arabic-60",
        "label": "60 ml",
        "sku": "DP-ARABIC-60",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      },
      {
        "sizeMl": 100,
        "pricePaise": 119900,
        "verificationStatus": "provisional",
        "id": "arabic-100",
        "label": "100 ml",
        "sku": "DP-ARABIC-100",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      }
    ],
    "isFeatured": false,
    "isBestseller": false,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": false,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  },
  {
    "_id": "prod_cool_mind",
    "name": "Cool Mind",
    "slug": "cool-mind",
    "shortDescription": "A cool scent for the office.",
    "shortDescriptionGu": "ઓફિસ માટે ઠંડી સુગંધ.",
    "shortDescriptionHi": "ऑफिस के लिए ठंडी खुशबू।",
    "detailedDescription": "A cool scent for the office.",
    "detailedDescriptionGu": "ઓફિસ માટે ઠંડી સુગંધ.",
    "detailedDescriptionHi": "ऑफिस के लिए ठंडी खुशबू।",
    "primaryImage": "/assets/wordmark.svg",
    "gallery": [],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Balanced",
    "longevity": "",
    "projection": "",
    "packagingDetails": "",
    "variants": [
      {
        "sizeMl": 60,
        "pricePaise": 79900,
        "verificationStatus": "provisional",
        "id": "cool-mind-60",
        "label": "60 ml",
        "sku": "DP-COOL-MIND-60",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      },
      {
        "sizeMl": 100,
        "pricePaise": 119900,
        "verificationStatus": "provisional",
        "id": "cool-mind-100",
        "label": "100 ml",
        "sku": "DP-COOL-MIND-100",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      }
    ],
    "isFeatured": false,
    "isBestseller": false,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": false,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  },
  {
    "_id": "prod_dada_musk_rizali",
    "name": "Dada Musk Rizali",
    "slug": "dada-musk-rizali",
    "shortDescription": "A light scent for warm, active days.",
    "shortDescriptionGu": "ગરમ દિવસો માટે હળવી સુગંધ.",
    "shortDescriptionHi": "गर्म दिनों के लिए हल्की खुशबू।",
    "detailedDescription": "A light scent for warm, active days.",
    "detailedDescriptionGu": "ગરમ દિવસો માટે હળવી સુગંધ.",
    "detailedDescriptionHi": "गर्म दिनों के लिए हल्की खुशबू।",
    "primaryImage": "/assets/wordmark.svg",
    "gallery": [],
    "fragranceFamily": "",
    "concentration": "",
    "topNotes": [],
    "heartNotes": [],
    "baseNotes": [],
    "notesConfirmed": false,
    "occasion": [],
    "season": [],
    "genderPreference": "Unisex",
    "intensity": "Balanced",
    "longevity": "",
    "projection": "",
    "packagingDetails": "",
    "variants": [
      {
        "sizeMl": 60,
        "pricePaise": 99900,
        "verificationStatus": "provisional",
        "id": "dada-musk-rizali-60",
        "label": "60 ml",
        "sku": "DP-DADA-MUSK-RIZALI-60",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      },
      {
        "sizeMl": 100,
        "pricePaise": 149900,
        "verificationStatus": "provisional",
        "id": "dada-musk-rizali-100",
        "label": "100 ml",
        "sku": "DP-DADA-MUSK-RIZALI-100",
        "stock": 0,
        "stockKnown": false,
        "isAvailable": true,
        "mrpPaise": null
      }
    ],
    "isFeatured": false,
    "isBestseller": false,
    "isPublished": true,
    "isArchived": false,
    "verificationStatus": "provisional",
    "isConceptImage": false,
    "createdAt": "2026-12-01T00:00:00.000Z",
    "updatedAt": "2026-12-01T00:00:00.000Z"
  }
];

export const INITIAL_DEMO_STORES = [
  {
    "_id": "store_mota_varachha",
    "name": "DADA MEN'S WEAR & PERFUME",
    "branchName": "Mota Varachha (Primary)",
    "branchNameGu": "મોટા વરાછા (મુખ્ય શાખા)",
    "address": "Shop No. 96, Bhakti Nandan Sector 4, Mota Varachha, Surat, Gujarat, India",
    "addressGu": "દુકાન નં. ૯૬, ભક્તિ નંદન સેક્ટર ૪, મોટા વરાછા, સુરત, ગુજરાત",
    "phone": "+91 97379 13964",
    "whatsapp": "919737913964",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dada+Mens+Wear+96+Bhakti+Nandan+Sector+4+Mota+Varachha+Surat",
    "hours": "Confirm hours by phone before visiting",
    "hoursGu": "મુલાકાત પહેલાં ફોન કરીને સમયની ખાતરી કરો",
    "image": "",
    "isPrimary": true,
    "isActive": true
  },
  {
    "_id": "store_katargam",
    "name": "DADA MEN'S WEAR & PERFUME",
    "branchName": "Katargam",
    "branchNameGu": "કતારગામ",
    "address": "Shop No. 1, Ashirvad Complex, Narayan Nagar Circle, Katargam, Surat, Gujarat, India",
    "addressGu": "દુકાન નં. ૧, આશીર્વાદ કોમ્પ્લેક્સ, નારાયણ નગર સર્કલ, કતારગામ, સુરત, ગુજરાત",
    "phone": "+91 96241 28344",
    "whatsapp": "919737913964",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dada+Mens+Wear+Ashirvad+Complex+Narayan+Nagar+Circle+Katargam+Surat",
    "hours": "Confirm hours by phone before visiting",
    "hoursGu": "મુલાકાત પહેલાં ફોન કરીને સમયની ખાતરી કરો",
    "image": "",
    "isPrimary": false,
    "isActive": true
  }
];

export const INITIAL_DEMO_GALLERY = [
  {
    "_id": "gal_1",
    "title": "Imagination Showcase",
    "titleGu": "ઇમેજિનેશનની ઝલક",
    "caption": "Featured on @ashish_dhola_",
    "imageUrl": "/assets/products/imagination/main.jpg",
    "instagramUrl": "https://www.instagram.com/ashish_dhola_/",
    "handle": "@ashish_dhola_",
    "mediaType": "image",
    "isConceptOrPrivatePreview": true,
    "isPublished": false,
    "sortOrder": 1
  },
  {
    "_id": "gal_2",
    "title": "Dubai Night",
    "titleGu": "દુબઈ નાઈટ",
    "caption": "Evening collection preview",
    "imageUrl": "/assets/products/dubai-night/main.jpg",
    "instagramUrl": "https://www.instagram.com/dada_perfume_surat/",
    "handle": "@dada_perfume_surat",
    "mediaType": "image",
    "isConceptOrPrivatePreview": true,
    "isPublished": false,
    "sortOrder": 2
  },
  {
    "_id": "gal_3",
    "title": "AD Special",
    "titleGu": "એડી સ્પેશિયલ",
    "caption": "Signature Dada Perfume edition",
    "imageUrl": "/assets/products/ad-special/main.jpg",
    "instagramUrl": "https://www.instagram.com/dada_perfume_surat/",
    "handle": "@dada_perfume_surat",
    "mediaType": "image",
    "isConceptOrPrivatePreview": true,
    "isPublished": false,
    "sortOrder": 3
  },
  {
    "_id": "gal_4",
    "title": "Courier Packing",
    "titleGu": "પેકિંગ અને કુરિયર",
    "caption": "Orders dispatched across Gujarat & India",
    "imageUrl": "/assets/instagram/posts.webp",
    "instagramUrl": "https://www.instagram.com/dada_perfume_surat/",
    "handle": "@dada_perfume_surat",
    "mediaType": "reel",
    "isConceptOrPrivatePreview": true,
    "isPublished": false,
    "sortOrder": 4
  },
  {
    "_id": "gal_5",
    "title": "Surat Storefront",
    "titleGu": "સુરતની દુકાન",
    "caption": "Mota Varachha & Katargam",
    "imageUrl": "/assets/instagram/store.webp",
    "instagramUrl": "https://www.instagram.com/dada_menswear_katargam/",
    "handle": "@dada_menswear_katargam",
    "mediaType": "image",
    "isConceptOrPrivatePreview": true,
    "isPublished": false,
    "sortOrder": 5
  }
];

export const INITIAL_DEMO_SETTINGS = {
  "brandName": "DADA PERFUME",
  "whatsappNumber": "919737913964",
  "secondaryPhone": "919624128344",
  "instagramHandle": "@dada_perfume_surat",
  "instagramUrl": "https://www.instagram.com/dada_perfume_surat/",
  "showAxtrevaCredit": true,
  "allowPublicIndexing": false,
  "onlinePaymentsEnabled": false,
  "announcementText": "Preview Mode · Confirm bottle sizes, INR prices & courier charges on WhatsApp",
  "announcementTextGu": "પ્રીવ્યૂ મોડ · બોટલ સાઇઝ, ભાવ અને કુરિયર ચાર્જની ખાતરી WhatsApp પર કરો"
};

export const INITIAL_DEMO_BANNERS = [
  {
    "_id": "banner_hero",
    "key": "hero",
    "headline": "The scent of Surat.",
    "headlineGu": "સુરતની સુગંધ.",
    "headlineHi": "सूरत की खुशबू।",
    "subheadline": "Discover a collection of fragrances for the moments you want to remember.",
    "subheadlineGu": "તમારી ખાસ ક્ષણોને યાદગાર બનાવતી પસંદગીની સુગંધો.",
    "subheadlineHi": "उन खास पलों के लिए चुनिंदा खुशबू जिन्हें आप हमेशा याद रखना चाहें।",
    "imageUrl": "/assets/hero/hero-main.jpg",
    "mobileImageUrl": "/assets/hero/hero-main.jpg",
    "ctaLabel": "Explore Collection",
    "ctaLink": "/collection",
    "isActive": true
  }
];

export const INITIAL_DEMO_CATEGORIES = [
  {
    "_id": "cat_oud",
    "name": "Oud",
    "slug": "oud",
    "nameGu": "ઊદ",
    "nameHi": "ऊद",
    "isActive": true,
    "sortOrder": 1
  },
  {
    "_id": "cat_fresh",
    "name": "Fresh",
    "slug": "fresh",
    "nameGu": "ફ્રેશ",
    "nameHi": "फ्रेश",
    "isActive": true,
    "sortOrder": 2
  },
  {
    "_id": "cat_woody",
    "name": "Woody",
    "slug": "woody",
    "nameGu": "વુડી",
    "nameHi": "वुडी",
    "isActive": true,
    "sortOrder": 3
  },
  {
    "_id": "cat_floral",
    "name": "Floral",
    "slug": "floral",
    "nameGu": "ફ્લોરલ",
    "nameHi": "फ्लोरल",
    "isActive": true,
    "sortOrder": 4
  },
  {
    "_id": "cat_spicy",
    "name": "Spicy",
    "slug": "spicy",
    "nameGu": "સ્પાઈસી",
    "nameHi": "स्पाइसी",
    "isActive": true,
    "sortOrder": 5
  },
  {
    "_id": "cat_unisex",
    "name": "Unisex",
    "slug": "unisex",
    "nameGu": "યુનિસેક્સ",
    "nameHi": "यूनिसेक्स",
    "isActive": true,
    "sortOrder": 6
  }
];

