// ============================================================
//  All plant content lives here. Add or edit a plant below and
//  every page (cards, plant details, search) updates automatically.
//  Each plant: img (photo in /public/img), name, latin, desc, price
// ============================================================

// Shown on the home page under "New plants"
const NEW_RAW = [
  {
    "img": "/img/1735634856889.jpg",
    "name": "ZZ Plant",
    "latin": "Zamioculcas zamiifolia",
    "desc": "Known for its glossy, dark green leaves and tolerance to low light conditions.",
    "price": "₹449-₹699"
  },
  {
    "img": "/img/1735637528018.jpg",
    "name": "Red Prayer Plant",
    "latin": "Maranta leuconeura",
    "desc": "A stunning houseplant with red-veined, vibrant green leaves that fold up at night like hands in prayer.",
    "price": "₹200-₹600"
  },
  {
    "img": "/img/1735635653726.jpg",
    "name": "Aglaonema",
    "latin": "Chinese Evergreen",
    "desc": "A beautiful plant with variegated leaves, perfect for low-light environments.",
    "price": "₹499-₹999"
  },
  {
    "img": "/img/1735638044142.jpg",
    "name": "Spider Plant",
    "latin": "Chlorophytum comosum",
    "desc": "An easy-to-grow plant with arching leaves and air-purifying capabilities.",
    "price": "₹439-₹579"
  }
];

// Shown on the home page under "Trending plants"
const TRENDING_RAW = [
  {
    "img": "/img/1735478385904.jpg",
    "name": "Peace Lily",
    "latin": "Spathiphyllum",
    "desc": "Improves air quality and adds an elegant touch with its white flowers.",
    "price": "₹549-₹999"
  },
  {
    "img": "/img/1735633107446.jpg",
    "name": "Boston Fern",
    "latin": "Nephrolepis exaltata",
    "desc": "Increases humidity and filters air pollutants.",
    "price": "₹549-₹999"
  },
  {
    "img": "/img/1735478385915.jpg",
    "name": "English Ivy",
    "latin": "Hedera helix",
    "desc": "A fast-growing, evergreen climber known for its attractive, glossy green leaves.",
    "price": "₹150-₹500"
  },
  {
    "img": "/img/1735478385943.jpg",
    "name": "Snake Plant",
    "latin": "Sansevieria",
    "desc": "Removes toxins from the air and releases oxygen at night",
    "price": "₹549-₹999"
  }
];

// The three collection pages
const CATEGORIES_RAW = {
  "pet": {
    "path": "/pet_friendly_plant",
    "title": "Pet Friendly Plants",
    "short": "Pet Friendly",
    "tagline": "Safe, non-toxic greenery",
    "subtitle": "By incorporating these plants, you can create a beautiful, safe environment for your pets to enjoy.",
    "cover": "/img/1736865830518.webp",
    "sections": [
      {
        "title": "Indoor Plant",
        "plants": [
          {
            "img": "/img/1737037680833.jpg",
            "name": "Haworthia",
            "latin": "",
            "desc": "A small succulent perfect for shelves and desks, safe for pets.",
            "price": "₹150-₹500"
          },
          {
            "img": "/img/1737037680854.jpg",
            "name": "Parlor Palm",
            "latin": "Chamaedorea elegans",
            "desc": "A low-maintenance plant that thrives in indirect light.",
            "price": "₹140-₹625"
          },
          {
            "img": "/img/1737037680843.jpg",
            "name": "Bamboo Palm",
            "latin": "Chamaedorea seifrizii",
            "desc": "A fantastic pet-safe choice with a tropical flair.",
            "price": "₹299-₹839"
          },
          {
            "img": "/img/1737037680863.jpg",
            "name": "Calathea",
            "latin": "",
            "desc": "Popular for its vibrant, patterned leaves, it is entirely safe for pets.",
            "price": "₹300-₹1000"
          },
          {
            "img": "/img/1738391192428.jpg",
            "name": "Calathea",
            "latin": "",
            "desc": "Popular for its vibrant, patterned leaves, it is entirely safe for pets.",
            "price": "₹449-₹699"
          },
          {
            "img": "/img/1738391192418.jpg",
            "name": "Baby Rubber Plant",
            "latin": "Peperomia obtusifolia",
            "desc": "Compact and adorable, this plant is easy to care for and non-toxic.",
            "price": "₹200-₹600"
          },
          {
            "img": "/img/1414488146.webp",
            "name": "Haworthia",
            "latin": "",
            "desc": "A small succulent perfect for shelves and desks, safe for pets.",
            "price": "₹499-₹999"
          },
          {
            "img": "/img/1735638044142.jpg",
            "name": "Spider Plant",
            "latin": "Chlorophytum comosum",
            "desc": "An easy-to-grow plant with arching leaves and air-purifying capabilities.",
            "price": "₹439-₹579"
          }
        ]
      },
      {
        "title": "Outdoor Plant",
        "plants": [
          {
            "img": "/img/1738391192409.jpg",
            "name": "Rosemary",
            "latin": "Salvia rosmarinus",
            "desc": "A great herb for cooking and completely safe for pets.",
            "price": "₹449-₹699"
          },
          {
            "img": "/img/1738391192400.jpg",
            "name": "Lemon Balm",
            "latin": "Melissa officinalis",
            "desc": "A fragrant herb that is safe for pets and repels insects.",
            "price": "₹200-₹600"
          },
          {
            "img": "/img/Thyme-plant.jpg",
            "name": "Thyme",
            "latin": "Thymus vulgaris",
            "desc": "Non-toxic and aromatic, great for gardens and containers",
            "price": "₹499-₹999"
          },
          {
            "img": "/img/1738391192367.jpg",
            "name": "Sunflowers",
            "latin": "Helianthus",
            "desc": "A bright, cheerful addition to any garden that is safe for pets.",
            "price": "₹439-₹579"
          }
        ]
      }
    ]
  },
  "low": {
    "path": "/low_light_plant",
    "title": "Low-Light Plants",
    "short": "Low-Light",
    "tagline": "Thrive in darker corners",
    "subtitle": "These plants are all known for thriving in environments with minimal natural sunlight.",
    "cover": "/img/1736779597220.webp",
    "sections": [
      {
        "title": "All plants",
        "plants": [
          {
            "img": "/img/1737037680903.jpg",
            "name": "Coleus",
            "latin": "",
            "desc": "Survives in low light and adds vibrant color to any space.",
            "price": "₹50-₹400"
          },
          {
            "img": "/img/1737037680892.jpg",
            "name": "Dracaena",
            "latin": "",
            "desc": "Does well in low light and is known for its attractive, variegated leaves.",
            "price": "₹50-₹400"
          },
          {
            "img": "/img/1735478385943.jpg",
            "name": "Snake Plant",
            "latin": "Sansevieria",
            "desc": "Removes toxins from the air and releases oxygen at night",
            "price": "₹549-₹999"
          },
          {
            "img": "/img/1737037680872.jpg",
            "name": "Cast Iron Plant",
            "latin": "Aspidistra elatior",
            "desc": "Extremely resilient and tolerates low-light environments.",
            "price": "₹1000-₹4500"
          },
          {
            "img": "/img/1737037680882.jpg",
            "name": "Pothos",
            "latin": "Epipremnum aureum",
            "desc": "Grows well in low light and purifies indoor air.",
            "price": "₹50-₹185"
          },
          {
            "img": "/img/1735634856889.jpg",
            "name": "ZZ Plant",
            "latin": "Zamioculcas zamiifolia",
            "desc": "Known for its glossy, dark green leaves and tolerance to low light conditions.",
            "price": "₹449-₹699"
          },
          {
            "img": "/img/1738393329601.jpg",
            "name": "Swiss Cheese Plant",
            "latin": "Monstera adansonii",
            "desc": "While it prefers bright indirect light, it can adapt to lower light conditions.",
            "price": "₹150-₹1000"
          },
          {
            "img": "/img/1735638044142.jpg",
            "name": "Spider Plant",
            "latin": "Chlorophytum comosum",
            "desc": "An easy-to-grow plant with arching leaves and air-purifying capabilities.",
            "price": "₹439-₹579"
          },
          {
            "img": "/img/3329a336.jpg",
            "name": "Bird’s Nest Fern",
            "latin": "Asplenium nidus",
            "desc": "Prefers low to medium light and adds a lush,tropical feel.",
            "price": "₹200-₹2000"
          },
          {
            "img": "/img/1738393329592.jpg",
            "name": "Heartleaf Philodendron",
            "latin": "",
            "desc": "A vining plant with heart-shaped leaves that thrives in lower light.",
            "price": "₹100-₹599"
          },
          {
            "img": "/img/1738393329584.jpg",
            "name": "Chinese Evergreen",
            "latin": "Aglaonema",
            "desc": "A beautiful plant that thrives in low light and adds color to indoor spaces.",
            "price": "₹199-₹500"
          },
          {
            "img": "/img/1735478385904.jpg",
            "name": "Peace Lily",
            "latin": "Spathiphyllum",
            "desc": "Improves air quality and adds an elegant touch with its white flowers.",
            "price": "₹549-₹999"
          }
        ]
      }
    ]
  },
  "air": {
    "path": "/air_purifying_plant",
    "title": "Air Purifying Plants",
    "short": "Air Purifying",
    "tagline": "Fresher air, healthier home",
    "subtitle": "These plants are easy to care for and significantly improve indoor air quality.",
    "cover": "/img/1736865830505.webp",
    "sections": [
      {
        "title": "Indoor Plant",
        "plants": [
          {
            "img": "/img/1737035788458.jpg",
            "name": "Boston Fern",
            "latin": "Nephrolepis exaltata",
            "desc": "Acts as a natural humidifier while removing pollutants like xylene.",
            "price": "₹100-₹700"
          },
          {
            "img": "/img/1737035788450.jpg",
            "name": "Rubber Plant",
            "latin": "Ficus elastica",
            "desc": "Great for removing formaldehyde from indoor air.",
            "price": "₹100-₹500"
          },
          {
            "img": "/img/1737035788432.jpg",
            "name": "Aloe Vera",
            "latin": "",
            "desc": "Removes formaldehyde and benzene while doubling as a healing plant.",
            "price": "₹70-₹400"
          },
          {
            "img": "/img/1737035788420.jpg",
            "name": "Areca Palm",
            "latin": "Dypsis lutescens",
            "desc": "Removes toxins like benzene and carbon monoxide while humidifying the air.",
            "price": "₹175-₹1749"
          },
          {
            "img": "/img/cb4a11d4a97b922a2805e7a651583e27.jpg",
            "name": "Pothos",
            "latin": "Epipremnum aureum",
            "desc": "Filters out formaldehyde, benzene, and toluene.",
            "price": "₹200-₹600"
          },
          {
            "img": "/img/1735478385904.jpg",
            "name": "Peace Lily",
            "latin": "Spathiphyllum",
            "desc": "Improves air quality and adds an elegant touch with its white flowers.",
            "price": "₹549-₹999"
          },
          {
            "img": "/img/OIP.jpeg",
            "name": "Rubber Plant",
            "latin": "Ficus elastica",
            "desc": "Absorbs airborne toxins and increases humidity.",
            "price": "₹439-₹579"
          },
          {
            "img": "/img/Dracaena.jpeg",
            "name": "Dracaena",
            "latin": "",
            "desc": "Removes trichloroethylene, benzene, and xylene.",
            "price": "₹449-₹699"
          }
        ]
      },
      {
        "title": "Outdoor Plant",
        "plants": [
          {
            "img": "/img/adf28ebd6ef238393ed0b1b65ea7f40d.jpg",
            "name": "Eucalyptus",
            "latin": "",
            "desc": "Its leaves emit compounds that cleanse the air and improve respiratory health.",
            "price": "₹449-₹699"
          },
          {
            "img": "/img/OIP (1).jpeg",
            "name": "Tulip",
            "latin": "Tulipa",
            "desc": "Helps in reducing pollutants in outdoor air.",
            "price": "₹200-₹600"
          },
          {
            "img": "/img/0849acaa1324632d36c3ec756609b7c5.jpg",
            "name": "Lavender",
            "latin": "Lavandula",
            "desc": "Not only purifies air but also repels insects and adds a pleasant fragrance.",
            "price": "₹499-₹999"
          },
          {
            "img": "/img/cb4a11d4a97b922a2805e7a651583e27.jpg",
            "name": "Money Plant",
            "latin": "",
            "desc": "Grows well in shaded outdoor spaces, helps filter air.",
            "price": "₹200-₹600"
          },
          {
            "img": "/img/gardenia.jpeg",
            "name": "Gardenia",
            "latin": "Gardenia jasminoides",
            "desc": "Filters airborne toxins and adds fragrance.Requires partial shade and moist soil.",
            "price": "₹439-₹579"
          },
          {
            "img": "/img/1735478385904.jpg",
            "name": "Neem Tree",
            "latin": "Azadirachta indica",
            "desc": "Known for absorbing harmful gases and improving air quality.",
            "price": "₹549-₹999"
          },
          {
            "img": "/img/OIP.jpeg",
            "name": "Ficus",
            "latin": "Ficus benjamina",
            "desc": "Removes pollutants like formaldehyde and trichloroethylene.",
            "price": "₹439-₹579"
          },
          {
            "img": "/img/a49876338c36ca2665c251114e1e514c.jpg",
            "name": "Holy Basil",
            "latin": "Tulsi",
            "desc": "Emits oxygen and absorbs carbon dioxide and other harmful gases.",
            "price": "₹449-₹699"
          }
        ]
      }
    ]
  }
};

// ------------------------------------------------------------
//  Extra photos shown on each plant's details page.
//  Key = plant name in lowercase with dashes (e.g. 'peace-lily').
//  Add more photos to /public/img and list them here.
// ------------------------------------------------------------
const EXTRA_PHOTOS = {
  'zz-plant': ['/img/1735478714617.jpg'],
  'spider-plant': ['/img/1735478385933.jpg', '/img/1735638044132.jpg'],
  'peace-lily': ['/img/1735469937251.jpg', '/img/1746082693862-removebg-preview.png'],
  'boston-fern': ['/img/1735633107463.jpg'],
  'pothos': ['/img/1735478714626.jpg'],
  'swiss-cheese-plant': ['/img/1735633107433.jpg', '/img/1735478714608.jpg'],
  'bird-s-nest-fern': ['/img/1735478714638.webp'],
  'aloe-vera': ['/img/1737035788441.jpg'],
  'ficus': ['/img/6d1cea4ba2e35a23c62646c655f0216c.jpg'],
  'aglaonema': ['/img/1746107702873-removebg-preview.png'],
  'baby-rubber-plant': ['/img/1746082693819-removebg-preview.png'],
};

// ------------------------------------------------------------
//  Nothing to edit below this line
// ------------------------------------------------------------
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const used = {};
// gives every plant a unique, readable id used in its page address, e.g. /plant/spider-plant
const withId = (p, extra = {}) => {
  const base = slug(p.name) || 'plant';
  used[base] = (used[base] || 0) + 1;
  return { ...p, id: used[base] > 1 ? `${base}-${used[base]}` : base, ...extra };
};

export const NEW_PLANTS = NEW_RAW.map((p) => withId(p));
export const TRENDING_PLANTS = TRENDING_RAW.map((p) => withId(p));

export const CATEGORIES = Object.fromEntries(
  Object.entries(CATEGORIES_RAW).map(([key, cat]) => [
    key,
    {
      ...cat,
      key,
      sections: cat.sections.map((s) => ({
        ...s,
        plants: s.plants.map((p) => withId(p, { collection: key, type: cat.sections.length > 1 ? s.title : '' })),
      })),
    },
  ])
);

export const ALL_PLANTS = [
  ...NEW_PLANTS,
  ...TRENDING_PLANTS,
  ...Object.values(CATEGORIES).flatMap((c) => c.sections.flatMap((s) => s.plants)),
];

export const getPlant = (id) => ALL_PLANTS.find((p) => p.id === id);

// "You may also like": plants from the same collection (or the home page picks)
export const getRelated = (plant, count = 4) => {
  const pool = plant.collection
    ? Object.values(CATEGORIES[plant.collection].sections).flatMap((s) => s.plants)
    : [...NEW_PLANTS, ...TRENDING_PLANTS];
  const others = pool.filter((p) => p.id !== plant.id);
  const i = Math.max(0, pool.findIndex((p) => p.id === plant.id));
  return [...others.slice(i), ...others.slice(0, i)].slice(0, count);
};

// Photos for the details page: the main photo + 2 more (3 in total).
// Uses extra photos of the same plant first; if there are not enough,
// the remaining views are close-ups of the main photo.
export const getGallery = (plant) => {
  const key = slug(plant.name);
  const fromData = ALL_PLANTS.filter((p) => p.id !== plant.id && slug(p.name) === key).map((p) => p.img);
  const more = [...(plant.gallery || []), ...(EXTRA_PHOTOS[key] || []), ...fromData].filter(
    (src, i, arr) => src !== plant.img && arr.indexOf(src) === i
  );
  const views = [{ src: plant.img, label: 'Main photo' }, ...more.slice(0, 2).map((src) => ({ src, label: 'Another photo' }))];
  const closeups = [
    { src: plant.img, label: 'Close-up of the leaves', zoom: 1.7, pos: '50% 22%' },
    { src: plant.img, label: 'Close-up of the pot and base', zoom: 1.7, pos: '50% 90%' },
  ];
  for (let i = 0; views.length < 3; i++) views.push(closeups[i]);
  return views;
};
