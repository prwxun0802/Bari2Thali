// SAMPLE DATA ONLY. Not from a real backend. Prices are made-up examples.
export const CATEGORIES = ['Vegetables','Fruits','Grains','Pulses & Legumes','Dairy','Organic','Seasonal'];

const p = (id, name, emoji, categories, price, unit, stock, farmer, location, description) =>
  ({ id, name, emoji, categories, price, unit, stock, farmer, location, description, image: '' });

export const PRODUCTS = [
  p('p1','Tomatoes','🍅',['Vegetables'],90,'kg',40,'Sample Farmer A','Bhaktapur','Red tomatoes for curries and achar.'),
  p('p2','Potatoes','🥔',['Vegetables'],60,'kg',120,'Sample Farmer B','Kavre','All-purpose potatoes.'),
  p('p3','Cauliflower','🥦',['Vegetables','Seasonal'],70,'piece',25,'Sample Farmer A','Bhaktapur','Medium-sized cauliflower heads.'),
  p('p4','Spinach','🥬',['Vegetables','Seasonal'],40,'bundle',30,'Sample Farmer C','Lalitpur','Leafy green saag.'),
  p('p5','Apples','🍎',['Fruits'],280,'kg',50,'Sample Farmer D','Mustang','Crisp hill apples.'),
  p('p6','Bananas','🍌',['Fruits'],130,'dozen',35,'Sample Farmer E','Chitwan','Sweet bananas.'),
  p('p7','Rice','🌾',['Grains'],110,'kg',200,'Sample Farmer E','Chitwan','Everyday white rice.'),
  p('p8','Lentils (Masuro)','🫘',['Pulses & Legumes'],170,'kg',80,'Sample Farmer F','Dang','Split red lentils for dal.'),
  p('p9','Milk','🥛',['Dairy'],100,'litre',0,'Sample Farmer C','Lalitpur','Cow milk.'),
  p('p10','Oranges','🍊',['Fruits','Seasonal'],150,'kg',45,'Sample Farmer G','Syangja','Winter suntala.'),
];

export const SAMPLE_NOTIFICATIONS = [
  { id: 'n1', title: 'Welcome to Bari2Thali', body: 'Sample notification.', read: false },
  { id: 'n2', title: 'Delivery updates', body: 'Sample: order updates would appear here.', read: false },
];
