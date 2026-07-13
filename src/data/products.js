export const products = [
  // WINTER COLLECTION
  {
    id: 'w1',
    name: 'Nordic Alpine Parka',
    season: 'winter',
    price: 289,
    rating: 4.9,
    reviewsCount: 142,
    category: 'Outerwear',
    description: 'Engineered for extreme sub-zero comfort, featuring RDS-certified down fill, a weather-resistant shell, and sleek faux-fur detailing.',
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Glacier Blue', hex: '#7DD3FC' },
      { name: 'Midnight Navy', hex: '#1E3A8A' },
      { name: 'Obsidian Black', hex: '#0F172A' }
    ],
    features: ['800-fill down power', 'Waterproof membrane', 'Detachable hood', 'Storm cuffs']
  },
  {
    id: 'w2',
    name: 'Merino Wool Cable Knit',
    season: 'winter',
    price: 145,
    rating: 4.8,
    reviewsCount: 89,
    category: 'Tops',
    description: 'A cozy classic knitted from 100% extra-fine merino wool. Offers supreme thermal regulation and a luxurious next-to-skin feel.',
    images: [
      'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#EAE5D9' },
      { name: 'Frost Silver', hex: '#CBD5E1' },
      { name: 'Forest Green', hex: '#064E3B' }
    ],
    features: ['100% Merino Wool', 'Breathable warmth', 'Odor resistant', 'Classic ribbed hem']
  },
  {
    id: 'w3',
    name: 'Summit Tech Hooded Jacket',
    season: 'winter',
    price: 210,
    rating: 4.7,
    reviewsCount: 64,
    category: 'Outerwear',
    description: 'Advanced technical mid-layer featuring high-pile fleece backing and a wind-blocking exterior. Perfect for snowy trails and city nights.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ice Cyan', hex: '#22D3EE' },
      { name: 'Stealth Grey', hex: '#4B5563' }
    ],
    features: ['Windstopper Technology', 'Fleece interior', 'YKK zippers', 'Thumbhole cuffs']
  },
  {
    id: 'w4',
    name: 'Siberian Leather Sherpa Boots',
    season: 'winter',
    price: 195,
    rating: 4.9,
    reviewsCount: 110,
    category: 'Footwear',
    description: 'Handcrafted full-grain leather boots lined with luxurious wool shearling. Vibram outsole ensures maximum grip on ice and snow.',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['8', '9', '10', '11', '12'],
    colors: [
      { name: 'Chestnut', hex: '#78350F' },
      { name: 'Black Coal', hex: '#1C1917' }
    ],
    features: ['Waterproof leather', 'Shearling lining', 'Vibram Arctic Grip', 'Rustproof hardware']
  },
  {
    id: 'w5',
    name: 'Cashmere Ribbed Beanie & Scarf Set',
    season: 'winter',
    price: 95,
    rating: 4.6,
    reviewsCount: 73,
    category: 'Accessories',
    description: 'Ultra-soft pure cashmere set. Perfectly coordinated to protect you from cold winter winds with an elegant draped aesthetic.',
    images: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520903928273-0f44b0a2feef?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Heather Grey', hex: '#9CA3AF' },
      { name: 'Snow Cream', hex: '#F9FAF3' },
      { name: 'Burgundy Dust', hex: '#450A0A' }
    ],
    features: ['100% Cashmere', '2-piece set', 'Rib-knit stretch', 'Inherently insulating']
  },
  {
    id: 'w6',
    name: 'Thermal Fleece Cargo Pants',
    season: 'winter',
    price: 120,
    rating: 4.7,
    reviewsCount: 54,
    category: 'Bottoms',
    description: 'DWR-coated nylon stretch pants lined with soft micro-fleece. Keeps wind and light snow out while offering premium mobility.',
    images: [
      'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Military Olive', hex: '#3F4E4F' },
      { name: 'Carbon Black', hex: '#18181B' }
    ],
    features: ['Micro-fleece lined', 'DWR water repellency', '6-pocket storage', 'Articulated knees']
  },

  // SUMMER COLLECTION
  {
    id: 's1',
    name: 'Aegean Linen Resort Shirt',
    season: 'summer',
    price: 85,
    rating: 4.8,
    reviewsCount: 215,
    category: 'Tops',
    description: 'Spun from premium Italian flax linen. Exceptionally breathable and cut in a relaxed fit that channels breezy coastal elegance.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Seafoam Green', hex: '#A7F3D0' },
      { name: 'Sandy White', hex: '#FAFAF9' },
      { name: 'Sky Cyan', hex: '#CFFAFE' }
    ],
    features: ['100% Organic Linen', 'Pre-washed for softness', 'Camp collar', 'Natural coconut buttons']
  },
  {
    id: 's2',
    name: 'Sunset Pleated Midi Dress',
    season: 'summer',
    price: 165,
    rating: 4.9,
    reviewsCount: 198,
    category: 'Tops',
    description: 'Crafted from lightweight silk-blend voile, featuring a beautiful sunset gradient pattern, a tiered flowy skirt, and adjustable straps.',
    images: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Sunset Peach', hex: '#FDBA74' },
      { name: 'Coral Rose', hex: '#FCA5A5' }
    ],
    features: ['Silk-blend voile', 'Fully lined', 'Hidden side zip', 'Flowy tiered skirt']
  },
  {
    id: 's3',
    name: 'Breeze Cotton Tailored Shorts',
    season: 'summer',
    price: 68,
    rating: 4.6,
    reviewsCount: 95,
    category: 'Bottoms',
    description: 'A structured summer essential made of premium lightweight pima cotton with a hint of stretch for ultimate warm-weather comfort.',
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519748771451-a94c59d3a754?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Sahara Khaki', hex: '#E6DFD3' },
      { name: 'Ocean Blue', hex: '#3B82F6' },
      { name: 'Stone Grey', hex: '#E5E7EB' }
    ],
    features: ['98% Pima Cotton, 2% Elastane', '7-inch inseam', 'Breathable weave', 'Chino-style pockets']
  },
  {
    id: 's4',
    name: 'Sorrento Leather Slides',
    season: 'summer',
    price: 110,
    rating: 4.7,
    reviewsCount: 112,
    category: 'Footwear',
    description: 'Handcrafted in Italy using supple vegetable-tanned calfskin leather. Ergonomic cork footbed contours to your foot over time.',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: [
      { name: 'Tan Leather', hex: '#B45309' },
      { name: 'Espresso Black', hex: '#27272A' }
    ],
    features: ['Italian calfskin', 'Cork & latex footbed', 'Suede lining', 'Lightweight EVA outsole']
  },
  {
    id: 's5',
    name: 'Riviera Acetate Sunglasses',
    season: 'summer',
    price: 135,
    rating: 4.8,
    reviewsCount: 156,
    category: 'Accessories',
    description: 'Classic D-frame design made from bio-acetate. Outfitted with polarized anti-glare lenses that provide total UV400 protection.',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Honey Tortoise', hex: '#D97706' },
      { name: 'Smoked Emerald', hex: '#065F46' },
      { name: 'Crystal Clear', hex: '#F3F4F6' }
    ],
    features: ['Bio-acetate frame', 'Polarized CR-39 lenses', '100% UVA/UVB protection', 'Scratch resistant']
  },
  {
    id: 's6',
    name: 'Amalfi Boardshorts',
    season: 'summer',
    price: 75,
    rating: 4.7,
    reviewsCount: 88,
    category: 'Bottoms',
    description: 'Retro-inspired swim trunks made of water-repellent quick-dry fabric. Mesh brief lining and secure back pocket with drainage eyelet.',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1538329972958-465d6d2144ed?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Lagoon Print', hex: '#06B6D4' },
      { name: 'Sunset Orange', hex: '#F97316' }
    ],
    features: ['Eco-friendly nylon', 'PFC-free DWR coating', '4-way stretch', 'Mesh key pocket']
  },

  // MONSOON COLLECTION
  {
    id: 'm1',
    name: 'HydroShield Storm Parka',
    season: 'monsoon',
    price: 245,
    rating: 4.9,
    reviewsCount: 92,
    category: 'Outerwear',
    description: 'Fully seam-sealed 3-layer shell that blocks torrential downpours while releasing internal body heat. Waterproof zippers throughout.',
    images: [
      'https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Forest Emerald', hex: '#065F46' },
      { name: 'Slate Grey', hex: '#6B7280' },
      { name: 'Thunder Purple', hex: '#581C87' }
    ],
    features: ['20,000mm hydrostatic rating', 'Fully taped seams', 'Adjustable storm hood', 'Underarm vents']
  },
  {
    id: 'm2',
    name: 'Ventilated Packable Anorak',
    season: 'monsoon',
    price: 155,
    rating: 4.7,
    reviewsCount: 78,
    category: 'Outerwear',
    description: 'Ultra-lightweight windproof and showerproof jacket that packs into its own front pouch pocket. Designed with rear mesh cap ventilation.',
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Deep Teal', hex: '#115E59' },
      { name: 'Electric Mustard', hex: '#EAB308' }
    ],
    features: ['Packable construction', 'Water-resistant ripstop', 'Back ventilation panel', 'Reflective trims']
  },
  {
    id: 'm3',
    name: 'Quick-Dry Tactical Pants',
    season: 'monsoon',
    price: 110,
    rating: 4.8,
    reviewsCount: 65,
    category: 'Bottoms',
    description: 'Engineered with quick-drying synthetic fibers and an eco-friendly water-shedding treatment. Comfortable stretch and high durability.',
    images: [
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Dark Charcoal', hex: '#27272A' },
      { name: 'Khaki Clay', hex: '#A1A1AA' }
    ],
    features: ['Hydrophobic fabric', '4-way active stretch', 'Security zip pockets', 'Mud-resistant finish']
  },
  {
    id: 'm4',
    name: 'Urban Torrent Rain Boots',
    season: 'monsoon',
    price: 130,
    rating: 4.9,
    reviewsCount: 84,
    category: 'Footwear',
    description: '100% natural vulcanized rubber boots with an interior moisture-wicking quick-dry jersey lining. Cushioned orthotic footbed.',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'Olive Green', hex: '#1E293B' },
      { name: 'Matte Black', hex: '#09090B' }
    ],
    features: ['100% vulcanized rubber', 'Moisture-wicking lining', 'Self-cleaning treads', 'Heel pull tabs']
  },
  {
    id: 'm5',
    name: 'Windproof Carbon Umbrella',
    season: 'monsoon',
    price: 55,
    rating: 4.8,
    reviewsCount: 110,
    category: 'Accessories',
    description: 'Engineered with an 8-rib carbon fiber frame that flexes under wind loads rather than breaking. Double-canopy design lets wind pass through.',
    images: [
      'https://images.unsplash.com/photo-1529429617329-84d1ec5d57c8?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Midnight Violet', hex: '#4C1D95' },
      { name: 'Dark Forest', hex: '#064E3B' },
      { name: 'Classic Black', hex: '#18181B' }
    ],
    features: ['Carbon fiber frame', 'Double canopy vents', 'Automatic open/close', 'Teflon-coated fabric']
  },
  {
    id: 'm6',
    name: 'Waterproof Dry Backpack 20L',
    season: 'monsoon',
    price: 98,
    rating: 4.6,
    reviewsCount: 47,
    category: 'Accessories',
    description: 'Submersible-grade roll-top backpack made from heavy-duty TPU. Features radio-frequency welded seams and a padded laptop sleeve.',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Safety Yellow', hex: '#EAB308' },
      { name: 'Stealth Grey', hex: '#374151' }
    ],
    features: ['IPX7 Submersible', 'RF welded seams', 'Roll-top enclosure', 'Reflective logo']
  }
];
