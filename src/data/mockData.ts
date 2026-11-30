import { Complaint, WasteItem, WaterTip, QuizQuestion } from '../types';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-2026-081',
    title: 'Severe Main Pipeline Burst Flooding 4th Cross Road',
    category: 'water-leak',
    urgency: 'critical',
    status: 'in-progress',
    location: '4th Cross, Greenview Layout, Near City Park',
    wardOrZone: 'Ward 14 - South Sector',
    description: 'Clean drinking water has been gushing out onto the street since 6:00 AM due to a ruptured underground main pipe. Thousands of liters of precious treated water are going to waste and damaging the tarmac.',
    reportedBy: 'Aarav Sharma',
    isAnonymous: false,
    createdAt: '2026-11-27T07:15:00Z',
    upvotes: 42,
    hasUpvoted: false,
    imageUrl: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
    comments: [
      {
        id: 'c1',
        author: 'Water Board Rapid Action',
        authorRole: 'Municipal Officer',
        text: 'Maintenance team dispatched. Main valve isolated at 09:30 AM. Replacement sleeve being welded.',
        timestamp: '2026-11-27T09:40:00Z'
      },
      {
        id: 'c2',
        author: 'Priya Mehta',
        authorRole: 'Citizen',
        text: 'Glad to see the team arrived! Please ensure road surface is repaired as well.',
        timestamp: '2026-11-27T10:15:00Z'
      }
    ]
  },
  {
    id: 'CMP-2026-079',
    title: 'Commercial Construction Debris & Plastic Dumped Near Lake Bed',
    category: 'illegal-dumping',
    urgency: 'high',
    status: 'under-review',
    location: 'North Lake Shoreline, off Ring Road bypass',
    wardOrZone: 'Ward 22 - Wetland Buffer Zone',
    description: 'Truckloads of concrete rubble, broken tiles, and plastic packaging were dumped overnight right along the wetland boundary. This is blocking natural storm runoff and threatening migratory bird nesting spots.',
    reportedBy: 'EcoWarriors Volunteer',
    isAnonymous: false,
    createdAt: '2026-11-26T18:40:00Z',
    upvotes: 68,
    hasUpvoted: true,
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
    comments: [
      {
        id: 'c3',
        author: 'Environmental Enforcement Squad',
        authorRole: 'Municipal Officer',
        text: 'Notice issued to nearby building sites for CCTV footage. Cleanup dumper truck scheduled for Saturday.',
        timestamp: '2026-11-27T08:20:00Z'
      }
    ]
  },
  {
    id: 'CMP-2026-074',
    title: 'Overflowing Community Garbage Dumpster Attracting Strays',
    category: 'overflowing-bin',
    urgency: 'medium',
    status: 'resolved',
    location: 'Market Road Junction, opposite Fresh Mart',
    wardOrZone: 'Ward 08 - Central Market',
    description: 'The twin dry/wet bins have not been cleared for 3 consecutive days. Wet waste is decomposing and spilling onto pedestrian sidewalks.',
    reportedBy: 'Kavita Sundaram',
    isAnonymous: false,
    createdAt: '2026-11-25T14:10:00Z',
    upvotes: 29,
    hasUpvoted: false,
    imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80',
    resolutionNotes: 'Sanitation truck cleared the bins on Nov 26 morning. Twin larger bins with closed lids installed.',
    resolvedAt: '2026-11-26T11:00:00Z',
    comments: [
      {
        id: 'c4',
        author: 'Sanitation Dept',
        authorRole: 'Municipal Officer',
        text: 'Area cleared and disinfected with bleaching powder. Increased pickup frequency to daily.',
        timestamp: '2026-11-26T11:05:00Z'
      }
    ]
  },
  {
    id: 'CMP-2026-068',
    title: 'Discolored, Odorous Tap Water Supply in Residential Blocks C & D',
    category: 'water-contamination',
    urgency: 'critical',
    status: 'in-progress',
    location: 'Sunshine Heights, 12th Avenue',
    wardOrZone: 'Ward 05 - West Suburb',
    description: 'Tap water has had a noticeable yellowish tint and strong chemical odor since yesterday evening. Residents cannot use it for cooking or drinking.',
    reportedBy: 'Anonymous Resident',
    isAnonymous: true,
    createdAt: '2026-11-26T19:30:00Z',
    upvotes: 54,
    hasUpvoted: false,
    imageUrl: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
    comments: [
      {
        id: 'c5',
        author: 'Public Health Lab',
        authorRole: 'Municipal Officer',
        text: 'Water samples collected for microbiological & chlorine analysis. Overhead reservoir cleaning initiated.',
        timestamp: '2026-11-27T08:00:00Z'
      }
    ]
  },
  {
    id: 'CMP-2026-061',
    title: 'Stormwater Drain Blocked by Single-Use Plastic Waste',
    category: 'clogged-drain',
    urgency: 'high',
    status: 'pending',
    location: 'Underpass on Old Airport Highway',
    wardOrZone: 'Ward 17 - Eastern Corridor',
    description: 'Culvert grates are choked with single-use plastic bags, beverage bottles, and thermocol packaging. With rain forecast this weekend, this underpass will submerge if not desilted immediately.',
    reportedBy: 'Rajesh Nambiar',
    isAnonymous: false,
    createdAt: '2026-11-27T11:00:00Z',
    upvotes: 38,
    hasUpvoted: false,
    imageUrl: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=800&q=80',
    comments: []
  }
];

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'w1',
    name: 'Vegetable & Fruit Peels',
    category: 'Organic / Wet',
    bin: 'organic',
    binColor: 'bg-emerald-500',
    decompositionTime: '2 - 4 weeks',
    instructions: 'Home compostable. Keep separate from plastics. Ideal for nutrient-rich garden manure.',
    iconName: 'Apple',
    recyclable: true
  },
  {
    id: 'w2',
    name: 'Plastic PET Bottles & Jugs',
    category: 'Dry Recyclables',
    bin: 'recyclable',
    binColor: 'bg-blue-500',
    decompositionTime: '450 years',
    instructions: 'Rinse with leftover water, squash to save space, replace cap, and place in dry bin.',
    iconName: 'Wine',
    recyclable: true
  },
  {
    id: 'w3',
    name: 'Cardboard & Paper Boxes',
    category: 'Dry Recyclables',
    bin: 'recyclable',
    binColor: 'bg-blue-500',
    decompositionTime: '2 - 3 months',
    instructions: 'Flatten boxes to reduce volume. Keep dry. Greasy pizza boxes must go to organic/compost.',
    iconName: 'Package',
    recyclable: true
  },
  {
    id: 'w4',
    name: 'Lithium & Alkaline Batteries',
    category: 'Hazardous',
    bin: 'hazardous',
    binColor: 'bg-amber-600',
    decompositionTime: '100+ years (leaches heavy metals)',
    instructions: 'Tape battery terminals. Drop off at certified E-waste collection centers or battery drop boxes.',
    iconName: 'BatteryCharging',
    recyclable: true
  },
  {
    id: 'w5',
    name: 'Expired Medicines & Blister Packs',
    category: 'Hazardous',
    bin: 'hazardous',
    binColor: 'bg-rose-500',
    decompositionTime: 'Non-biodegradable chemicals',
    instructions: 'Never flush down toilet or sink! Return to pharmacy take-back bins or hazardous waste depots.',
    iconName: 'Pill',
    recyclable: false
  },
  {
    id: 'w6',
    name: 'Glass Jars & Bottles',
    category: 'Dry Recyclables',
    bin: 'recyclable',
    binColor: 'bg-blue-500',
    decompositionTime: '1,000,000+ years',
    instructions: '100% endlessly recyclable. Rinse clean, remove metal caps (recycle separately).',
    iconName: 'GlassWater',
    recyclable: true
  },
  {
    id: 'w7',
    name: 'Old Smartphone & Chargers',
    category: 'E-Waste',
    bin: 'hazardous',
    binColor: 'bg-purple-600',
    decompositionTime: 'Indefinite',
    instructions: 'E-waste carries gold, copper & toxic lead. Book an authorized e-waste pickup or drop at tech kiosks.',
    iconName: 'Smartphone',
    recyclable: true
  },
  {
    id: 'w8',
    name: 'Coffee Grounds & Tea Bags',
    category: 'Organic / Wet',
    bin: 'organic',
    binColor: 'bg-emerald-500',
    decompositionTime: '1 - 3 months',
    instructions: 'Check that tea bag contains no synthetic mesh. Great nitrogen booster for soil compost.',
    iconName: 'Coffee',
    recyclable: true
  },
  {
    id: 'w9',
    name: 'Aluminum & Tin Cans',
    category: 'Dry Recyclables',
    bin: 'recyclable',
    binColor: 'bg-blue-500',
    decompositionTime: '200 - 500 years',
    instructions: 'Rinse out food residue. Aluminum recycling saves 95% energy compared to raw ore mining.',
    iconName: 'Cylinder',
    recyclable: true
  },
  {
    id: 'w10',
    name: 'Sanitary Pads & Diapers',
    category: 'General / Sanitary',
    bin: 'residual',
    binColor: 'bg-slate-600',
    decompositionTime: '500+ years',
    instructions: 'Wrap tightly in marked paper. Must be sent for scientific high-temperature incineration.',
    iconName: 'ShieldAlert',
    recyclable: false
  }
];

export const WATER_TIPS: WaterTip[] = [
  {
    id: 't1',
    title: 'Turn Off Tap While Brushing Teeth',
    description: 'Leaving the tap running wastes up to 6 liters per minute. Turn it on only when rinsing your mouth.',
    room: 'bathroom',
    litersSavedPerDay: 24,
    difficulty: 'Easy',
    impact: 'Save ~8,700 Liters / year'
  },
  {
    id: 't2',
    title: 'Install Aerators on Bathroom & Kitchen Taps',
    description: 'Inexpensive aerators mix air with water flow, reducing output by 30-50% without losing pressure sensation.',
    room: 'bathroom',
    litersSavedPerDay: 40,
    difficulty: 'Easy',
    impact: 'Cuts sink water usage by nearly half'
  },
  {
    id: 't3',
    title: 'Fix Hidden Toilet Flapper Leaks',
    description: 'A silent leaky toilet flapper valve can waste 200–500 liters every single day. Put food coloring in tank to test.',
    room: 'bathroom',
    litersSavedPerDay: 180,
    difficulty: 'Moderate',
    impact: 'Stops massive silent household losses'
  },
  {
    id: 't4',
    title: 'Wash Veggies & Fruits in a Basin, Not Under Running Water',
    description: 'Submerge produce in a water bowl. Reuse the rinse water immediately to hydrate potted indoor plants.',
    room: 'kitchen',
    litersSavedPerDay: 15,
    difficulty: 'Easy',
    impact: 'Double utility of every drop'
  },
  {
    id: 't5',
    title: 'Full Loads Only for Washing Machine & Dishwasher',
    description: 'Half loads consume almost identical water and electricity. Wait until you have a full drum before starting cycles.',
    room: 'laundry',
    litersSavedPerDay: 45,
    difficulty: 'Easy',
    impact: 'Saves water + energy bills'
  },
  {
    id: 't6',
    title: 'Rooftop Rainwater Harvesting Barrel',
    description: 'Channel roof downspouts through a basic mesh filter into a rain barrel. Store thousands of liters for garden & floor washing.',
    room: 'garden',
    litersSavedPerDay: 80,
    difficulty: 'Moderate',
    impact: 'Free, clean non-potable water buffer'
  },
  {
    id: 't7',
    title: 'Water Plants Early Morning or Late Evening',
    description: 'Watering under midday sun causes 30-40% water evaporation before moisture ever reaches the root zone.',
    room: 'garden',
    litersSavedPerDay: 30,
    difficulty: 'Easy',
    impact: 'Deeper root hydration & zero waste'
  },
  {
    id: 't8',
    title: 'Drip Irrigation Instead of Sprinklers',
    description: 'Micro-drip irrigation delivers water directly to soil roots with 90% efficiency compared to broadcast sprinklers.',
    room: 'garden',
    litersSavedPerDay: 60,
    difficulty: 'Advanced',
    impact: 'Reduces garden consumption by 50%'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'How much of the Earth’s total water is available as fresh, accessible drinking water?',
    options: ['Less than 1%', 'About 5%', 'Around 15%', 'Nearly 25%'],
    correctAnswer: 0,
    explanation: 'While 71% of Earth is water, 97% is saline ocean water and over 2% is locked in glaciers, leaving less than 1% as accessible freshwater.'
  },
  {
    id: 2,
    question: 'What is the most environmentally responsible option in the 5R Waste Hierarchy?',
    options: ['Recycle', 'Refuse (avoiding unnecessary consumption)', 'Incinerate', 'Landfill'],
    correctAnswer: 1,
    explanation: 'Refusing single-use or unnecessary items stops waste before it is ever manufactured or transported, ranking highest in ecological priority.'
  },
  {
    id: 3,
    question: 'How long does a standard plastic bottle take to decompose in nature?',
    options: ['5 to 10 years', '50 years', 'Around 450 years', '10,000 years'],
    correctAnswer: 2,
    explanation: 'PET plastics break down into toxic microplastics over roughly 450 years, contaminating soil and aquatic food chains.'
  },
  {
    id: 4,
    question: 'How much water does a single dripping faucet (1 drop per second) waste over a year?',
    options: ['About 50 liters', 'Roughly 300 liters', 'Over 3,000 liters', 'Over 11,000 liters'],
    correctAnswer: 3,
    explanation: 'A drip at just 1 drop per second wastes roughly 30 liters daily, accumulating to more than 11,000 liters of treated drinking water per year!'
  },
  {
    id: 5,
    question: 'Which bin should pizza boxes with grease and leftover cheese be placed into?',
    options: ['Blue Recyclable Bin', 'Green Organic / Compost Bin', 'Red Hazardous Bin', 'E-waste Drop Box'],
    correctAnswer: 1,
    explanation: 'Food oils and cheese fats ruin the paper recycling pulp process. Greasy cardboard should be composted or put in organic waste, not clean recycling.'
  }
];

export const ECO_STATS = [
  { label: 'Global Municipal Waste / Year', value: '2.12 Billion', unit: 'Tons', trend: '+15% by 2030', color: 'from-amber-500 to-orange-600' },
  { label: 'Global Freshwater Scarcity', value: '2.2 Billion', unit: 'People Affected', trend: 'Severe stress', color: 'from-cyan-500 to-blue-600' },
  { label: 'Untreated Wastewater Dumped', value: '80%', unit: 'Global Volume', trend: 'Enters rivers & seas', color: 'from-rose-500 to-red-600' },
  { label: 'Plastics Recycled Globally', value: 'Only 9%', unit: 'Actual Rate', trend: '91% dumped or burned', color: 'from-emerald-500 to-teal-600' },
];
