// Menu data for 696 Mangal. Prices in GBP, descriptions kept short and factual.
// Update items, prices and images here; the menu UI reads everything from this file.
// Items flagged source: 'secondary' were taken from a secondary listing and
// should be re-confirmed with the restaurant before print or republication.
// Every item carries an image. Genuine restaurant photographs are flagged
// illustrative: false; representative photography is flagged illustrative: true
// and labelled as such in the UI.

export const CATEGORIES = [
  { id: 'hot-starters', label: 'Hot Starters' },
  { id: 'soups', label: 'Soups' },
  { id: 'cold-starters', label: 'Cold Starters' },
  { id: 'kebabs', label: 'Kebabs' },
  { id: 'platters', label: 'Platters & Grills' },
  { id: 'kebab-wraps', label: 'Kebab Wraps' },
  { id: 'fish', label: 'Fish' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'sides', label: 'Sides' },
  { id: 'wraps', label: 'Wraps' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

const img = (slug, alt) => ({
  image: `/images/dishes/${slug}.jpg`,
  imageAlt: `${alt} (illustrative image)`,
  illustrative: true,
});

const genuine = (path, alt) => ({ image: path, imageAlt: alt, illustrative: false });

const item = (name, price, description = '', extra = {}) => ({
  name,
  price,
  description,
  source: 'menu',
  ...extra,
});

export const MENU = {
  'hot-starters': [
    item('Halloumi', 7.9, 'Grilled Cyprus cheese.', img('halloumi', 'Grilled halloumi slices with grill marks on a plate')),
    item('Calamari', 7.9, 'Four pieces of deep fried squid, served with tartar sauce.', img('calamari', 'Fried calamari rings with tartar sauce and lemon')),
    item('Sucuk', 7.9, 'Grilled Turkish garlic and beef sausage.', img('sucuk', 'Slices of grilled sucuk sausage in a pan')),
    item('Borek', 7.9, 'Deep fried pastry stuffed with feta cheese and parsley.', img('borek', 'Stacked slices of golden borek pastry')),
    item('Falafel', 7.9, 'Ground chickpeas and broad beans tossed in spices and deep fried.', img('falafel', 'Falafel served with hummus, salad and pita')),
    item('Mix Hot Starters', 19.9, 'Falafel, sucuk, borek, halloumi and hummus, served with bread.', img('mix-hot-starters', 'Falafel and hummus plate with pita bread')),
  ],
  soups: [
    item('Lentil Soup', 7.9, 'Traditional Turkish red lentil soup, served with a lemon slice and bread.', img('lentil-soup', 'Bowl of red lentil soup with a lemon slice')),
    item('Tomato Soup', 7.9, 'Homemade tomato soup, served with bread.', img('tomato-soup', 'Bowl of creamy tomato soup with basil')),
  ],
  'cold-starters': [
    item('Hummus', 7.5, 'Ground chickpeas with tahini and garlic. Comes with bread.', img('hummus', 'Bowl of hummus drizzled with olive oil, served with pita')),
    item('Tarama', 7.5, 'Freshly prepared whipped cod roe pate. Comes with bread.', img('tarama', 'Bowl of pink tarama dip with pita and lemon')),
    item('Tzatziki (Cacik)', 7.5, 'Yogurt with chopped cucumber, garlic and mint.', img('tzatziki', 'Bowl of tzatziki with mint and olive oil')),
    item('Feta Cheese', 7.5, 'Turkish white feta cheese.', img('feta', 'Feta cheese with olives, tomato and cucumber')),
    item('Yogurt', 7.5, 'Turkish style strained yoghurt.', img('yogurt', 'Strained yogurt with olive oil and mint')),
    item('Stuffed Grape Leaves', 7.5, 'Homemade yaprak sarma, vine leaves stuffed with rice, onion, mixed herbs and pine kernels.', img('grape-leaves', 'Stuffed grape leaves on a plate with yogurt')),
    item('Tabbouleh', 7.5, 'Salad made with bulgur, parsley, mint and spring onions, dressed with olive oil and lemon.', img('tabbouleh', 'Bowl of tabbouleh salad with parsley and tomato')),
    item('Baba Ganoush', 7.5, 'Grilled aubergine mixed with yoghurt, garlic, grilled tomato, grilled red pepper, parsley and herbs.', img('baba-ganoush', 'Bowl of baba ganoush aubergine dip')),
    item('Mix Cold Starters', 19.9, 'Tabbouleh, hummus, tzatziki (cacik), tarama and spinach yoghurt. Comes with bread.', genuine('/images/cold-starters.jpg', 'Bowls of hummus, tarama and tzatziki with salad at 696 Mangal')),
  ],
  kebabs: [
    item('Lamb Doner', 15.9, 'House special doner kebab, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('lamb-doner', 'Sliced lamb doner with salad and rice on a plate')),
    item('Chicken Doner', 15.9, 'Traditional Turkish style chicken doner kebab, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('chicken-doner', 'Chicken doner pieces served over rice')),
    item('Mix Doner', 15.9, 'Lamb and chicken doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('mix-doner', 'Mixed doner plate with rice and salad')),
  ],
  platters: [
    item('Mix Grill 1', 22.9, 'Chicken shish, lamb shish and lamb kofte, served with salad, bread, bulgur or rice, garlic and chilli sauce.', genuine('/images/grill-tray.jpg', 'Mixed grill tray with grilled skewers, kofte, rice and salad at 696 Mangal')),
    item('Mix Grill 2', 22.9, 'Chicken shish, lamb shish and chicken kofte, served with salad, bread, bulgur or rice, garlic and chilli sauce.', genuine('/images/grill-plate.jpg', 'Plate of grilled skewers and wings by the grill at 696 Mangal')),
    item('Mix Grill 3', 38.9, 'Chicken shish, lamb shish, lamb kofte, chicken kofte and chicken wings, served with salad, bread, rice or bulgur, garlic and chilli sauce.', genuine('/images/mixed-platter.jpg', 'Large mixed grill platter of charcoal grilled meats with flatbread at 696 Mangal')),
    item('Special Kebab', 31.9, 'Lamb shish, chicken shish, lamb kofte, lamb doner and chicken doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.', genuine('/images/feast.jpg', 'Table spread with mixed grill, soups and starters at 696 Mangal')),
    item('Mix Kebab', 28.9, 'Lamb shish, chicken shish, lamb kofte and lamb doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('mix-kebab', 'Platter of grilled lamb and chicken skewers')),
    item('Lamb Ribs', 20.9, 'Lamb ribs with special seasoning, grilled on skewers. Served with salad, rice or chips, bread, garlic and chilli sauce.', img('lamb-ribs', 'Grilled lamb rib chops on a platter')),
    item('Lamb Chops', 22.9, 'Lamb chops with special seasoning, grilled on skewers. Served with salad, rice or chips, bread, garlic and chilli sauce.', img('lamb-chops', 'Grilled lamb chops with rosemary')),
    item('Chicken Shish', 17.9, 'Marinated and grilled chicken pieces, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('chicken-shish', 'Grilled chicken shish skewers with salad')),
    item('Lamb Shish', 17.9, 'Marinated lamb pieces grilled on skewers, served with salad, bread, bulgur or rice, garlic and chilli sauce.', img('lamb-shish', 'Grilled lamb shish skewers on a plate')),
    item('Chicken Wings', 17.9, 'Marinated chicken wings (14 pieces), charcoal grilled. Served with salad, rice or bulgur, bread, garlic and chilli sauce.', img('chicken-wings', 'Plate of grilled chicken wings')),
    item('Lamb Kofte', 17.9, 'Minced lamb cooked over charcoal, served with salad, rice, bread, garlic and chilli sauce.', genuine('/images/kofte-plate.jpg', 'Lamb kofte served with rice and salad at 696 Mangal')),
    item('Chicken Kofte', 17.9, 'Minced chicken breast cooked over charcoal, served with salad, rice, bread, garlic and chilli sauce.', img('chicken-kofte', 'Grilled chicken kofte skewers with yogurt sauce')),
    item('Mix Kofte', 17.9, 'Minced lamb kofte and minced chicken breast kofte with herbs and spices, grilled. Served with salad, bread, rice or bulgur, garlic and chilli sauce.', img('mix-kofte', 'Kofte kebabs served with rice and salad')),
    item('Mix Shish', 17.9, 'Marinated lamb and chicken pieces, grilled and served with salad and bread.', img('mix-shish', 'Grilled lamb skewers with lemon and herbs')),
    item('Mangal Family Special 1', 79.0, 'One skewer each of lamb shish, chicken shish and lamb kofte, chicken wings, lamb doner, chicken doner, two pieces of lamb chops and four pieces of lamb ribs. Comes with salad, bread, a mixed cold starter platter, rice, bulgur, garlic and chilli sauce.', img('family-special', 'A large sharing platter of grilled skewers with flatbread and cacik')),
  ],
  'kebab-wraps': [
    item('Lamb Doner Wrap', 13.9, 'Tender lamb wrapped in warm pita bread.', img('lamb-doner-wrap', 'Doner kebab wrap cut in half showing sliced meat and salad')),
    item('Chicken Doner Wrap', 13.9, 'Tender chicken wrapped in warm pita bread.', img('chicken-doner-wrap', 'Doner wrap filled with sliced meat and salad')),
    item('Mix Doner Wrap', 13.9, 'Chicken doner and lamb doner in a wrap.', img('mix-doner-wrap', 'Doner kebab wrap held cut in half showing the filling')),
    item('Chicken Shish Wrap', 15.9, 'Tender chicken shish in a flavourful wrap.', img('chicken-shish-wrap', 'Chicken shish pieces in a pita wrap')),
    item('Lamb Shish Wrap', 15.9, 'Tender lamb shish in a flavourful wrap.', img('lamb-shish-wrap', 'Kebab wrap with grilled meat, red cabbage and salad')),
    item('Mix Shish Wrap', 15.9, 'Chicken shish and lamb shish in a wrap.', img('mix-shish-wrap', 'Two kebab wraps cut in half showing grilled meat fillings')),
    item('Chicken Kofte Wrap', 15.9, 'Tender chicken kofte wrapped in a soft wrap.', img('chicken-kofte-wrap', 'Kofte kebab pieces in a pita wrap with salad')),
    item('Lamb Kofte Wrap', 15.9, 'Tender lamb kofte wrapped in a soft wrap.', img('lamb-kofte-wrap', 'Lamb kofte on flatbread with salad and sauce')),
    item('Mix Kofte Wrap', 15.9, 'Chicken kofte and lamb kofte in a wrap.', img('mix-kofte-wrap', 'Kofte kebab on flatbread with salad')),
  ],
  fish: [
    item('Sea Bass', 20.9, '', { ...img('sea-bass', 'Grilled whole sea bass with lemon and herbs'), source: 'secondary' }),
    item('Salmon', 20.9, '', { ...img('salmon', 'Grilled salmon fillet with vegetables'), source: 'secondary' }),
  ],
  burgers: [
    item('Quarter Pounder Burger with Cheese', 8.9, 'Quarter pounder beef patty, grilled and served with cheese, salad and sauce of your choice.', img('quarter-pounder', 'Cheeseburger with a basket of fries')),
    item('Half Pounder Burger with Cheese', 10.9, 'Half pound beef patty burger with cheese and salad.', img('half-pounder', 'Large double cheeseburger with fries')),
    item('Chicken Burger', 8.9, 'Battered chicken steak burger.', img('chicken-burger', 'Crispy chicken burger with lettuce on a plate')),
    item('Vegetarian Burger', 8.9, 'A vegetarian patty in a burger.', img('vegetarian-burger', 'Falafel burger in a sesame bun with salad')),
  ],
  sides: [
    item('Chips', 4.0, '', img('chips', 'Bowl of golden chips')),
    item('Rice', 4.0, 'Traditional Turkish style white rice.', img('rice', 'Bowl of Turkish rice pilaf')),
    item('Bulgur', 4.0, 'Bulgur cooked in a traditional Turkish style.', img('bulgur', 'Bowl of bulgur pilaf with parsley')),
    item('Onion Rings', 4.9, '10 crispy onion rings.', img('onion-rings', 'Plate of crispy onion rings with dip')),
    item('Chicken Nuggets, 10 pieces', 6.9, 'Tender and juicy chicken pieces, perfect for dipping.', img('chicken-nuggets', 'Chicken nuggets with a dipping sauce')),
    item('Scampi, 10 pieces', 8.9, '10 pieces of scampi with tartar sauce.', img('scampi', 'Breaded scampi with chips and tartar sauce')),
    item('Extra Portion Salad', 4.0, 'Fresh mixed greens in a larger serving size.', img('salad-side', 'Bowl of fresh mixed salad with tomato and cucumber')),
    item('Pita Bread', 0.9, 'Soft, lightly leavened bread.', img('pita', 'Stack of warm pita breads')),
  ],
  wraps: [
    item('Halloumi Wrap', 9.9, 'Grilled Cyprus cheese wrap with salad and sauce.', img('halloumi-wrap', 'Wrap filled with grilled halloumi and salad')),
    item('Sucuk Wrap', 10.9, 'Grilled Turkish garlic beef sausage in a wrap with salad, garlic and chilli sauce.', img('sucuk-wrap', 'Sliced grilled sucuk sausage in a pan')),
    item('Falafel Wrap', 9.9, 'Ground chickpeas and broad beans tossed in spices and breadcrumbs, served in a wrap with hummus and salad.', img('falafel-wrap', 'Falafel wraps cut in half with salad')),
    item('Halloumi and Sucuk Wrap', 11.9, 'Grilled halloumi and sucuk in a wrap with salad and sauce.', { ...img('halloumi-sucuk-wrap', 'Wrap with grilled halloumi, salad and sauce on a board'), source: 'secondary' }),
    item('Falafel and Halloumi Wrap', 11.9, 'Mix halloumi and falafel, served with salad, garlic and chilli sauce.', img('falafel-halloumi-wrap', 'Wrap filled with grilled halloumi, vegetables and sauce')),
    item('Mix Salad Wrap', 7.9, 'Tomatoes, cucumber, lettuce, red cabbage, onion and hummus served in a wrap.', img('mix-salad-wrap', 'Wrap filled with fresh salad and sauce')),
  ],
  desserts: [
    item('Baklava', 7.0, 'Four pieces of Turkish pastry made with pistachios.', img('baklava', 'Pieces of pistachio baklava on a plate')),
    item('Chocolate Baklava', 7.0, '', { ...img('chocolate-baklava', 'Chocolate baklava pieces with pistachio'), source: 'secondary' }),
  ],
  drinks: [
    item('Coca-Cola 330ml', 2.5, '', img('coca-cola', 'Glass of cola with ice')),
    item('Diet Coke 330ml', 2.5, '', img('diet-coke', 'Can of cola beside a glass over ice')),
    item('Fanta 330ml', 2.5, '', img('fanta', 'Bottle of orange soda')),
    item('7Up 330ml', 2.5, '', { ...img('7up', 'Bottle of lemon lime soda'), source: 'secondary' }),
    item('Pepsi 330ml', 2.5, '', img('pepsi', 'Can of cola on crushed ice')),
    item('Dr Pepper 330ml', 2.5, '', { ...img('dr-pepper', 'Can of dark soda beside a glass of ice'), source: 'secondary' }),
    item('Ayran Yoghurt Drink', 2.5, '', { ...img('ayran', 'Bottle of ayran yogurt drink'), source: 'secondary' }),
    item('Water 500ml', 2.5, '', { ...img('water', 'Water being poured from a bottle into a glass'), source: 'secondary' }),
    item('Oasis 500ml', 3.5, '', { ...img('oasis', 'Bottle of orange fruit drink'), source: 'secondary' }),
  ],
};

export const formatPrice = (n) =>
  typeof n === 'number' && Number.isFinite(n) ? `£${n.toFixed(2)}` : 'Price on request';
