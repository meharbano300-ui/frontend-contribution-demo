<div align="center">

# 🍛 ZAIQA — Dum Kitchen & Night Bar

**Dum for six hours. Served till 2.**

Aik animated restaurant website, jahan biryani dum par pakti hai, masalay hawa mein urtay hain
aur raat 10 baje ke baad counter chai bar ban jata hai.

![ZAIQA ka hero section](docs/hero.jpg)

</div>

> Is README ki tasveerein site ke preview hain. In mein food photos ki jagah site ki apni illustrations hain.
> Live website par asli photos aati hain, aur headings ka `cursive` font har device par thora mukhtalif dikh sakta hai.

---

## 📖 Fehrist

- [ZAIQA kya hai](#-zaiqa-kya-hai)
- [Website ka safar](#-website-ka-safar)
- [Khaas features](#-khaas-features)
- [Design ki zubaan](#-design-ki-zubaan)
- [Project ka naqsha](#-project-ka-naqsha)
- [Apni marzi ki tabdeeliyan](#-apni-marzi-ki-tabdeeliyan)
- [Live karne se pehle](#-live-karne-se-pehle)

---

## 🌶️ ZAIQA kya hai

ZAIQA aik desi restaurant ki one-page website hai. Andaaz garam, rangeen aur thora sa sharaarti hai:
lakri ke board, latakti lanterns, steel ka masala dabba aur scroll ke saath khulta hua khana.

Website **React**, **Vite** aur **Framer Motion** se bani hai. Bowls, glasses, spices aur toppings ki
bohat si drawings code mein hi SVG se banti hain, is liye koi photo load na ho to bhi page khali nahi lagta.

---

## 🗺️ Website ka safar

Neeche sections usi tarteeb mein hain jis mein woh page par aatay hain.

### 🥤 Coolers

![Coolers section](docs/coolers.jpg)

Chhe flavours: **Mango Sunrise, Rose Falooda, Pista Kulfi Shake, Karak Iced Chai, Strawberry Lassi** aur
**Midnight Cold Coffee**. Har flavour ke saath poora background rang badalta hai. Glass ko drag karein,
size chunein, ice cream scoop, basil seeds ya nuts daalein, aur qeemat saath saath badalti hai.

### 🍽️ The Great Desi Table

![Thali section](docs/thali.jpg)

Scroll karte hi thali khul jati hai: katoriyan, biryani aur naan apni apni jagah ur jate hain.
Seven things, one tray.

### 🍕 Break it open

![Pizza section](docs/pizza.jpg)

Lakri ke board par slices alag hote hain, basil, tomato, olive aur mushroom hawa mein ghoomte hain,
aur photo frames andar aate hain: *Cheesy!*, *Ek aur?*, *Garma garam*.

### 🌿 Ground this morning

![Masalay hawa mein](docs/spices.jpg)

Masalon ke dher se star anise, cinnamon, elaichi, laung aur kali mirch uth kar apne naam ke saath samne aatay hain.

### 📜 Small menu. Big flavour.

![Menu section](docs/menu.jpg)

Teen tabs (**Bowls, Small plates, Night menu**) aur teen filters (**popular, spicy, veg**).
Kisi dish par mouse le jayein to uski bari plate ghoom kar samne aati hai.

| Dish | Qeemat |
|---|---|
| Zaiqa Dum Biryani | Rs 890 |
| Charcoal Karahi | Rs 1,450 |
| Overnight Haleem | Rs 720 |
| Paneer Makhani | Rs 840 |

### 🫙 Ammi ka masala dabba

![Masala dabba](docs/masala.jpg)

*Tap a spice. Sniff with your eyes.* Steel ka dabba ghoom kar aata hai. Har masalay par tap karein to
uska Urdu naam, English naam aur chhoti si kahani card par dikhti hai. Haath na lagayein to yeh khud badalta rehta hai.

### 🥣 Your bowl, your rules

![Bowl builder](docs/builder.jpg)

Apna bowl khud banayein: base, heat (**Mild, Desi, Fire**), aath toppings aur portion size.
Toppings ooper se bowl mein girti hain aur total foran update hota hai.

### 🔥 Dastarkhwan

![Dastarkhwan](docs/table.jpg)

*The table is the last ingredient.* Lakri ki mez aati hai aur bowls aik aik kar ke us par sajte hain.

### 🏮 The counter turns into a chai bar

![Chai bar](docs/bar.jpg)

Latakti lanterns ke neeche aik saada sa menu card. Teen drinks, teen qeematein, aur aik button se seedha pickup bag mein.

| Drink | Khaas baat | Qeemat |
|---|---|---|
| Kashmiri Pink Chai | Slow-whisked, pista on top | Rs 340 |
| Jamun Kala Khatta | Black plum, chaat masala, crushed ice | Rs 420 |
| Mint Margarita | Zero alcohol, a lot of mint | Rs 390 |

<p align="center"><img src="docs/m-bar.jpg" width="300" alt="Chai bar mobile par"></p>
<p align="center"><em>Yahi section mobile par</em></p>

### 🪑 12 seats at the counter

![Booking section](docs/booking.jpg)

Guests, din, waqt aur jagah (**Counter, Booth, Rooftop**) chunein, phir *Hold my table*.

| Din | Timings |
|---|---|
| Monday – Thursday | 5 PM – 1 AM |
| Friday – Saturday | 5 PM – 2 AM |
| Sunday | 1 PM – 12 AM |

### 👋 Footer

![Footer](docs/footer.jpg)

Bara sa ZAIQA, aur aik line: *Slow food for late people.*

---

## ✨ Khaas features

- **Scroll animations** — thali, pizza, masalay aur dastarkhwan scroll ke saath chalte hain.
- **Pickup bag** — items add karein, hatayein aur total dekhein.
- **Toast messages** — har add par neeche chhota sa paighaam.
- **Loader aur progress bar** — shuru mein logo, ooper scroll ki sunehri lakeer.
- **Mobile layout** — chhoti screen par sections aik column mein aa jate hain.
- **Reduced motion** — jis ne device par animations kam rakhi hon, us ke liye CSS animations band ho jati hain.
- **Photo backup** — zyada tar jagah photo na khulay to drawing dikh jati hai.

---

## 🎨 Design ki zubaan

### Rang

| Naam | Code | Kahan |
|---|---|---|
| Ink | `#140e0c` | Raat wale dark sections |
| Cream | `#f2e8d5` | Menu card, ticket, halke sections |
| Red | `#c8302b` | Buttons, booking, zor wali headings |
| Navy | `#1d2340` | Navigation ke latakte tabs |
| Gold | `#f5a623` | Progress bar aur highlights |

### Fonts

| Font | Istemal |
|---|---|
| `cursive` | Menu, masala dabba, chai bar aur booking ki headings |
| Bangers | Baqi headings aur buttons |
| Lobster | Pizza aur table ki headings |
| Inter | Parhne wala text |

---

## 🧭 Project ka naqsha

```
zaiqa/
├── index.html            page ka title aur fonts
├── docs/                 README ki tasveerein
├── CREDITS.md            photos ke credits
└── src/
    ├── App.jsx           sections ki tarteeb aur pickup bag
    ├── art.jsx           logo, bowls, glasses, masalay (SVG)
    ├── decor.jsx         tairti cheezein aur pizza toppings
    ├── photos.js         food photos ki list
    ├── styles.css        saare rang aur design
    ├── ui.jsx            animation ke chhote helpers
    └── sections/
        ├── Nav.jsx       navigation aur pickup bag
        ├── Flavours.jsx  coolers
        ├── Scenes.jsx    thali, pizza, masalay, dabba, dastarkhwan
        ├── Menu.jsx      menu
        ├── Builder.jsx   apna bowl
        ├── Hero.jsx      "Dum for six hours"
        └── Night.jsx     chai bar, booking, footer
```

---

## 🛠️ Apni marzi ki tabdeeliyan

| Kya badalna hai | Kahan |
|---|---|
| Menu aur prices | `src/sections/Menu.jsx` |
| Coolers ke flavours | `src/sections/Flavours.jsx` |
| Chai bar ki drinks, timings, seats, footer | `src/sections/Night.jsx` |
| Masalon ki maloomat | `src/sections/Scenes.jsx` |
| Toppings aur bowl ki qeemat | `src/sections/Builder.jsx` |
| Rang | `src/styles.css` ki pehli line |

**Apni photos:** `src/assets/photos/` mein file rakhein aur naam wahi dein jo `src/photos.js` mein hai,
jaise `biryani.jpg`, `pinkchai.jpg` ya `pizza1.jpg`. Aap ki photo online wali ki jagah le legi.

---

## ✅ Live karne se pehle

- [ ] Naam, menu, qeematein, timings aur seats sample hain — apne asli wale likhein.
- [ ] Address aur phone number add karein.
- [ ] Booking form aur pickup bag sirf front-end hain. Orders save karne ke liye backend ya WhatsApp link jorein.
- [ ] Photo credits website par dikhayein. Poori list [CREDITS.md](CREDITS.md) mein hai.

<div align="center">

---

**Slow food for late people.** 🌙

</div>
