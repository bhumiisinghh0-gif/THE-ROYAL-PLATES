export type MenuCategory =
  | 'All'
  | 'Starters'
  | 'Tandoor & Mains'
  | 'Royal Biryanis'
  | 'Desserts'
  | 'Beverages';

export type SpicePreference = 'Mild' | 'Medium' | 'Traditional';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  origin: string;
  price: number;
  description: string;
  ingredients: string;
  dietary: 'Vegetarian' | 'Non-Vegetarian' | 'Vegan';
  glutenFree: boolean;
  spiceLevel: SpicePreference;
  pairing?: string;
  image?: string;
  featured?: boolean;
  courseNote?: string;
}

export interface TastingCourse {
  courseNumber: string;
  title: string;
  dish: string;
  origin: string;
  pairing: string;
}

export interface TastingMenu {
  id: string;
  name: string;
  subtitle: string;
  pricePerGuest: number;
  pairingPrice: number;
  duration: string;
  description: string;
  courses: TastingCourse[];
}

export interface PrivateRoom {
  id: string;
  name: string;
  capacity: string;
  minimumSpend: string;
  setting: string;
  description: string;
  features: string[];
}

export interface CartItem {
  key: string;
  item: MenuItem;
  quantity: number;
  spice: SpicePreference;
  notes: string;
}

export interface SavedOrder {
  id: string;
  createdAt: string;
  fulfillment: 'pickup' | 'delivery';
  customerName: string;
  phone: string;
  address?: string;
  paymentMethod: 'card-on-pickup' | 'cod';
  items: {
    name: string;
    quantity: number;
    spice: SpicePreference;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: string;
}

export interface Reservation {
  id: string;
  createdAt: string;
  guestName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  experience: string;
  dietaryNotes: string;
  status: 'Confirmed';
}

export const HERO_IMAGE = '/src/assets/images/royal_plate_hero_1798005344468.jpg';
export const DINING_ROOM_IMAGE = '/src/assets/images/royal_dining_room_1798005344262.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Starters',
  'Tandoor & Mains',
  'Royal Biryanis',
  'Desserts',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'awadhi-saffron-biryani',
    name: 'Awadhi Saffron Dum Biryani',
    category: 'Royal Biryanis',
    origin: 'Lucknow',
    price: 38,
    description:
      'Aged basmati layered over slow-braised lamb shank, steeped in saffron milk, kewra water, and charred shallots under a pastry-sealed blackened brass handi.',
    ingredients: 'Aged basmati, pasture-raised lamb, Kashmiri saffron, green cardamom, crisp shallots, roasted cashews',
    dietary: 'Non-Vegetarian',
    glutenFree: false,
    spiceLevel: 'Medium',
    pairing: 'Burhani garlic raita & smoky mirchi salan',
    image: '/src/assets/images/dish_saffron_biryani_1798005343993.jpg',
    featured: true,
    courseNote: 'Signature Handi',
  },
  {
    id: 'saffron-malai-paneer',
    name: 'Charred Saffron Malai Paneer',
    category: 'Starters',
    origin: 'Old Delhi',
    price: 24,
    description:
      'House-pressed cottage cheese glazed in saffron cream and roasted cardamom, seared over white oak embers and finished with mint emulsion and crushed pistachio.',
    ingredients: 'House paneer, Kashmiri saffron, hung yogurt, green pistachio, garden mint emulsion, white pepper',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Chilled cucumber & elderflower cooler',
    image: '/src/assets/images/dish_malai_paneer_1798005345139.jpg',
    featured: true,
    courseNote: 'Wood-Fired Starter',
  },
  {
    id: 'lucknowi-galouti-kebab',
    name: 'Lucknowi Galouti Kebab',
    category: 'Starters',
    origin: 'Awadh',
    price: 29,
    description:
      'Velvet-minced lamb marinated in thirty-two roasted court spices and raw papaya, seared on clarified butter over flaky warqi paratha with pickled rose shallots.',
    ingredients: 'Fine-minced lamb, rosewater, clove smoke, saffron warqi paratha, pickled shallots, herb oil',
    dietary: 'Non-Vegetarian',
    glutenFree: false,
    spiceLevel: 'Medium',
    pairing: 'Smoked black plum tamarind glaze',
    image: '/src/assets/images/dish_galouti_kebab_1798005345707.jpg',
    featured: true,
    courseNote: 'Royal Court Classic',
  },
  {
    id: 'pistachio-saffron-kulfi',
    name: 'Cardamom Pistachio Kulfi',
    category: 'Desserts',
    origin: 'Jaipur',
    price: 18,
    description:
      'Slow-reduced milk kulfi folded with toasted Iranian pistachio and crushed green cardamom, set over warm saffron rabri with Damascus rose petals and slivered almonds.',
    ingredients: 'Reduced buffalo milk, Iranian pistachio, saffron rabri, green cardamom, Damascus rose petals, almonds',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Single-estate Assam first-flush tea',
    image: '/src/assets/images/dish_saffron_kulfi_1798005345027.jpg',
    featured: true,
    courseNote: 'Patisserie Finish',
  },
  {
    id: 'smoked-burrata-chaat',
    name: 'Crisp Lotus & Fig Chaat',
    category: 'Starters',
    origin: 'Rajasthan',
    price: 21,
    description:
      'Delicate flash-crisped lotus stem paired with caramelized black figs, whipped saffron yogurt, roasted cumin dust, and pomegranate reduction.',
    ingredients: 'Lotus stem, black fig, hung yogurt, pomegranate molasses, roasted cumin, micro cilantro',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Sparkling ginger & lime shrub',
  },
  {
    id: 'malabar-scallop-moilee',
    name: 'Malabar Seared Scallops',
    category: 'Starters',
    origin: 'Kochi',
    price: 32,
    description:
      'Diver scallops caramelized in brown butter and rested in a silky golden coconut-turmeric broth scented with curry leaf, ginger, and kokum.',
    ingredients: 'Diver scallops, first-press coconut milk, fresh curry leaf, green chili, wild turmeric, ginger',
    dietary: 'Non-Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Crisp mineral Chenin Blanc',
  },
  {
    id: 'shahi-dal-makhani',
    name: 'Twenty-Four Hour Dal Makhani',
    category: 'Tandoor & Mains',
    origin: 'Punjab',
    price: 24,
    description:
      'Whole black urad lentils simmered overnight over fading tandoor coals with heirloom tomato passata, cultured white butter, and smoked fenugreek.',
    ingredients: 'Black urad dal, heirloom tomato, cultured butter, kasuri methi, cream, ginger julienne',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Charred garlic & sesame naan',
  },
  {
    id: 'nizami-lamb-rogan-josh',
    name: 'Kashmiri Lamb Rogan Josh',
    category: 'Tandoor & Mains',
    origin: 'Srinagar',
    price: 42,
    description:
      'Grass-fed lamb braised slowly with Kashmiri red chili, fennel seed, dried ginger, and alkanet-infused ghee for a deep crimson, aromatic gravy.',
    ingredients: 'Lamb shoulder, Kashmiri chili, fennel powder, dry ginger, black cardamom, saffron ghee',
    dietary: 'Non-Vegetarian',
    glutenFree: true,
    spiceLevel: 'Traditional',
    pairing: 'Flaky saffron laccha paratha',
  },
  {
    id: 'tandoori-murgh-musallam',
    name: 'Smoked Murgh Makhani',
    category: 'Tandoor & Mains',
    origin: 'New Delhi',
    price: 34,
    description:
      'Char-grilled free-range chicken thigh folded into a velvety roasted tomato and cashew velvet sauce brightened with green cardamom and honey.',
    ingredients: 'Free-range chicken, charred Roma tomato, roasted cashew, fenugreek leaf, cardamom, cultured butter',
    dietary: 'Non-Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
    pairing: 'Truffle butter tandoori roti',
  },
  {
    id: 'jackfruit-dum-handi',
    name: 'Subz Jackfruit Dum Handi',
    category: 'Tandoor & Mains',
    origin: 'Hyderabad',
    price: 27,
    description:
      'Young heirloom jackfruit, charred baby eggplant, and baby potatoes braised in toasted sesame, peanut, and tamarind gravy under a sealed lid.',
    ingredients: 'Young jackfruit, baby eggplant, white sesame, roasted peanut, tamarind, curry leaf',
    dietary: 'Vegan',
    glutenFree: true,
    spiceLevel: 'Medium',
    pairing: 'Steamed jeera basmati rice',
  },
  {
    id: 'hyderabadi-jackfruit-biryani',
    name: 'Nizami Subz Dum Biryani',
    category: 'Royal Biryanis',
    origin: 'Hyderabad',
    price: 31,
    description:
      'Fragrant basmati slow-cooked with saffron-braised young jackfruit, charred artichokes, fresh mint, caramelized onion, and rosewater.',
    ingredients: 'Aged basmati, young jackfruit, charred artichoke, mint, coriander, saffron milk, rosewater',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Medium',
    pairing: 'Roasted cumin & cucumber raita',
  },
  {
    id: 'coastal-prawn-biryani',
    name: 'Malabar King Prawn Biryani',
    category: 'Royal Biryanis',
    origin: 'Thalassery',
    price: 41,
    description:
      'Short-grain kaima rice layered with black-pepper-seared tiger prawns, toasted coconut slivers, saffron, raisins, and browned shallot butter.',
    ingredients: 'Kaima rice, wild tiger prawns, Tellicherry pepper, golden raisins, shallots, ghee',
    dietary: 'Non-Vegetarian',
    glutenFree: true,
    spiceLevel: 'Medium',
    pairing: 'Charred lime & pickled chili relish',
  },
  {
    id: 'dark-chocolate-chai-tart',
    name: 'Single-Origin Masala Chai Tart',
    category: 'Desserts',
    origin: 'Darjeeling',
    price: 17,
    description:
      'Bittersweet 70% dark chocolate ganache steeped in black cardamom, clove, and Assam tea inside a salted almond sable shell with smoked caramel.',
    ingredients: '70% cacao, Assam tea, black cardamom, clove, almond flour, sea salt caramel',
    dietary: 'Vegetarian',
    glutenFree: false,
    spiceLevel: 'Mild',
    pairing: 'Aged tawny port or cardamom espresso',
  },
  {
    id: 'warm-gulab-brioche',
    name: 'Saffron Rose Shahi Tukda',
    category: 'Desserts',
    origin: 'Old Delhi',
    price: 16,
    description:
      'Clarified-butter toasted brioche soaked in warm saffron and orange blossom syrup, layered with cardamom cream and toasted pine nuts.',
    ingredients: 'Artisan brioche, saffron syrup, orange blossom, clotted cream, pine nuts, silver leaf',
    dietary: 'Vegetarian',
    glutenFree: false,
    spiceLevel: 'Mild',
    pairing: 'Spiced Nilgiri oolong',
  },
  {
    id: 'saffron-rose-elixir',
    name: 'Saffron & Smoked Rose Spritz',
    category: 'Beverages',
    origin: 'House Bar',
    price: 14,
    description:
      'Zero-proof botanical aperitif blending Kashmiri saffron infusion, organic damask rose hydrosol, green cardamom bitter, and dry sparkling tonic.',
    ingredients: 'Saffron tea, damask rose hydrosol, cardamom distillate, lime peel, dry tonic',
    dietary: 'Vegan',
    glutenFree: true,
    spiceLevel: 'Mild',
  },
  {
    id: 'smoked-mango-lassi',
    name: 'Alphonso Mango & Cardamom Lassi',
    category: 'Beverages',
    origin: 'Ratnagiri',
    price: 12,
    description:
      'Silky cultured yogurt whisked with ripe Alphonso mango purée, freshly cracked green cardamom, and a whisper of toasted pistachio.',
    ingredients: 'Alphonso mango, cultured yogurt, green cardamom, roasted pistachio, blossom honey',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
  },
  {
    id: 'darjeeling-royal-chai',
    name: 'Spiced Brass-Kettle Chai',
    category: 'Beverages',
    origin: 'Assam',
    price: 10,
    description:
      'Whole-leaf Assam tea slowly brewed with crushed green cardamom, fresh ginger root, Ceylon cinnamon, and organic whole milk.',
    ingredients: 'Assam CTC & loose leaf, fresh ginger, green cardamom, Ceylon cinnamon, organic milk',
    dietary: 'Vegetarian',
    glutenFree: true,
    spiceLevel: 'Mild',
  },
];

export const TASTING_MENUS: TastingMenu[] = [
  {
    id: 'imperial-seven-course',
    name: 'The Imperial Seven-Course Tasting',
    subtitle: 'Regional Royal Kitchens Across Northern & Coastal India',
    pricePerGuest: 145,
    pairingPrice: 75,
    duration: '2.5 hours',
    description:
      'A ceremonial progression inspired by archival palace banquets—opening with fragrant street-inspired amuse-bouche and concluding with sealed dum biryani and hand-pulled kulfi.',
    courses: [
      {
        courseNumber: '01',
        title: 'Amuse-Bouche',
        dish: 'Saffron Corn Shorba & Crisp Lotus Chip',
        origin: 'Jaipur',
        pairing: 'Sparkling ginger & lime shrub',
      },
      {
        courseNumber: '02',
        title: 'First Course',
        dish: 'Lucknowi Galouti Kebab on Warqi Paratha',
        origin: 'Awadh',
        pairing: 'Dry Riesling, Alsace',
      },
      {
        courseNumber: '03',
        title: 'Coastal Course',
        dish: 'Malabar Seared Scallop in Turmeric Moilee',
        origin: 'Kochi',
        pairing: 'Chenin Blanc, Loire Valley',
      },
      {
        courseNumber: '04',
        title: 'Palate Cleanser',
        dish: 'Black Plum & Smoked Cumin Sorbet',
        origin: 'House Kitchen',
        pairing: 'Chilled hibiscus infusion',
      },
      {
        courseNumber: '05',
        title: 'Tandoor Course',
        dish: 'Charred Lamb Chop with Mint & Pistachio Crust',
        origin: 'Old Delhi',
        pairing: 'Syrah, Northern Rhône',
      },
      {
        courseNumber: '06',
        title: 'Royal Dum Course',
        dish: 'Sealed Awadhi Saffron Dum Biryani & Dal Makhani',
        origin: 'Lucknow',
        pairing: 'Tempranillo Reserva, Rioja',
      },
      {
        courseNumber: '07',
        title: 'Patisserie Finish',
        dish: 'Cardamom Pistachio Kulfi with Saffron Rabri',
        origin: 'Jaipur',
        pairing: 'Sauternes or Assam First Flush',
      },
    ],
  },
  {
    id: 'botanical-palace',
    name: 'The Botanical Palace Tasting',
    subtitle: 'Seasonal Vegetarian & Heirloom Grain Progression',
    pricePerGuest: 120,
    pairingPrice: 65,
    duration: '2.25 hours',
    description:
      'Celebrating India’s centuries-old vegetarian royal courts—pairing heirloom produce, house-pressed cheeses, and wood-fired root vegetables with rare single-estate teas or natural wines.',
    courses: [
      {
        courseNumber: '01',
        title: 'Amuse-Bouche',
        dish: 'Roasted Heirloom Tomato & Curry Leaf Consommé',
        origin: 'Mysore',
        pairing: 'Rosemary & citrus tonic',
      },
      {
        courseNumber: '02',
        title: 'First Course',
        dish: 'Crisp Lotus Stem & Caramelized Black Fig Chaat',
        origin: 'Rajasthan',
        pairing: 'Crémant de Loire Brut',
      },
      {
        courseNumber: '03',
        title: 'Ember Course',
        dish: 'Charred Saffron Malai Paneer & Mint Emulsion',
        origin: 'Old Delhi',
        pairing: 'Grüner Veltliner, Wachau',
      },
      {
        courseNumber: '04',
        title: 'Palate Cleanser',
        dish: 'Green Mango & Pink Peppercorn Granita',
        origin: 'Konkan',
        pairing: 'Chilled jasmine silver needle',
      },
      {
        courseNumber: '05',
        title: 'Heritage Course',
        dish: 'Truffled Jackfruit Handi & Smoked Burrata Kulcha',
        origin: 'Hyderabad',
        pairing: 'Pinot Noir, Willamette',
      },
      {
        courseNumber: '06',
        title: 'Royal Dum Course',
        dish: 'Nizami Subz Dum Biryani & 24-Hour Dal Makhani',
        origin: 'Punjab',
        pairing: 'Spiced Darjeeling second flush',
      },
      {
        courseNumber: '07',
        title: 'Patisserie Finish',
        dish: 'Single-Origin Masala Chai Dark Chocolate Tart',
        origin: 'Darjeeling',
        pairing: 'Aged tawny port or spiced chai',
      },
    ],
  },
];

export const PRIVATE_ROOMS: PrivateRoom[] = [
  {
    id: 'velvet-conservatory',
    name: 'The Velvet Conservatory',
    capacity: '8 to 14 guests',
    minimumSpend: '$1,800 minimum',
    setting: 'Candlelit walnut salon',
    description:
      'Enclosed behind hand-pierced brass lattice screens, our primary private salon offers dedicated sommelier service and custom printed tasting menus.',
    features: ['Single monolithic slate table', 'Dedicated captain & sommelier', 'Custom menu calligraphy'],
  },
  {
    id: 'brass-courtyard',
    name: 'The Brass Courtyard',
    capacity: '16 to 28 guests',
    minimumSpend: '$3,600 minimum',
    setting: 'Semi-private arched gallery',
    description:
      'Designed for milestone dinners, family celebrations, and executive hospitality with long linen tables and private bar service.',
    features: ['Private welcome cocktail hour', 'Customizable seating plan', 'Discreet acoustic isolation'],
  },
  {
    id: 'chefs-vault',
    name: 'The Chef’s Spice Vault',
    capacity: '4 to 6 guests',
    minimumSpend: '$950 minimum',
    setting: 'Kitchen-facing tasting counter',
    description:
      'An intimate table overlooking the sealed clay tandoors and spice grinding station, hosted directly by Chef Devika Rao and our senior cooks.',
    features: ['Table-side handi unsealing', 'Nine-course archival menu', 'Signed spice blending notes'],
  },
];

export const HERITAGE_PILLARS = [
  {
    index: '01.',
    title: 'Sealed Dum Cooking',
    description:
      'Every biryani and braise is sealed with wheat dough inside heavy blackened brass vessels, allowing steam, saffron, and bone marrow to slowly perfume every grain without rushing.',
  },
  {
    index: '02.',
    title: 'Estate-Grown Spices',
    description:
      'Whole Kashmiri saffron, Tellicherry black pepper, and green Idukki cardamom are sourced directly from single-harvest estates and dry-roasted in small stone-ground batches each afternoon.',
  },
  {
    index: '03.',
    title: 'Brass & White Oak Fire',
    description:
      'Our custom clay tandoors burn seasoned white oak and fruitwood embers rather than gas, lending a restrained smokiness that frames delicate cream marinades and heirloom vegetables.',
  },
];

export const PRESS_QUOTES = [
  {
    quote:
      'The dough-sealed Awadhi handi opened at the table releases the cleanest saffron and cardamom aroma in the city—unhurried cooking done with extraordinary restraint.',
    author: 'Priya Menon',
    role: 'Senior Dining Critic, The Metropolitan Table',
  },
  {
    quote:
      'What stood out during our anniversary dinner was the pacing. Each course arrived warm from the ember grill without crowding the table or rushing the conversation.',
    author: 'David Alverez',
    role: 'Private Dining Guest, Velvet Conservatory',
  },
];
