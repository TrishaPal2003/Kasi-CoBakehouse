import type { CategoryId, MenuItem, ShopConfig } from '@/types/menu';

export const shopConfig: ShopConfig = {
  name: 'Kasi & Co. Bakehouse',
  tagline: 'Fresh pies, vetkoek, koeksisters & break-time combos. Order ahead on WhatsApp and collect at Gate 2.',
  whatsappNumber: '27825550148', // CHANGE
  phoneNumber: '+27 11 555 0148', // CHANGE
  address: '42 Industria Road, Isando, Kempton Park, 1600',
  landmarkNote: 'Opposite Gate 2 main entrance, right next to the red-brick security kiosk and taxi drop-off bay.',
  googleMapsUrl: 'https://maps.google.com/?q=Isando+Kempton+Park+South+Africa',
  timezone: 'Africa/Johannesburg',
  siteUrl: 'https://your-domain.vercel.app', // CHANGE after deploy
  hours: [
    { longLabel: 'Monday – Friday', days: 'Mon–Fri', open: '06:30', close: '17:30', dayIndices: [1, 2, 3, 4, 5] },
    { longLabel: 'Saturday', days: 'Sat', open: '07:30', close: '14:00', dayIndices: [6] },
  ],
  attribution: { label: 'Kasi Digital Studio', url: 'https://kasiandco.co.za' }, // CHANGE to your agency
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'under-20', label: 'Under R20' },
  { id: 'combos', label: 'Tea-Time Combos' },
  { id: 'pastries', label: 'Cakes & Pastries' },
  { id: 'sweets', label: 'Sweets & Chocolates' },
  { id: 'drinks', label: 'Cold Drinks' },
  { id: 'share-packs', label: 'Share Packs' },
];

export const menuItems: MenuItem[] = [
  { id: 'combo-pie', name: 'Pie & 330ml Cold Drink Combo', description: 'Golden flaky pepper steak or chicken pie paired with a chilled 330ml fizzy can.', priceZar: 32, category: 'combos', badge: 'Popular', isAvailable: true },
  { id: 'combo-vetkoek', name: '2x Vetkoek & Mince + Tea/Coffee', description: 'Two warm, fluffy vetkoek filled with savoury spiced beef mince and a hot brew.', priceZar: 35, category: 'combos', badge: 'Best Value', isAvailable: true },
  { id: 'combo-sausage', name: 'Sausage Roll & 300ml Juice', description: 'Crisp puff-pastry pork sausage roll served with a 100% fruit juice.', priceZar: 28, category: 'combos', isAvailable: true },
  { id: 'pastry-doughnut', name: 'Fresh Cream Doughnut', description: 'Soft sugar-dusted doughnut piped generously with whipped fresh cream and jam.', priceZar: 18, category: 'pastries', badge: 'Fresh Daily', isAvailable: true },
  { id: 'pastry-koeksisters', name: 'Traditional Koeksisters — 2 Pack', description: 'Crispy plaited dough soaked in ice-cold spiced syrup.', priceZar: 15, category: 'pastries', badge: 'Popular', isAvailable: true },
  { id: 'pastry-peppermint', name: 'Peppermint Crisp Tart Slice', description: 'Layered tennis biscuits, caramel treat, whipped cream, and crushed peppermint.', priceZar: 24, category: 'pastries', isAvailable: true },
  { id: 'pastry-muffin', name: 'Chocolate Muffin', description: 'Rich double-choc bakery muffin baked fresh every morning.', priceZar: 16, category: 'pastries', isAvailable: false },
  { id: 'sweet-coconut', name: 'Homemade Coconut Ice — 100g', description: 'Classic pink-and-white condensed milk coconut squares.', priceZar: 14, category: 'sweets', isAvailable: true },
  { id: 'sweet-fudge', name: 'Assorted Fudge Squares — 4 Pack', description: 'Melt-in-the-mouth vanilla and caramel butter fudge pieces.', priceZar: 20, category: 'sweets', badge: 'Best Value', isAvailable: true },
  { id: 'sweet-milktart', name: 'Milk Tartlets — 2 Pack', description: 'Silky cinnamon-dusted melktert custard in crisp shortcrust shells.', priceZar: 18, category: 'sweets', badge: 'Fresh Daily', isAvailable: true },
  { id: 'drink-fizzy', name: '330ml Assorted Fizzy Can', description: 'Ice-cold Coke, Fanta Orange, Cream Soda, or Stoney Ginger Beer.', priceZar: 15, category: 'drinks', isAvailable: true },
  { id: 'drink-water', name: '500ml Still Water', description: 'Chilled purified spring water.', priceZar: 12, category: 'drinks', isAvailable: true },
  { id: 'drink-juice', name: '300ml 100% Fruit Juice', description: 'Mango, guava, or breakfast punch with no added sugar.', priceZar: 16, category: 'drinks', isAvailable: true },
  { id: 'share-sweets', name: 'Shift Break Sweet Box — 12 Pieces', description: 'Mix of koeksisters, fudge squares, and coconut ice to share with the crew.', priceZar: 55, category: 'share-packs', badge: 'Web Special', isAvailable: true },
  { id: 'share-pastry', name: 'Office & Team Pastry Platter — 8 Assorted', description: 'Four fresh cream doughnuts, two milk tartlets, and two chocolate muffins.', priceZar: 95, category: 'share-packs', isAvailable: true },
];
