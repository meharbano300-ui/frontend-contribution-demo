// Apni asli details yahan likhein. Khali cheez website par nahi dikhti.
export const SHOP = { whatsapp: '', phone: '', address: '', hours: '' } // whatsapp: 923XXXXXXXXX
// naam, Wikipedia article (asli photo + kahani), qeemat (apni likhein), category, tafseel, ajza
export const DISHES = [
 ['Chicken Biryani','Biryani',890,'Mains','Layered basmati, chicken and saffron on dum.','Basmati, chicken, yogurt, fried onion, saffron'],
 ['Chicken Karahi','Karahi',1450,'Mains','Tomato, ginger and black pepper in an iron wok.','Chicken, tomato, ginger, green chili, black pepper'],
 ['Haleem','Haleem',720,'Mains','Wheat, lentils and meat cooked till silky.','Wheat, lentils, beef, ghee, lemon'],
 ['Nihari','Nihari',950,'Mains','Slow-cooked beef shank in a deep gravy.','Beef shank, nihari masala, flour, ginger'],
 ['Seekh Kebab','Seekh_kebab',690,'Grill & snacks','Minced meat skewers off the coals.','Beef mince, onion, coriander, chili'],
 ['Samosa','Samosa',320,'Grill & snacks','Crisp pastry with a spiced filling.','Flour, potato, peas, cumin'],
 ['Naan','Naan',60,'Grill & snacks','Soft flatbread from the tandoor.','Flour, yogurt, yeast'],
 ['Gulab Jamun','Gulab_jamun',350,'Sweets','Warm milk dumplings in syrup.','Khoya, sugar, cardamom'],
 ['Kheer','Kheer',300,'Sweets','Rice pudding with cardamom.','Milk, rice, sugar, nuts'],
 ['Kulfi','Kulfi',280,'Sweets','Dense frozen milk dessert.','Milk, sugar, pistachio'],
 ['Lassi','Lassi',250,'Drinks','Chilled churned yogurt.','Yogurt, water, sugar or salt'],
 ['Masala Chai','Masala_chai',180,'Drinks','Milk tea boiled with whole spices.','Tea, milk, cardamom, ginger'],
].map(([name, wiki, price, cat, line, has]) => ({ name, wiki, price, cat, line, has: has.split(', ') }))
