// All mock data for the demo. Nothing here is real.

export const products = {
  suncream:  { id: 'suncream',  store: 'food',  name: 'Sun cream SPF 50',     detail: '200 ml',    price: 6.5,  barcode: '2000000000015' },
  lollies:   { id: 'lollies',   store: 'food',  name: 'Mango ice lollies',    detail: '6 pack',    price: 2.4,  barcode: '2000000000022' },
  towel:     { id: 'towel',     store: 'style', name: 'Striped beach towel',  detail: 'Cotton',    price: 12,   sizes: ['Small', 'Large'] },
  swim:      { id: 'swim',      store: 'style', name: 'Kids’ swim shorts',    detail: 'Quick dry', price: 9,    sizes: ['5-6', '7-8', '9-10'] },
  crackers:  { id: 'crackers',  store: 'food',  name: 'Mini cheese crackers', detail: '6 pack',    price: 1.8,  barcode: '2000000000039' },
  juice:     { id: 'juice',     store: 'food',  name: 'Apple juice cartons',  detail: '3 pack',    price: 1.35, barcode: '2000000000046' },
  polo:      { id: 'polo',      store: 'style', name: 'School polo shirts',   detail: '2 pack',    price: 8,    sizes: ['5-6', '7-8', '9-10'] },
  trousers:  { id: 'trousers',  store: 'style', name: 'School trousers',      detail: 'Regular',   price: 11,   sizes: ['5-6', '7-8', '9-10'] },
  nappies:   { id: 'nappies',   store: 'food',  name: 'Newborn nappies',      detail: '48 pack',   price: 5.75, barcode: '2000000000053' },
  wipes:     { id: 'wipes',     store: 'food',  name: 'Water baby wipes',     detail: '60 pack',   price: 1.1,  barcode: '2000000000060' },
  sleepsuit: { id: 'sleepsuit', store: 'style', name: 'Cotton sleepsuits',    detail: '3 pack',    price: 13,   sizes: ['Newborn', '0-3 m', '3-6 m'] },
  muslin:    { id: 'muslin',    store: 'style', name: 'Muslin squares',       detail: '4 pack',    price: 8,    sizes: ['One size'] },
  milk:      { id: 'milk',      store: 'food',  name: 'Semi-skimmed milk',    detail: '2 litres',  price: 1.45, barcode: '2000000000077' },
  bananas:   { id: 'bananas',   store: 'food',  name: 'Bananas',              detail: '5 pack',    price: 0.95, barcode: '2000000000084' },
};

export const plans = {
  sun:     { id: 'sun',     title: 'A week in the sun',  products: ['suncream', 'towel', 'lollies', 'swim'] },
  school:  { id: 'school',  title: 'Back to school',     products: ['crackers', 'polo', 'juice', 'trousers'] },
  baby:    { id: 'baby',    title: 'A new arrival',      products: ['nappies', 'sleepsuit', 'wipes', 'muslin'] },
  popular: { id: 'popular', title: 'Popular this week',  products: ['bananas', 'towel', 'milk', 'polo'] },
};

export const offers = {
  'o-suncream': { id: 'o-suncream', plan: 'sun',     product: 'suncream',  back: 2,   title: 'back on sun cream' },
  'o-towel':    { id: 'o-towel',    plan: 'sun',     product: 'towel',     back: 3,   title: 'back on a beach towel' },
  'o-crackers': { id: 'o-crackers', plan: 'school',  product: 'crackers',  back: 0.6, title: 'back on cheese crackers' },
  'o-polo':     { id: 'o-polo',     plan: 'school',  product: 'polo',      back: 2,   title: 'back on polo shirts' },
  'o-nappies':  { id: 'o-nappies',  plan: 'baby',    product: 'nappies',   back: 1.5, title: 'back on nappies' },
  'o-sleep':    { id: 'o-sleep',    plan: 'baby',    product: 'sleepsuit', back: 3,   title: 'back on sleepsuits' },
  'o-bananas':  { id: 'o-bananas',  plan: 'popular', product: 'bananas',   back: 0.3, title: 'back on bananas' },
};

// Each signal adds points to one plan. The plan with the most points wins.
export const customers = {
  maya: {
    id: 'maya', firstName: 'Maya', about: 'Going away soon', balance: 4.2, size: '7-8',
    signals: [
      { plan: 'sun', points: 45, from: 'Food',  text: 'Searched for sun cream twice this week' },
      { plan: 'sun', points: 30, from: 'Style', text: 'Saved two pairs of swim shorts' },
      { plan: 'sun', points: 10, from: 'Perks', text: 'Used a travel offer last year' },
      { plan: 'school', points: 20, from: 'Style', text: 'Bought school shirts in the summer' },
    ],
  },
  owen: {
    id: 'owen', firstName: 'Owen', about: 'Two children at school', balance: 11.75, size: '9-10',
    signals: [
      { plan: 'school', points: 40, from: 'Style', text: 'Viewed school trousers on Monday' },
      { plan: 'school', points: 35, from: 'Food',  text: 'Buys lunchbox snacks every week' },
      { plan: 'sun', points: 15, from: 'Food',  text: 'Bought sun cream in June' },
    ],
  },
  leila: {
    id: 'leila', firstName: 'Leila', about: 'New parent', balance: 1.6, size: 'Newborn',
    signals: [
      { plan: 'baby', points: 60, from: 'Perks', text: 'Told us about a new baby' },
      { plan: 'baby', points: 25, from: 'Food',  text: 'Bought newborn nappies last week' },
      { plan: 'sun', points: 5, from: 'Style', text: 'Looked at a sun hat' },
    ],
  },
};

// Why each product was picked, shown to the customer.
export const reasons = {
  suncream: 'You searched for this twice this week', towel: 'Goes with your saved swimwear',
  lollies: 'Popular with families going away', swim: 'In the size you saved',
  crackers: 'You buy these most weeks', polo: 'Last bought a year ago',
  juice: 'Goes with your lunchbox shop', trousers: 'You viewed these on Monday',
  nappies: 'You bought these last week', sleepsuit: 'In newborn size',
  wipes: 'Often bought with nappies', muslin: 'Popular with new parents',
};
