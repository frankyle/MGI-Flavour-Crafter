// src/data/products.js
// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for all products and prices.
// Change a price here and it updates on Home, Products, Cart,
// Checkout and the WhatsApp message.
//
// Prices below are the ORIGINAL prices. PRICE_MARKUP is applied
// automatically (0.5 = +50%). Set it to 0 to go back to the old prices.
// ─────────────────────────────────────────────────────────────
import turmericImage from "../assets/Turmeric.jpg";
import gingerImage from "../assets/Ginger.jpg";
import cinnamonImage from "../assets/Cinnamon.jpg";
import pilauMasalaImage from "../assets/PilauMasala.jpg";
import beefMasalaImage from "../assets/BeefMasala.jpg";
import fishMasalaImage from "../assets/FishMasala.jpg";
import chickenMasalaImage from "../assets/chickenMasala.jpg";
import teaMasalaImage from "../assets/TeaMasala.jpg";
import beetrootImage from "../assets/Beetroot.jpg";
import moringaImage from "../assets/Moringa.jpg";
import bamiaImage from "../assets/bamia.jpg";
import UngawaLishe from "../assets/Lishe.jpg";
import UngawaViazi from "../assets/viazi.jpg";
import UngawaMagimbi from "../assets/magimbi.jpg";

export const PRICE_MARKUP = 0.5; // +50% on the original prices

// Rounds to the nearest 500 TZS — clean, easy-to-pay prices (4,500 / 6,000 / 15,000)
// that are simple for mobile-money and cash payments (no awkward change).
export const applyMarkup = (price) =>
  Math.round((price * (1 + PRICE_MARKUP)) / 500) * 500;

const baseSpices = [
    {
      id: "turmeric",
      name: "Turmeric Powder ( 100 g)",
      description_sw:
        "Unga wa manjano wa ubora wa juu wenye viini asilia vya curcumin, unaofaa kwa ladha, rangi na kuimarisha afya ya mwili.",
      description_en:
        "Premium golden turmeric powder rich in natural curcumin, perfect for seasoning, color, and wellness support.",
      price: 4000,
      image: turmericImage,
    },
    {
      id: "ginger",
      name: "Ginger Powder ( 100 g)",
      description_sw:
        "Unga wa tangawizi wenye harufu na joto la asili, unaofaa kwa chai, tiba mbadala na kuongeza ladha kwenye vyakula.",
      description_en:
        "Aromatic ginger powder ideal for tea, natural remedies, and enhancing flavor in meals.",
      price: 4000,
      image: gingerImage,
    },
    {
      id: "pilau-masala",
      name: "Pilau Masala ( 100 g)",
      description_sw:
        "Mchanganyiko wa viungo vya asili vilivyosawazishwa kwa ladha ya pilau yenye harufu ya kuvutia na utamu wa kipekee.",
      description_en:
        "Authentic East African pilau spice blend crafted for deep aroma and rich flavor.",
      price: 3000,
      image: pilauMasalaImage,
    },
    {
      id: "beef-masala",
      name: "Beef Masala ( 100 g)",
      description_sw:
        "Kiungo cha nyama chenye ladha ya joto na utamu wa asili, kinachoboreshwa vyema katika mapishi ya kila aina ya nyama ya ng’ombe.",
      description_en:
        "Warm and flavorful beef seasoning perfect for enhancing any beef dish.",
      price: 3000,
      image: beefMasalaImage,
    },
    {
      id: "fish-masala",
      name: "Fish Masala ( 100 g)",
      description_sw:
        "Kiungo cha samaki chenye usawa sahihi wa viungo kwa kukaanga, kuchoma au kuandaa supu za kisasa.",
      description_en:
        "Balanced fish seasoning suitable for frying, grilling, or stew preparation.",
      price: 3000,
      image: fishMasalaImage,
    },
    {
  id: "chicken-masala",
  name: "Chicken Masala ( 100 g )",
  description_sw:
    "Kiungo cha kuku chenye mchanganyiko wa viungo vya pili pili, tangawizi, kitunguu saumu na mazao ya nafaka kuongeza ladha bora kwenye mbavu, supu na kukaanga.",
  description_en:
    "A rich chicken seasoning blend of chili, ginger, garlic, and warm spices, perfect for grilling, frying, or making flavourful chicken stews.",
  price: 3000,
  image: chickenMasalaImage,
},

    {
  id: "tea-masala",
  name: "Tea Masala ( 100 g )",
  description_sw:
    "Mchanganyiko wa viungo vya chai ulio bora kwa kuongeza harufu na ladha ya kipekee kwenye chai yako ya kila siku.",
  description_en:
    "A premium blend of aromatic spices that enhances fragrance and adds a rich, unique flavour to your daily tea.",
  price: 3000,
  image: teaMasalaImage,
},

    {
      id: "cinnamon",
      name: "Cinnamon Powder ( 100 g)",
      description_sw:
        "Unga wa mdalasini wa Ceylon wenye utamu wa asili na harufu nyororo, mzuri kwa vinywaji na mapishi ya kuoka.",
      description_en:
        "Smooth and naturally sweet Ceylon cinnamon perfect for beverages and baking applications.",
      price: 4000,
      image: cinnamonImage,
    },
  ];
  const baseHerbs = [
    {
      id: "beetroot",
      name: "Beetroot Powder ( 100 g)",
      description_sw:
        "Unga wa beetroot wenye rangi na virutubisho vya asili, unaofaa kwa juisi, smoothies, urembo na kuongeza lishe mwilini.",
      description_en:
        "Nutrient-rich beetroot powder with natural color, ideal for smoothies, juices, and nutrition enhancement.",
      price: 7000,
      image: beetrootImage,
    },
    {
      id: "moringa",
      name: "Moringa Powder ( 100 g)",
      description_sw:
        "Unga wa moringa wenye manufaa mengi kiafya, unaosaidia kinga ya mwili, damu na kuongeza nguvu.",
      description_en:
        "Superfood moringa powder that supports immunity, blood health, and natural energy.",
      price: 5000,
      image: moringaImage,
    },
    {
      id: "bamia",
      name: "Green Okra Powder ( 100 g)",
      description_sw:
        "Unga wa bamia wenye nyuzinyuzi nyingi, husaidia mmeng'enyo wa chakula na hutumika kwenye supu, mchuzi na vinywaji vya afya.",
      description_en:
        "High-fiber okra powder that supports digestion, great for soups, sauces, and healthy beverages.",
      price: 5000,
      image: bamiaImage,
    }

    
  ];
    const baseFlours = [
    {
      id: "unga-lishe-watoto",
      name: "Unga wa Lishe wa Watoto (1 Kg)",
      description_sw:
        "Unga wa lishe wa watoto wenye virutubisho kamili kwa ukuaji bora, nguvu, na afya ya mwili.",
      description_en:
        "Nutritious baby porridge flour made from a balanced blend of grains and legumes, ideal for healthy growth and energy.",
      price: 10000,
      image: UngawaLishe,
    },
    {
      id: "sweet-potato-flour",
      name: "Unga wa Sweet Potato (1 Kg)",
      description_sw:
        "Unga wa viazi vitamu wenye ladha nzuri, unaofaa kwa uji, mikate, na kuongezea lishe katika vyakula mbalimbali.",
      description_en:
        "Naturally sweet and fiber-rich sweet potato flour, perfect for porridge, baking, and nutritious meals.",
      price: 11000,
      image: UngawaViazi,
    },
    {
      id: "magimbi-flour",
      name: "Unga wa Magimbi (1 Kg)",
      description_sw:
        "Unga wa magimbi wenye wanga na virutubisho asilia, bora kwa uji, keki, au chakula cha lishe.",
      description_en:
        "Wholesome yam flour rich in natural starch and nutrients, great for porridge, cakes, or healthy cooking.",
      price: 11000,
      image: UngawaMagimbi,
    },
  ];
  
const withMarkup = (items) =>
  items.map((p) => ({ ...p, basePrice: p.price, price: applyMarkup(p.price) }));

export const spices = withMarkup(baseSpices);
export const herbs = withMarkup(baseHerbs);
export const flours = withMarkup(baseFlours);

export const categories = [
  { title: "Pure Spices & Masala", items: spices },
  { title: "Pure Herbs", items: herbs },
  { title: "Nutritious Flours / Unga wa Lishe", items: flours },
];

export const allProducts = categories.flatMap((c) => c.items);
