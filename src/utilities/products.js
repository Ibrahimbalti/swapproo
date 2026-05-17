export const products = [
  {
    id: 1,
    name: 'iPhone 17 Pro Max',
    category: 'iPhone',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=iPhone+17+Pro+Max',
    storage: ['256GB', '512GB', '1TB', '2TB'],
    network: ['Unlocked', 'Vodafone', 'O2', 'EE', 'Three'],
    condition: [
      { label: 'New', price: 900 },
      { label: 'Excellent', price: 1000 },
      { label: 'Good', price: 800 },
      { label: 'Fair', price: 700 },
      { label: 'Faulty', price: 500 },
    ],
    defaultStorage: '256GB',
    defaultNetwork: 'Unlocked',
    defaultCondition: 'Excellent',
    offerPrice: 684,
    currency: '£',
    description: 'iPhone 17 Pro Max | 256GB | Unlocked | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless screen and body; no scratches or dents.',
          'Battery health capacity above 90%.',
          '100% fully functional software and hardware.',
          'Includes original box and charging cable.',
          'Device is Factory Unlocked and Data Wiped.',
        ],
      },
    },
  },
  {
    id: 2,
    name: 'iPhone 16 Pro',
    category: 'iPhone',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=iPhone+16+Pro',
    storage: ['128GB', '256GB', '512GB', '1TB'],
    network: ['Unlocked', 'Vodafone', 'O2', 'EE', 'Three'],
    condition: [
      { label: 'New', price: 750 },
      { label: 'Excellent', price: 650 },
      { label: 'Good', price: 550 },
      { label: 'Fair', price: 450 },
      { label: 'Faulty', price: 300 },
    ],
    defaultStorage: '256GB',
    defaultNetwork: 'Unlocked',
    defaultCondition: 'Excellent',
    offerPrice: 550,
    currency: '£',
    description: 'iPhone 16 Pro | 256GB | Unlocked | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless screen and body; no scratches or dents.',
          'Battery health capacity above 90%.',
          '100% fully functional software and hardware.',
          'Includes original box and charging cable.',
          'Device is Factory Unlocked and Data Wiped.',
        ],
      },
    },
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    category: 'iPad',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=iPad+Pro',
    storage: ['128GB', '256GB', '512GB', '1TB'],
    network: ['WiFi', 'WiFi + Cellular'],
    condition: [
      { label: 'New', price: 800 },
      { label: 'Excellent', price: 700 },
      { label: 'Good', price: 600 },
      { label: 'Fair', price: 450 },
      { label: 'Faulty', price: 250 },
    ],
    defaultStorage: '256GB',
    defaultNetwork: 'WiFi',
    defaultCondition: 'Excellent',
    offerPrice: 620,
    currency: '£',
    description: 'iPad Pro 12.9" | 256GB | WiFi | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless screen and body; no scratches or dents.',
          'Battery health capacity above 90%.',
          '100% fully functional software and hardware.',
          'Includes original box and charging cable.',
          'Device is Factory Unlocked and Data Wiped.',
        ],
      },
    },
  },
  {
    id: 4,
    name: 'PlayStation 5',
    category: 'Gaming Console',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=PS5',
    storage: ['825GB', '1TB'],
    network: ['Standard', 'Digital Edition'],
    condition: [
      { label: 'New', price: 450 },
      { label: 'Excellent', price: 380 },
      { label: 'Good', price: 320 },
      { label: 'Fair', price: 250 },
      { label: 'Faulty', price: 150 },
    ],
    defaultStorage: '825GB',
    defaultNetwork: 'Standard',
    defaultCondition: 'Excellent',
    offerPrice: 350,
    currency: '£',
    description: 'PlayStation 5 | 825GB | Standard | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless body; no scratches or dents.',
          'All ports and buttons fully functional.',
          '100% fully functional software and hardware.',
          'Includes original box and cables.',
          'Factory reset and ready to use.',
        ],
      },
    },
  },
  {
    id: 5,
    name: 'MacBook Pro 14"',
    category: 'Laptop',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=MacBook+Pro',
    storage: ['512GB', '1TB', '2TB'],
    network: ['M3', 'M3 Pro', 'M3 Max'],
    condition: [
      { label: 'New', price: 1500 },
      { label: 'Excellent', price: 1300 },
      { label: 'Good', price: 1100 },
      { label: 'Fair', price: 900 },
      { label: 'Faulty', price: 600 },
    ],
    defaultStorage: '512GB',
    defaultNetwork: 'M3',
    defaultCondition: 'Excellent',
    offerPrice: 1150,
    currency: '£',
    description: 'MacBook Pro 14" | 512GB | M3 | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless screen and body; no scratches or dents.',
          'Battery health capacity above 90%.',
          '100% fully functional software and hardware.',
          'Includes original box and charging cable.',
          'Device is Factory Reset and Data Wiped.',
        ],
      },
    },
  },
  {
    id: 6,
    name: 'Apple Watch Ultra 2',
    category: 'Smartwatch',
    image: 'https://placehold.co/300x300/f5f5f5/222222?text=Apple+Watch',
    storage: ['64GB'],
    network: ['GPS', 'GPS + Cellular'],
    condition: [
      { label: 'New', price: 650 },
      { label: 'Excellent', price: 550 },
      { label: 'Good', price: 450 },
      { label: 'Fair', price: 350 },
      { label: 'Faulty', price: 200 },
    ],
    defaultStorage: '64GB',
    defaultNetwork: 'GPS',
    defaultCondition: 'Excellent',
    offerPrice: 480,
    currency: '£',
    description: 'Apple Watch Ultra 2 | 64GB | GPS | Excellent',
    conditionDetails: {
      Excellent: {
        title: 'Excellent',
        description: 'No Visible scratches or damage - No dents or scuff on housing',
        features: [
          'Flawless screen and body; no scratches or dents.',
          'Battery health capacity above 90%.',
          '100% fully functional software and hardware.',
          'Includes original box and charging cable.',
          'Device is Factory Reset and Data Wiped.',
        ],
      },
    },
  },
];

export const categories = [
  { id: 1, name: 'iPhone', hasDropdown: true },
  { id: 2, name: 'iPad', hasDropdown: true },
  { id: 3, name: 'Gaming Console', hasDropdown: true },
  { id: 4, name: 'Laptop', hasDropdown: true },
  { id: 5, name: 'Smartwatch', hasDropdown: true },
  { id: 6, name: 'Tablet', hasDropdown: true },
  { id: 7, name: 'Portable Game Console', hasDropdown: true },
];

export const reviews = [
  {
    id: 1,
    name: 'Zain Saris',
    date: '11-11-2023',
    rating: 4,
    comment:
      'I absolutely love this smartwatch! It tracks my steps, heart rate, and even sleep patterns with great accuracy. The design is sleek and lightweight, making it comfortable to wear all day. The battery lasts several days, and the notifications from my phone come through perfectly.',
    avatar: 'https://placehold.co/40x40/e0e0e0/666666?text=ZS',
    hasVideo: true,
  },
  {
    id: 2,
    name: 'Erin Torff',
    date: '11-11-2023',
    rating: 4,
    comment:
      "This portable blender is a game changer! It's compact, easy to use, and powerful enough to blend smoothies, protein shakes, and even ice. The rechargeable battery lasts a long time, making it perfect for on-the-go use.",
    avatar: 'https://placehold.co/40x40/e0e0e0/666666?text=ET',
    hasVideo: false,
  },
  {
    id: 3,
    name: 'Wilson Workman',
    date: '11-11-2023',
    rating: 4,
    comment:
      "I'm so impressed with this LED desk lamp! It has multiple brightness settings and an adjustable arm, making it perfect for reading, studying, or working late at night. The touch controls are super convenient, and the light is easy on the eyes.",
    avatar: 'https://placehold.co/40x40/e0e0e0/666666?text=WW',
    hasVideo: false,
  },
];

export const faqData = [
  {
    id: 1,
    question: 'Do you charge for each upgrade?',
    answer:
      'Some upgrades are free, while others may have an additional cost, depending on the type of upgrade and your current plan. For specific pricing details, please check our pricing page or contact our support team.',
  },
  {
    id: 2,
    question: 'Do I need to purchase a license for each website?',
    answer:
      'It depends on the license type. A regular license covers one website, while an extended license may cover multiple sites. Please review our licensing terms for details.',
  },
  {
    id: 3,
    question: 'What is regular license?',
    answer:
      'A regular license allows you to use the product for a single end product which end users are not charged for.',
  },
  {
    id: 4,
    question: 'What is extended license?',
    answer:
      'An extended license allows you to use the product for a single end product which end users can be charged for.',
  },
];

export const blogPosts = [
  {
    id: 1,
    date: 'March 12, 2025',
    title: 'Design Smarter: How User Behavior\nShapes Winning Products',
    description: 'Learn how to discover what users truly want and build with confidence.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=250&fit=crop',
  },
  {
    id: 2,
    date: 'January 20, 2026',
    title: 'Nail Your First Launch: A Checklist\nfor Product Debut Success',
    description: 'Avoid common launch traps and create excitement from day one.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
  },
  {
    id: 3,
    date: 'February 28, 2026',
    title: 'Why Fast Apps Win: The Blueprint\nfor Lightning-Quick Experiences',
    description: 'Explore proven techniques that boost speed and delight users every time.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
  },
];
