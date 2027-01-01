// Menu verified against the live Uber Eats listing for 696 Mangal (checked Jan 2027).
// Where an item is not listed on Uber Eats, the Just Eat listing price is used
// and flagged with source: 'just-eat'. Descriptions are taken from Uber Eats
// listing text (tidied only for spelling). Prices in GBP.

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

const item = (name, price, description = '', extra = {}) => ({
  name,
  price,
  description,
  source: 'uber-eats',
  ...extra,
});

export const MENU = {
  'hot-starters': [
    item('Halloumi', 7.9, 'Grilled Cyprus cheese.'),
    item('Calamari', 7.9, 'Four pieces of deep fried squid, served with tartar sauce.'),
    item('Sucuk', 7.9, 'Grilled Turkish garlic and beef sausage.'),
    item('Borek', 7.9, 'Deep fried pastry stuffed with feta cheese and parsley.'),
    item('Falafel', 7.9, 'Ground chickpeas and broad beans tossed in spices and deep fried.'),
    item('Mix Hot Starters', 19.9, 'Falafel, sucuk, borek, halloumi and hummus, served with bread.'),
  ],
  soups: [
    item('Lentil Soup', 7.9, 'Traditional Turkish red lentil soup, served with a lemon slice and bread.'),
    item('Tomato Soup', 7.9, 'Homemade tomato soup, served with bread.'),
  ],
  'cold-starters': [
    item('Hummus', 7.5, 'Ground chickpeas with tahini and garlic. Comes with bread.', {
      image: '/images/cold-starters.jpg',
      imageAlt: 'Cold starters including hummus, tarama and tzatziki served with salad',
    }),
    item('Tarama', 7.5, 'Freshly prepared whipped cod roe pate. Comes with bread.'),
    item('Tzatziki (Cacik)', 7.5, 'Yogurt with chopped cucumber, garlic and mint.'),
    item('Feta Cheese', 7.5, 'Turkish white feta cheese.'),
    item('Yogurt', 7.5, 'Turkish style strained yoghurt.'),
    item('Stuffed Grape Leaves', 7.5, 'Homemade yaprak sarma, vine leaves stuffed with rice, onion, mixed herbs and pine kernels.'),
    item('Tabbouleh', 7.5, 'Salad made with bulgur, parsley, mint and spring onions, dressed with olive oil and lemon.'),
    item('Baba Ganoush', 7.5, 'Grilled aubergine mixed with yoghurt, garlic, grilled tomato, grilled red pepper, parsley and herbs.'),
    item('Mix Cold Starters', 19.9, 'Tabbouleh, hummus, tzatziki (cacik), tarama and spinach yoghurt. Comes with bread.'),
  ],
  kebabs: [
    item('Lamb Doner', 15.9, 'House special doner kebab, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Chicken Doner', 15.9, 'Traditional Turkish style chicken doner kebab, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Mix Doner', 15.9, 'Lamb and chicken doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
  ],
  platters: [
    item('Mix Grill 1', 22.9, 'Chicken shish, lamb shish and lamb kofte, served with salad, bread, bulgur or rice, garlic and chilli sauce.', {
      image: '/images/grill-tray.jpg',
      imageAlt: 'A mixed grill tray with grilled skewers, kofte, rice and salad',
    }),
    item('Mix Grill 2', 22.9, 'Chicken shish, lamb shish and chicken kofte, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Mix Grill 3', 38.9, 'Chicken shish, lamb shish, lamb kofte, chicken kofte and chicken wings, served with salad, bread, rice or bulgur, garlic and chilli sauce.'),
    item('Special Kebab', 31.9, 'Lamb shish, chicken shish, lamb kofte, lamb doner and chicken doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.', {
      image: '/images/mixed-platter.jpg',
      imageAlt: 'A large mixed grill platter of charcoal grilled meats with flatbread and salad',
    }),
    item('Mix Kebab', 28.9, 'Lamb shish, chicken shish, lamb kofte and lamb doner, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Lamb Ribs', 20.9, 'Lamb ribs with special seasoning, grilled on skewers. Served with salad, rice or chips, bread, garlic and chilli sauce.'),
    item('Lamb Chops', 22.9, 'Lamb chops with special seasoning, grilled on skewers. Served with salad, rice or chips, bread, garlic and chilli sauce.'),
    item('Chicken Shish', 17.9, 'Marinated and grilled chicken pieces, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Lamb Shish', 17.9, 'Marinated lamb pieces grilled on skewers, served with salad, bread, bulgur or rice, garlic and chilli sauce.'),
    item('Chicken Wings', 17.9, 'Marinated chicken wings (14 pieces), charcoal grilled. Served with salad, rice or bulgur, bread, garlic and chilli sauce.'),
    item('Lamb Kofte', 17.9, 'Minced lamb cooked over charcoal, served with salad, rice, bread, garlic and chilli sauce.', {
      image: '/images/kofte-plate.jpg',
      imageAlt: 'Lamb kofte served with rice and salad',
    }),
    item('Chicken Kofte', 17.9, 'Minced chicken breast cooked over charcoal, served with salad, rice, bread, garlic and chilli sauce.'),
    item('Mix Kofte', 17.9, 'Minced lamb kofte and minced chicken breast kofte with herbs and spices, grilled. Served with salad, bread, rice or bulgur, garlic and chilli sauce.'),
    item('Mix Shish', 17.9, 'Marinated lamb and chicken pieces, grilled and served with salad and bread.'),
    item('Mangal Family Special 1', 79.0, 'One skewer each of lamb shish, chicken shish and lamb kofte, chicken wings, lamb doner, chicken doner, two pieces of lamb chops and four pieces of lamb ribs. Comes with salad, bread, a mixed cold starter platter, rice, bulgur, garlic and chilli sauce.'),
  ],
  'kebab-wraps': [
    item('Lamb Doner Wrap', 13.9, 'Tender lamb wrapped in warm pita bread.'),
    item('Chicken Doner Wrap', 13.9, 'Tender chicken wrapped in warm pita bread.'),
    item('Mix Doner Wrap', 13.9, 'Chicken doner and lamb doner in a wrap.'),
    item('Chicken Shish Wrap', 15.9, 'Tender chicken shish in a flavourful wrap.'),
    item('Lamb Shish Wrap', 15.9, 'Tender lamb shish in a flavourful wrap.'),
    item('Mix Shish Wrap', 15.9, 'Chicken shish and lamb shish in a wrap.'),
    item('Chicken Kofte Wrap', 15.9, 'Tender chicken kofte wrapped in a soft wrap.'),
    item('Lamb Kofte Wrap', 15.9, 'Tender lamb kofte wrapped in a soft wrap.'),
    item('Mix Kofte Wrap', 15.9, 'Chicken kofte and lamb kofte in a wrap.'),
  ],
  fish: [
    item('Sea Bass', 20.9, '', { source: 'just-eat' }),
    item('Salmon', 20.9, '', { source: 'just-eat' }),
  ],
  burgers: [
    item('Quarter Pounder Burger with Cheese', 8.9, 'Quarter pounder beef patty, grilled and served with cheese, salad and sauce of your choice.'),
    item('Half Pounder Burger with Cheese', 10.9, 'Half pound beef patty burger with cheese and salad.'),
    item('Chicken Burger', 8.9, 'Battered chicken steak burger.'),
    item('Vegetarian Burger', 8.9, 'A vegetarian patty in a burger.'),
  ],
  sides: [
    item('Chips', 4.0),
    item('Rice', 4.0, 'Traditional Turkish style white rice.'),
    item('Bulgur', 4.0, 'Bulgur cooked in a traditional Turkish style.'),
    item('Onion Rings', 4.9, '10 crispy onion rings.'),
    item('Chicken Nuggets, 10 pieces', 6.9, 'Tender and juicy chicken pieces, perfect for dipping.'),
    item('Scampi, 10 pieces', 8.9, '10 pieces of scampi with tartar sauce.'),
    item('Extra Portion Salad', 4.0, 'Fresh mixed greens in a larger serving size.'),
    item('Pita Bread', 0.9, 'Soft, lightly leavened bread.'),
  ],
  wraps: [
    item('Halloumi Wrap', 9.9, 'Grilled Cyprus cheese wrap with salad and sauce.'),
    item('Sucuk Wrap', 10.9, 'Grilled Turkish garlic beef sausage in a wrap with salad, garlic and chilli sauce.'),
    item('Falafel Wrap', 9.9, 'Ground chickpeas and broad beans tossed in spices and breadcrumbs, served in a wrap with hummus and salad.'),
    item('Halloumi and Sucuk Wrap', 11.9, 'Grilled halloumi and sucuk in a wrap with salad and sauce.', { source: 'just-eat' }),
    item('Falafel and Halloumi Wrap', 11.9, 'Mix halloumi and falafel, served with salad, garlic and chilli sauce.'),
    item('Mix Salad Wrap', 7.9, 'Tomatoes, cucumber, lettuce, red cabbage, onion and hummus served in a wrap.'),
  ],
  desserts: [
    item('Baklava', 7.0, 'Four pieces of Turkish pastry made with pistachios.'),
    item('Chocolate Baklava', 7.0, '', { source: 'just-eat' }),
  ],
  drinks: [
    item('Coca-Cola 330ml', 2.5),
    item('Diet Coke 330ml', 2.5),
    item('Fanta 330ml', 2.5),
    item('7Up 330ml', 2.5, '', { source: 'just-eat' }),
    item('Pepsi 330ml', 2.5),
    item('Dr Pepper 330ml', 2.5, '', { source: 'just-eat' }),
    item('Ayran Yoghurt Drink', 2.5, '', { source: 'just-eat' }),
    item('Water 500ml', 2.5, '', { source: 'just-eat' }),
    item('Oasis 500ml', 3.5, '', { source: 'just-eat' }),
  ],
};

export const formatPrice = (n) => `£${n.toFixed(2)}`;
