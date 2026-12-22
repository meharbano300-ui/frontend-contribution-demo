// Real photos Wikimedia Commons se aati hain (internet chahiye).
// Apni photo lagani ho to src/assets/photos/<naam>.jpg rakhein, woh is ki jagah le legi.
// zoom = kitna crop kar ke paas se dikhana hai, pos = photo ka kaunsa hissa beech mein ho.
export const SOURCES = {
  biryani: { file: 'Sindhi Biryani.JPG', zoom: 1.2 },
  karahi: { file: 'Chicken Karahi in Pakistan.jpg', zoom: 1.2 },
  haleem: { file: 'Pakistani Haleem served with garnish.jpg', zoom: 1.25 },
  paneer: { file: 'Kadai Paneer.JPG', zoom: 1.2 },
  thali: { file: 'Indian Thali.jpg', zoom: 1.15 },
  naan: { file: 'Roghni Naan.jpg', zoom: 1.2 },
  slice: { file: "Giorgio's Pizzeria Slice of Pepperoni Pizza (transparent background).png", width: 500 },
  cinnamon: { file: 'Cinnamomum verum spices.jpg' },
  clove: { file: 'Cloves-spice.jpg' },
  cardamom: { file: 'Green Cardamom Pods.jpg' },
  anise: { file: 'Star anise.jpg' },
  pepper: { file: 'BlackPeppercorns.JPG' },
  masala: { file: 'Spices cinnamon, clove, cardamon, fennel, black pepper.jpg' },
}
// chai bar ke glasses
Object.assign(SOURCES, {
  pinkchai: { file: 'Kashmiri Chai.JPG' },
  kalakhatta: { file: 'Ribena blackcurrant juice drink.jpg' },
  margarita: { file: 'LemonMint Mojito.png' },
  // pizza section
  pizza1: { file: 'Pizza slice (1).jpg', width: 500 },
  pizza2: { file: 'Slice of pizza.jpg', width: 500 },
  pizza3: { file: 'Pizza slice 4.jpg', width: 500 },
})
const local = import.meta.glob('./assets/photos/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const photos = Object.fromEntries(Object.entries(SOURCES).map(([k, v]) => [k, 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(v.file) + '?width=' + (v.width || 960)]))
for (const [p, url] of Object.entries(local)) photos[p.split('/').pop().split('.')[0].toLowerCase()] = url
export default photos
