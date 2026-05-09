import { ApiProduct } from '@/src/lib/api';

export const categories = [
  { id: 'fruits', name: 'Fruits', icon: 'apple' },
  { id: 'vegetables', name: 'Vegetables', icon: 'leaf' },
  { id: 'dairy', name: 'Dairy', icon: 'glass' },
  { id: 'snacks', name: 'Snacks', icon: 'cutlery' },
  { id: 'drinks', name: 'Drinks', icon: 'coffee' },
  { id: 'bakery', name: 'Bakery', icon: 'birthday-cake' },
  { id: 'household', name: 'Household', icon: 'home' },
  { id: 'rice-atta', name: 'Rice & Atta', icon: 'shopping-bag' },
] as const;

function p(
  id: string,
  name: string,
  category: string,
  unit: string,
  price: number,
  mrp: number,
  rating: number,
  ratingCount: number,
  inStock: number,
  imageUrls: string[]
): ApiProduct {
  return {
    id,
    name,
    category,
    unit,
    price,
    mrp,
    rating,
    ratingCount,
    inStock,
    imageUrls,
    description: `${name} (${unit}). Hand-picked quality, best value, delivered fresh.`,
    nutrition:
      category === 'fruits' || category === 'vegetables'
        ? { Calories: '52 kcal', Carbs: '14 g', Fiber: '2.4 g' }
        : category === 'dairy'
          ? { Calories: '150 kcal', Protein: '8 g', Fat: '10 g' }
          : category === 'rice-atta'
            ? { Calories: '360 kcal', Protein: '7 g', Carbs: '78 g' }
            : { Calories: '210 kcal', Sugar: '12 g', Fat: '9 g' },
    tags: [],
  };
}

export const products: ApiProduct[] = [
  // Fruits (6)
  p(
    'p_apple_kashmir',
    'Kashmir Apples',
    'fruits',
    '1 kg',
    179,
    219,
    4.5,
    1860,
    60,
    [
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=1200&q=60',
      'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=1200&q=60',
    ]
  ),
  p(
    'p_banana_robusta',
    'Banana Robusta',
    'fruits',
    '1 dozen',
    59,
    69,
    4.3,
    920,
    120,
    ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_mango',
    'Mango Alphonso',
    'fruits',
    '1 kg',
    299,
    349,
    4.6,
    640,
    45,
    ['https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_orange',
    'Nagpur Oranges',
    'fruits',
    '1 kg',
    119,
    149,
    4.4,
    780,
    70,
    ['https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_grapes_green',
    'Green Grapes',
    'fruits',
    '500 g',
    89,
    99,
    4.2,
    510,
    65,
    ['https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_pomegranate',
    'Pomegranate',
    'fruits',
    '1 kg',
    199,
    249,
    4.4,
    430,
    55,
    ['https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=1200&q=60']
  ),

  // Vegetables (8)
  p(
    'p_tomato',
    'Tomato Hybrid',
    'vegetables',
    '1 kg',
    39,
    59,
    4.1,
    1240,
    160,
    ['https://images.unsplash.com/photo-1546470427-f5b62db1b195?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_potato',
    'Potato',
    'vegetables',
    '2 kg',
    69,
    89,
    4.2,
    2010,
    220,
    ['https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_onion',
    'Onion',
    'vegetables',
    '2 kg',
    89,
    109,
    4.2,
    1740,
    180,
    ['https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_capsicum',
    'Capsicum Green',
    'vegetables',
    '500 g',
    59,
    79,
    4.3,
    520,
    90,
    ['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_spinach',
    'Spinach (Palak)',
    'vegetables',
    '1 bunch',
    25,
    30,
    4.1,
    410,
    85,
    ['https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_carrot',
    'Carrot',
    'vegetables',
    '1 kg',
    69,
    89,
    4.2,
    600,
    95,
    ['https://images.unsplash.com/photo-1598170845051-8a58b0a2d3c8?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_lemon',
    'Lemon',
    'vegetables',
    '250 g',
    29,
    35,
    4.2,
    430,
    110,
    ['https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_cucumber',
    'Cucumber',
    'vegetables',
    '500 g',
    29,
    39,
    4.1,
    520,
    130,
    ['https://images.unsplash.com/photo-1615485737651-580a4726af57?auto=format&fit=crop&w=1200&q=60']
  ),

  // Dairy (6)
  p(
    'p_milk_toned',
    'Toned Milk',
    'dairy',
    '500 ml',
    28,
    30,
    4.5,
    3320,
    200,
    ['https://images.unsplash.com/photo-1585238342028-4c2c0dfb2d3d?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_curd',
    'Fresh Curd',
    'dairy',
    '500 g',
    45,
    55,
    4.4,
    1780,
    150,
    ['https://images.unsplash.com/photo-1580915411954-282cb1bbd8b4?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_butter',
    'Salted Butter',
    'dairy',
    '100 g',
    55,
    60,
    4.6,
    980,
    80,
    ['https://images.unsplash.com/photo-1580913428735-bd3c269d6a82?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_cheese_slices',
    'Cheese Slices',
    'dairy',
    '200 g',
    129,
    149,
    4.5,
    710,
    75,
    ['https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_paneer',
    'Paneer',
    'dairy',
    '200 g',
    89,
    99,
    4.4,
    860,
    70,
    ['https://images.unsplash.com/photo-1625944529016-03d71c008651?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_eggs',
    'Farm Eggs',
    'dairy',
    '6 pcs',
    49,
    55,
    4.6,
    2140,
    160,
    ['https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?auto=format&fit=crop&w=1200&q=60']
  ),

  // Snacks (6)
  p(
    'p_chips',
    'Classic Potato Chips',
    'snacks',
    '52 g',
    20,
    25,
    4.3,
    2280,
    300,
    ['https://images.unsplash.com/photo-1613919113640-25732ec5e61f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_namkeen',
    'Spicy Namkeen Mix',
    'snacks',
    '200 g',
    65,
    75,
    4.2,
    960,
    130,
    ['https://images.unsplash.com/photo-1615485737651-580a4726af57?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_biscuits',
    'Butter Cookies',
    'snacks',
    '150 g',
    45,
    55,
    4.1,
    840,
    160,
    ['https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_chocolate',
    'Milk Chocolate Bar',
    'snacks',
    '110 g',
    99,
    120,
    4.6,
    1540,
    140,
    ['https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_noodles',
    'Instant Noodles',
    'snacks',
    '70 g',
    14,
    16,
    4.2,
    2600,
    260,
    ['https://images.unsplash.com/photo-1604908554161-489f57b3e8b4?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_oats',
    'Rolled Oats',
    'snacks',
    '1 kg',
    249,
    299,
    4.5,
    820,
    90,
    ['https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=1200&q=60']
  ),

  // Drinks (5)
  p(
    'p_water',
    'Mineral Water',
    'drinks',
    '1 L',
    20,
    20,
    4.6,
    5100,
    400,
    ['https://images.unsplash.com/photo-1550505095-81378a674395?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_juice_orange',
    'Orange Juice',
    'drinks',
    '1 L',
    115,
    130,
    4.3,
    720,
    120,
    ['https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_cola',
    'Cola Soft Drink',
    'drinks',
    '750 ml',
    45,
    50,
    4.2,
    1880,
    240,
    ['https://images.unsplash.com/photo-1584984563141-2666ad2dfe1f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_coffee',
    'Cold Coffee',
    'drinks',
    '180 ml',
    35,
    40,
    4.4,
    940,
    150,
    ['https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_green_tea',
    'Green Tea Bags',
    'drinks',
    '25 pcs',
    149,
    179,
    4.5,
    670,
    100,
    ['https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=60']
  ),

  // Bakery (5)
  p(
    'p_bread',
    'Whole Wheat Bread',
    'bakery',
    '400 g',
    45,
    55,
    4.4,
    1180,
    160,
    ['https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_brown_bread',
    'Brown Bread',
    'bakery',
    '400 g',
    49,
    59,
    4.3,
    720,
    120,
    ['https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_buns',
    'Burger Buns',
    'bakery',
    '6 pcs',
    55,
    65,
    4.2,
    640,
    110,
    ['https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_croissant',
    'Butter Croissant',
    'bakery',
    '2 pcs',
    79,
    99,
    4.4,
    420,
    70,
    ['https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_muffins',
    'Chocolate Muffins',
    'bakery',
    '2 pcs',
    85,
    99,
    4.5,
    310,
    60,
    ['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1200&q=60']
  ),

  // Household (5)
  p(
    'p_dishwash',
    'Dishwash Liquid',
    'household',
    '750 ml',
    129,
    149,
    4.4,
    910,
    110,
    ['https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_detergent',
    'Laundry Detergent Powder',
    'household',
    '1 kg',
    169,
    199,
    4.3,
    760,
    120,
    ['https://images.unsplash.com/photo-1620917669788-be6919d6a7d5?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_tissue',
    'Facial Tissues',
    'household',
    '200 pulls',
    79,
    99,
    4.2,
    540,
    160,
    ['https://images.unsplash.com/photo-1583947582886-fd06aa95be2a?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_toilet_cleaner',
    'Toilet Cleaner',
    'household',
    '500 ml',
    95,
    110,
    4.4,
    610,
    140,
    ['https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_handwash',
    'Hand Wash',
    'household',
    '250 ml',
    65,
    75,
    4.5,
    1280,
    200,
    ['https://images.unsplash.com/photo-1583947582886-fd06aa95be2a?auto=format&fit=crop&w=1200&q=60']
  ),

  // Rice & Atta (5)
  p(
    'p_basmati',
    'Basmati Rice',
    'rice-atta',
    '5 kg',
    549,
    629,
    4.6,
    1240,
    70,
    ['https://images.unsplash.com/photo-1604908176997-125f25cc500f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_sona_masoori',
    'Sona Masoori Rice',
    'rice-atta',
    '5 kg',
    469,
    529,
    4.5,
    860,
    80,
    ['https://images.unsplash.com/photo-1604908176997-125f25cc500f?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_aashirvaad_atta',
    'Whole Wheat Atta',
    'rice-atta',
    '5 kg',
    329,
    369,
    4.6,
    910,
    85,
    ['https://images.unsplash.com/photo-1620917669788-be6919d6a7d5?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_suji',
    'Suji (Semolina)',
    'rice-atta',
    '1 kg',
    59,
    69,
    4.3,
    520,
    130,
    ['https://images.unsplash.com/photo-1615485737651-580a4726af57?auto=format&fit=crop&w=1200&q=60']
  ),
  p(
    'p_poha',
    'Thick Poha',
    'rice-atta',
    '1 kg',
    79,
    95,
    4.4,
    610,
    120,
    ['https://images.unsplash.com/photo-1604908176997-125f25cc500f?auto=format&fit=crop&w=1200&q=60']
  ),
];

