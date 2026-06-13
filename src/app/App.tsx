import { useState, useRef } from "react";
import {
  ShoppingBag, Star, Clock, Leaf, ChevronRight,
  X, Plus, Minus, Search, Heart, User, UtensilsCrossed,
  MapPin, Phone, Award, ChevronLeft, Trash2,
} from "lucide-react";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  time: string;
  tags: string[];
  calories?: string;
  spicy?: 1 | 2 | 3;
  popular?: boolean;
};

const MENU: MenuItem[] = [
  // ── BREAKFAST ──────────────────────────────────────────────
  {
  id: 1,
  name: "Masala Dosa",
  description: "Crispy rice crepe filled with spiced potato masala, served with chutney and sambar",
  price: 120,
  category: "Breakfast",
  image: "https://culinarydelightsandbeyond.com/wp-content/uploads/2023/03/dosa-5oF7d_hPJG4-scaled.jpg",
  rating: 4.8,
  time: "15 min",
  tags: ["veg"],
  calories: "420 kcal",
},
  {
  id: 2,
  name: "Idli Sambar",
  description: "Soft steamed rice cakes served with hot sambar and coconut chutney",
  price: 70,
  category: "Breakfast",
  image: "https://vaya.in/recipes/wp-content/uploads/2018/02/Idli-and-Sambar-1.jpg",
  rating: 4.7,
  time: "10 min",
  tags: ["veg"],
  calories: "250 kcal",
},
  {
  id: 3,
  name: "Aloo Paratha",
  description: "Whole wheat flatbread stuffed with spiced potato filling, served with curd and pickle",
  price: 90,
  category: "Breakfast",
  image: "https://kvfoods.in/wp-content/uploads/2020/08/maxresdefault.jpg",
  rating: 4.7,
  time: "15 min",
  tags: ["veg"],
  calories: "380 kcal",
},
  {
  id: 4,
  name: "Poha",
  description: "Flattened rice with onion, peanuts, mustard seeds, curry leaves and fresh lime",
  price: 80,
  category: "Breakfast",
  image: "https://www.ohmyveg.co.uk/wp-content/uploads/2023/09/Poha-4-copy-3-e1722868478363.jpg",
  rating: 4.6,
  time: "10 min",
  tags: ["veg"],
  calories: "290 kcal",
},
  {
  id: 8,
  name: "Puri Bhaji",
  description: "Deep-fried puffed bread served with flavorful potato curry",
  price: 90,
  category: "Breakfast",
  image: "https://i.ytimg.com/vi/_8HcWaEs8I8/maxresdefault.jpg",
  rating: 4.6,
  time: "15 min",
  tags: ["veg"],
  calories: "420 kcal",
},
  {
  id: 7,
  name: "Upma",
  description: "Traditional South Indian breakfast made with roasted semolina, vegetables and spices",
  price: 70,
  category: "Breakfast",
  image: "https://c.ndtvimg.com/2021-03/2au1mv18_upma_625x300_10_March_21.jpeg",
  rating: 4.4,
  time: "10 min",
  tags: ["veg"],
  calories: "260 kcal",
},
  {
  id: 6,
  name: "Egg Bhurji",
  description: "Spicy scrambled eggs cooked with onions, tomatoes and aromatic Indian spices",
  price: 100,
  category: "Breakfast",
  image: "https://latikanimbalkar.com/wp-content/uploads/2026/01/Dhaba-Style-Butter-Egg-Bhurji-Recipe.webp",
  rating: 4.7,
  time: "12 min",
  tags: ["egg"],
  calories: "280 kcal",
},

  // ── STARTERS ───────────────────────────────────────────────
  {
  id: 5,
  name: "Samosa (2 pcs)",
  description: "Crispy pastry filled with spiced potatoes and peas, served with chutney",
  price: 60,
  category: "Snacks",
  image: "https://5.imimg.com/data5/ECOM/Default/2024/6/430571533/TW/XV/FL/36070396/61050397-cms-500x500.webp",
  rating: 4.5,
  time: "8 min",
  tags: ["veg"],
  calories: "320 kcal",
},
  {
  id: 9,
  name: "Chicken Tikka",
  description: "Tender chicken pieces marinated in yogurt and spices, grilled to perfection",
  price: 180,
  category: "Starters",
  image: "https://glebekitchen.com/wp-content/uploads/2016/12/chickentikkakebab.jpg",
  rating: 4.8,
  time: "20 min",
  tags: ["non-veg"],
  calories: "350 kcal",
},
  {
  id: 10,
  name: "Paneer Tikka",
  description: "Cottage cheese cubes marinated in spices and grilled with vegetables",
  price: 160,
  category: "Starters",
  image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg",
  rating: 4.7,
  time: "18 min",
  tags: ["veg"],
  calories: "320 kcal",
},
  {
  id: 11,
  name: "Pani Puri",
  description: "Crispy hollow puris filled with spicy mint water, potatoes and chickpeas",
  price: 50,
  category: "Street Food",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Pani_Puri1.JPG/1280px-Pani_Puri1.JPG",
  rating: 4.9,
  time: "5 min",
  tags: ["veg"],
  calories: "180 kcal",
},
  {
  id: 12,
  name: "Dahi Papdi Chaat",
  description: "Crispy papdi topped with yogurt, chutneys, potatoes and spices",
  price: 70,
  category: "Street Food",
  image: "http://evergreenrecipes.com/wp-content/uploads/2015/08/P1010040-2.jpg",
  rating: 4.7,
  time: "8 min",
  tags: ["veg"],
  calories: "250 kcal",
},

  // ── MAINS ──────────────────────────────────────────────────
  {
  id: 13,
  name: "Chicken Biryani",
  description: "Aromatic basmati rice cooked with tender chicken, spices and herbs",
  price: 220,
  category: "Main Course",
  image: "https://images.food52.com/VOfOuvcQe7fBeSqixNe1L-LhUBY=/d815e816-4664-472e-990b-d880be41499f--chicken-biryani-recipe.jpg",
  rating: 4.9,
  time: "30 min",
  tags: ["non-veg"],
  calories: "650 kcal",
},
  {
  id: 14,
  name: "Butter Chicken",
  description: "Tender chicken cooked in a rich, creamy tomato-based butter gravy",
  price: 240,
  category: "Main Course",
  image: "https://static.toiimg.com/thumb/74654861.cms?width=573&height=430",
  rating: 4.8,
  time: "25 min",
  tags: ["non-veg"],
  calories: "580 kcal",
},
  {
  id: 15,
  name: "Dal Makhani",
  description: "Creamy black lentils slow-cooked with butter, cream and aromatic spices",
  price: 180,
  category: "Main Course",
  image: "https://www.funfoodfrolic.com/wp-content/uploads/2023/04/Dal-Makhani-Blog-500x500.jpg",
  rating: 4.7,
  time: "20 min",
  tags: ["veg"],
  calories: "420 kcal",
},

  {
  id: 16,
  name: "Paneer Butter Masala",
  description: "Soft paneer cubes cooked in a rich, creamy tomato and butter gravy",
  price: 200,
  category: "Main Course",
  image: "https://celloindia.co.in/cdn/shop/articles/09e4acfe3778136b196f0202b45f49d5_60e19218-7883-44c2-987f-76a01e6f3606_394x.jpg?v=1739959151",
  rating: 4.8,
  time: "20 min",
  tags: ["veg"],
  calories: "480 kcal",
},
  {
  id: 17,
  name: "Mutton Rogan Josh",
  description: "Traditional Kashmiri curry with tender mutton cooked in aromatic spices",
  price: 280,
  category: "Main Course",
  image: "https://yummyindiankitchen.com/wp-content/uploads/2019/08/mutton-rogan-josh-recipe-e1565934552825.jpg",
  rating: 4.8,
  time: "35 min",
  tags: ["non-veg"],
  calories: "620 kcal",
},
  {
  id: 18,
  name: "Palak Paneer",
  description: "Fresh paneer cubes cooked in a smooth and flavorful spinach gravy",
  price: 190,
  category: "Main Course",
  image: "https://healthynibblesandbits.com/wp-content/uploads/2020/01/Saag-Paneer-FF.jpg",
  rating: 4.7,
  time: "20 min",
  tags: ["veg"],
  calories: "410 kcal",
},
  {
  id: 19,
  name: "Veg Biryani",
  description: "Fragrant basmati rice cooked with mixed vegetables, herbs and aromatic spices",
  price: 180,
  category: "Main Course",
  image: "https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5-500x500.jpg",
  rating: 4.6,
  time: "25 min",
  tags: ["veg"],
  calories: "520 kcal",
},
  {
  id: 20,
  name: "Goan Fish Curry",
  description: "Traditional Goan fish curry cooked with coconut, tamarind and aromatic spices",
  price: 260,
  category: "Main Course",
  image: "https://static.toiimg.com/thumb/55224612.cms?imgsize=539861&width=800&height=800",
  rating: 4.8,
  time: "25 min",
  tags: ["non-veg", "seafood"],
  calories: "450 kcal",
},

  // ── BREADS ─────────────────────────────────────────────────
  {
  id: 21,
  name: "Butter Naan",
  description: "Soft and fluffy Indian flatbread brushed with melted butter",
  price: 40,
  category: "Breads",
  image: "https://t3.ftcdn.net/jpg/08/95/50/04/360_F_895500474_IDUMxbOGEBn29tyPyjG8oLEEWlK8ZlOg.jpg",
  rating: 4.7,
  time: "5 min",
  tags: ["veg"],
  calories: "220 kcal",
},
  {
  id: 22,
  name: "Lachha Paratha",
  description: "Layered whole wheat flatbread with a crispy texture and buttery flavor",
  price: 50,
  category: "Breads",
  image: "https://dailyplatejoy.com/wp-content/uploads/2025/08/featured-1.png",
  rating: 4.6,
  time: "8 min",
  tags: ["veg"],
  calories: "280 kcal",
},
  {
  id: 23,
  name: "Tandoori Roti",
  description: "Traditional whole wheat flatbread baked in a clay tandoor oven",
  price: 30,
  category: "Breads",
  image: "https://www.yummyfoodrecipes.com/resources/picture/org/Tandoori-Roti.jpg",
  rating: 4.5,
  time: "5 min",
  tags: ["veg"],
  calories: "180 kcal",
},
  {
  id: 24,
  name: "Peshwari Naan",
  description: "Soft naan bread stuffed with a sweet mixture of nuts, coconut and raisins",
  price: 80,
  category: "Breads",
  image: "https://www.carolinescooking.com/wp-content/uploads/2021/06/peshwari-naan-featured-pic-sq.jpg",
  rating: 4.7,
  time: "10 min",
  tags: ["veg"],
  calories: "340 kcal",
},

  // ── RICE ───────────────────────────────────────────────────
  {
  id: 25,
  name: "Steam Basmati Rice",
  description: "Long-grain aromatic basmati rice, perfectly steamed and fluffy",
  price: 90,
  category: "Rice",
  image: "https://media.soscuisine.com/images/recettes/large/2887.jpg",
  rating: 4.6,
  time: "15 min",
  tags: ["veg"],
  calories: "210 kcal",
},
  {
  id: 26,
  name: "Jeera Rice",
  description: "Fragrant basmati rice tempered with cumin seeds and aromatic spices",
  price: 120,
  category: "Rice",
  image: "https://www.funfoodfrolic.com/wp-content/uploads/2022/11/Jeera-Rice-Blog-500x500.jpg",
  rating: 4.6,
  time: "15 min",
  tags: ["veg"],
  calories: "280 kcal",
},

  // ── SWEETS ─────────────────────────────────────────────────
  {
  id: 27,
  name: "Gulab Jamun (4 pcs)",
  description: "Soft milk-solid dumplings soaked in fragrant sugar syrup",
  price: 80,
  category: "Desserts",
  image: "https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=2712427789002807",
  rating: 4.8,
  time: "5 min",
  tags: ["veg", "sweet"],
  calories: "320 kcal",
},
  {
  id: 28,
  name: "Jalebi",
  description: "Crispy deep-fried spirals soaked in fragrant sugar syrup",
  price: 60,
  category: "Desserts",
  image: "https://sinfullyspicy.com/wp-content/uploads/2014/10/1200-by-1200-images-1.jpg",
  rating: 4.7,
  time: "5 min",
  tags: ["veg", "sweet"],
  calories: "300 kcal",
},
  {
  id: 29,
  name: "Kheer",
  description: "Traditional Indian rice pudding made with milk, rice, nuts and cardamom",
  price: 70,
  category: "Desserts",
  image: "https://www.indianveggiedelight.com/wp-content/uploads/2017/08/rice-kheer-instant-pot-featured-image.jpg",
  rating: 4.6,
  time: "10 min",
  tags: ["veg", "sweet"],
  calories: "280 kcal",
},
  {
  id: 30,
  name: "Mithai Platter",
  description: "Assorted Indian sweets including laddoo, barfi, peda and other festive delicacies",
  price: 180,
  category: "Desserts",
  image: "https://nishvine.com/wp-content/uploads/2025/09/mithai-urli1-e1757961904683.png",
  rating: 4.8,
  time: "5 min",
  tags: ["veg", "sweet"],
  calories: "450 kcal",
},
  {
  id: 31,
  name: "Gajar Halwa",
  description: "Rich and delicious carrot pudding cooked with milk, ghee, sugar and nuts",
  price: 90,
  category: "Desserts",
  image: "https://tastedrecipes.com/wp-content/uploads/2020/01/gajar-ka-halwa-recipe.png",
  rating: 4.8,
  time: "10 min",
  tags: ["veg", "sweet"],
  calories: "350 kcal",
},

  // ── DRINKS ─────────────────────────────────────────────────
  {
  id: 32,
  name: "Mango Lassi",
  description: "Refreshing yogurt-based drink blended with sweet ripe mangoes",
  price: 80,
  category: "Beverages",
  image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/mango-lassi.jpg",
  rating: 4.8,
  time: "5 min",
  tags: ["veg", "drink"],
  calories: "220 kcal",
},
  {
  id: 33,
  name: "Masala Chai",
  description: "Traditional Indian tea brewed with milk, spices and aromatic herbs",
  price: 30,
  category: "Beverages",
  image: "https://www.seema.com/wp-content/uploads/2022/07/Masala-Chai.jpg",
  rating: 4.9,
  time: "5 min",
  tags: ["veg", "drink", "hot"],
  calories: "120 kcal",
},
  {
  id: 34,
  name: "Kulhad Chai",
  description: "Traditional Indian tea served in an earthen clay cup for a unique aroma and taste",
  price: 40,
  category: "Beverages",
  image: "https://shriandsam.com/cdn/shop/articles/the-fascinating-kulhad-chai-1191754.png?v=1763362130&width=2240",
  rating: 4.8,
  time: "5 min",
  tags: ["veg", "drink", "hot"],
  calories: "130 kcal",
},
  {
  id: 35,
  name: "Rose Sharbat",
  description: "Refreshing rose-flavored drink served chilled, perfect for hot summer days",
  price: 60,
  category: "Beverages",
  image: "https://vismaifood.com/storage/app/uploads/public/fe4/94e/02e/thumb__700_0_0_0_auto.jpg",
  rating: 4.6,
  time: "3 min",
  tags: ["veg", "drink", "cold"],
  calories: "160 kcal",
},
  {
  id: 36,
  name: "Filter Coffee",
  description: "Authentic South Indian filter coffee brewed with freshly ground coffee beans and milk",
  price: 50,
  category: "Beverages",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Filter_kaapi.JPG/1280px-Filter_kaapi.JPG",
  rating: 4.9,
  time: "5 min",
  tags: ["veg", "drink", "hot"],
  calories: "110 kcal",
},

  // ── SNACKS ─────────────────────────────────────────────────
  {
  id: 37,
  name: "Bhel Puri",
  description: "Crunchy puffed rice snack mixed with vegetables, chutneys and spices",
  price: 60,
  category: "Street Food",
  image: "https://www.indianveggiedelight.com/wp-content/uploads/2017/03/bhel-puri-featured-500x500.jpg",
  rating: 4.7,
  time: "5 min",
  tags: ["veg"],
  calories: "220 kcal",
},
  {
  id: 38,
  name: "Vada Pav",
  description: "Mumbai's famous street food made with a spicy potato fritter served in a bun",
  price: 50,
  category: "Street Food",
  image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/schezwan_vada_pav.webp",
  rating: 4.8,
  time: "5 min",
  tags: ["veg"],
  calories: "320 kcal",
},
  {
  id: 39,
  name: "Kachori",
  description: "Crispy deep-fried pastry stuffed with spicy lentils, peas and aromatic spices",
  price: 55,
  category: "Street Food",
  image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Rajasthani_Raj_Kachori.jpg",
  rating: 4.7,
  time: "8 min",
  tags: ["veg"],
  calories: "280 kcal",
},
 {
  id: 40,
  name: "Dabeli",
  description: "Popular Gujarati street food made with spicy potato filling, chutneys and peanuts in a bun",
  price: 60,
  category: "Street Food",
  image: "https://hebbarskitchen.com/wp-content/uploads/2020/06/dabeli-recipe-dhabeli-recipe-how-to-make-kacchi-dabeli-1-scaled.jpeg",
  rating: 4.8,
  time: "7 min",
  tags: ["veg"],
  calories: "310 kcal",
},

  // ── THALI ──────────────────────────────────────────────────
  {
  id: 41,
  name: "Rajasthani Thali",
  description: "Traditional royal platter with dal, bati, churma, vegetables, rotis and desserts",
  price: 320,
  category: "Thali",
  image: "https://images.lifestyleasia.com/wp-content/uploads/sites/7/2025/04/28152118/rajasthani-thali-1600x900.jpg",
  rating: 4.9,
  time: "30 min",
  tags: ["veg"],
  calories: "900 kcal",
},
  {
  id: 42,
  name: "South Indian Thali",
  description: "Traditional South Indian platter with rice, sambar, rasam, poriyal, curd, pickle and papad",
  price: 280,
  category: "Thali",
  image: "https://media.assettype.com/homegrown%2Fimport%2Fbook%2Fkuhwlbayxs-1533040300.jpg",
  rating: 4.8,
  time: "25 min",
  tags: ["veg"],
  calories: "850 kcal",
},
  {
  id: 43,
  name: "Non-Veg Thali",
  description: "Complete meal with chicken curry, rice, roti, dal, salad and dessert",
  price: 380,
  category: "Thali",
  image: "https://content.jdmagicbox.com/comp/def_content/non-veg-thali-delivery-restaurants/5eefeba336a281d351f2ab8130ea6022-non-veg-thali-delivery-restaurants-1-s29xe.jpg",
  rating: 4.8,
  time: "30 min",
  tags: ["non-veg"],
  calories: "950 kcal",
},

  // ── KIDS ───────────────────────────────────────────────────
  {
  id: 44,
  name: "Kids Poori Set",
  description: "Mild and simple poori served with potato curry, specially made for kids",
  price: 80,
  category: "Kids Meal",
  image: "https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3907187257817690244",
  rating: 4.6,
  time: "10 min",
  tags: ["veg", "kids"],
  calories: "350 kcal",
},
  {
  id: 45,
  name: "Mini Idli",
  description: "Soft and fluffy bite-sized idlis served with sambar and chutneys",
  price: 70,
  category: "Breakfast",
  image: "https://herbivorecucina.com/wp-content/uploads/2024/03/IP-Idli-6.jpg",
  rating: 4.7,
  time: "10 min",
  tags: ["veg"],
  calories: "220 kcal",
},

  // ── SIDES ──────────────────────────────────────────────────
  {
  id: 46,
  name: "Boondi Raita",
  description: "Cooling yogurt-based side dish mixed with crispy boondi and mild spices",
  price: 50,
  category: "Sides",
  image: "https://www.indianveggiedelight.com/wp-content/uploads/2020/11/boondi-raita-featured.jpg",
  rating: 4.6,
  time: "5 min",
  tags: ["veg"],
  calories: "180 kcal",
},
  {
  id: 47,
  name: "Kachumber Salad",
  description: "Fresh Indian salad made with cucumber, tomato, onion, lemon juice and spices",
  price: 40,
  category: "Sides",
  image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/03/kachumber-salad-recipe-500x500.jpg",
  rating: 4.6,
  time: "5 min",
  tags: ["veg", "healthy"],
  calories: "90 kcal",
},
  {
  id: 48,
  name: "Pickle Trio",
  description: "Assorted Indian pickles including mango, lime and chili varieties served as a side",
  price: 60,
  category: "Sides",
  image: "https://organic-nation-product-images.s3.amazonaws.com/products/Best-Seller-Trio/lg/front.webp",
  rating: 4.5,
  time: "2 min",
  tags: ["veg"],
  calories: "120 kcal",
},
  {
  id: 49,
  name: "Papadum (4 pcs)",
  description: "Crispy roasted or fried papad served as a crunchy side accompaniment",
  price: 30,
  category: "Sides",
  image: "https://bombaygrillmortdale.com.au/wp-content/uploads/2021/07/533_2b2c2d60476637dc843cd7c1f2c41ad5-e1627989272197.jpg",
  rating: 4.5,
  time: "3 min",
  tags: ["veg"],
  calories: "100 kcal",
},
  {
  id: 50,
  name: "Masala Chaas",
  description: "Refreshing spiced buttermilk drink with cumin, mint and mild spices",
  price: 40,
  category: "Beverages",
  image: "https://www.indianveggiedelight.com/wp-content/uploads/2023/01/masala-chaas-featured-500x500.jpg",
  rating: 4.7,
  time: "5 min",
  tags: ["veg", "drink", "cold"],
  calories: "90 kcal",
},
];

const CATEGORIES = ["All", "Breakfast", "Starters", "Snacks", "Main Course", "Breads", "Rice", "Desserts", "Beverages", "Thali", "Sides", "Kids", "Street Food"];const SPICY = ["", "🌶", "🌶🌶", "🌶🌶🌶"];

type CartItem = MenuItem & { qty: number };
type Tab = "menu" | "likes" | "profile";

export default function App() {
  const [tab, setTab] = useState<Tab>("menu");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [lightbox, setLightbox] = useState<MenuItem | null>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const filtered = MENU.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (item: MenuItem) =>
    setCart((prev) => {
      const ex = prev.find((c) => c.id === item.id);
      return ex
        ? prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { ...item, qty: 1 }];
    });

  const updateQty = (id: number, delta: number) =>
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c)).filter((c) => c.qty > 0)
    );

  const toggleWish = (id: number) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const wishItems = MENU.filter((m) => wishlist.includes(m.id));
  const related = lightbox
    ? MENU.filter((m) => m.category === lightbox.category && m.id !== lightbox.id).slice(0, 4)
    : [];

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ background: "#d1d5db", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* ── PHONE SHELL ── */}
      <div
        className="relative bg-background flex flex-col overflow-hidden"
        style={{
          width: "min(420px, 100vw)",
          height: "min(860px, 100vh)",
          borderRadius: "clamp(0px, (100vw - 420px) * 9999, 40px)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.4)",
        }}
      >
        {/* Status bar */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-6 pt-3 pb-1 z-10"
          style={{ background: "linear-gradient(135deg, #ffb7ce 0%, #fde8ee 100%)" }}
        >
          <span className="text-xs font-bold text-foreground">9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-3.5 h-2 rounded-sm border border-foreground/60 relative">
              <div className="absolute inset-0.5 rounded-sm bg-foreground/60" style={{ right: "30%" }} />
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {tab === "menu" && (
            <MenuTab
              filtered={filtered}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              search={search}
              setSearch={setSearch}
              cart={cart}
              cartCount={cartCount}
              setCartOpen={setCartOpen}
              onLightbox={setLightbox}
              wishlist={wishlist}
              onWish={toggleWish}
              onAdd={addToCart}
            />
          )}
          {tab === "likes" && (
            <LikesTab wishItems={wishItems} onWish={toggleWish} onAdd={addToCart} onLightbox={setLightbox} cart={cart} />
          )}
          {tab === "profile" && <ProfileTab />}

          {/* Lightbox rendered INSIDE phone frame as absolute overlay */}
          {lightbox && (
            <div className="absolute inset-0 z-40 flex flex-col bg-black overflow-hidden">
              {/* Full image fills top ~55% */}
              <div className="relative flex-shrink-0 bg-muted" style={{ height: "55%" }}>
                <img
                  src={lightbox.image}
                  alt={lightbox.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* Controls */}
                <div className="absolute top-3 left-0 right-0 flex items-center justify-between px-4">
                  <button
                    onClick={() => setLightbox(null)}
                    className="bg-black/40 backdrop-blur-sm text-white w-9 h-9 rounded-full flex items-center justify-center"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => toggleWish(lightbox.id)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm ${
                      wishlist.includes(lightbox.id) ? "bg-primary text-white" : "bg-black/40 text-white"
                    }`}
                  >
                    <Heart size={16} fill={wishlist.includes(lightbox.id) ? "currentColor" : "none"} />
                  </button>
                </div>

                {/* Image bottom info */}
                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold text-white/60 uppercase tracking-widest">{lightbox.category}</p>
                      <h2 className="text-xl font-bold text-white leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {lightbox.name}
                      </h2>
                    </div>
                    {lightbox.popular && (
                      <span className="bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                        Popular
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Detail panel fills rest */}
              <div
                className="flex-1 bg-background rounded-t-3xl -mt-4 overflow-y-auto"
                style={{ scrollbarWidth: "none" }}
              >
                <div className="px-4 pt-4 pb-6">
                  {/* Meta chips */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
                      <Star size={9} className="fill-amber-400 text-amber-400" /> {lightbox.rating}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
                      <Clock size={9} /> {lightbox.time}
                    </span>
                    {lightbox.calories && (
                      <span className="text-[11px] text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
                        {lightbox.calories}
                      </span>
                    )}
                    {lightbox.spicy && (
                      <span className="text-[11px] bg-secondary px-2.5 py-1 rounded-full">
                        {SPICY[lightbox.spicy]} Spicy
                      </span>
                    )}
                    {lightbox.tags.includes("veg") ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                        <Leaf size={9} /> Veg
                      </span>
                    ) : lightbox.tags.includes("non-veg") ? (
                      <span className="text-[11px] text-red-700 bg-red-50 border border-red-200 px-2.5 py-1 rounded-full">
                        🍗 Non-Veg
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {lightbox.description}
                  </p>

                  {/* Price + Add */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xl font-bold text-primary">₹{lightbox.price}</span>
                    {(cart.find((c) => c.id === lightbox.id)?.qty ?? 0) > 0 ? (
                      <div className="flex items-center gap-3 flex-1 justify-end">
                        <div className="flex items-center gap-2 bg-secondary rounded-2xl px-3 py-1.5">
                          <button
                            onClick={() => updateQty(lightbox.id, -1)}
                            className="w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="font-bold text-sm w-4 text-center">
                            {cart.find((c) => c.id === lightbox.id)?.qty}
                          </span>
                          <button
                            onClick={() => addToCart(lightbox)}
                            className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(lightbox)}
                        className="flex-1 bg-primary text-primary-foreground py-3 rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity"
                      >
                        + Add to Cart
                      </button>
                    )}
                  </div>

                  {/* Related dishes */}
                  {related.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold mb-2.5" style={{ fontFamily: "'Playfair Display', serif" }}>
                        More from {lightbox.category}
                      </h3>
                      <div className="flex flex-col gap-2">
                        {related.map((r) => (
                          <button
                            key={r.id}
                            onClick={() => setLightbox(r)}
                            className="flex items-center gap-3 rounded-2xl border border-border p-2.5 bg-card hover:bg-secondary transition-colors text-left"
                          >
                            <img
                              src={r.image}
                              alt={r.name}
                              className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-muted"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold truncate">{r.name}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-primary font-bold text-xs">₹{r.price}</span>
                                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                                  <Star size={8} className="fill-amber-400 text-amber-400" /> {r.rating}
                                </span>
                                {r.spicy && <span className="text-[10px]">{SPICY[r.spicy]}</span>}
                              </div>
                            </div>
                            <ChevronRight size={13} className="text-muted-foreground flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Cart drawer inside phone */}
          {cartOpen && (
            <div className="absolute inset-0 z-40 flex justify-end">
              <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
              <div className="relative w-4/5 bg-card h-full flex flex-col shadow-2xl">
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
                  <div>
                    <h2 className="font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Your Order 🛒
                    </h2>
                    <p className="text-[10px] text-muted-foreground">{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
                  </div>
                  <button onClick={() => setCartOpen(false)} className="text-muted-foreground">
                    <X size={18} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ scrollbarWidth: "none" }}>
                  {cart.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <p className="text-4xl mb-2">🍽️</p>
                      <p className="font-semibold text-xs">Cart is empty!</p>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-2.5">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-muted flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs leading-snug truncate">{item.name}</p>
                          <p className="text-primary text-xs font-bold">₹{item.price}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                            {item.qty === 1 ? <Trash2 size={10} className="text-red-500" /> : <Minus size={10} />}
                          </button>
                          <span className="text-xs font-bold w-3 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {cart.length > 0 && (
                  <div className="px-4 py-4 border-t border-border space-y-2">
                    <div className="flex justify-between text-xs"><span className="text-muted-foreground">Subtotal</span><span>₹{cartTotal}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-muted-foreground">GST (5%)</span><span>₹{Math.round(cartTotal * 0.05)}</span></div>
                    <div className="flex justify-between text-xs text-emerald-600 font-medium"><span>Delivery</span><span>FREE 🎉</span></div>
                    <div className="flex justify-between font-bold text-sm pt-1.5 border-t border-border">
                      <span>Total</span><span className="text-primary">₹{Math.round(cartTotal * 1.05)}</span>
                    </div>
                    <button className="w-full bg-primary text-primary-foreground py-3 rounded-2xl font-bold text-xs hover:opacity-90">
                      Place Order · ₹{Math.round(cartTotal * 1.05)}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── BOTTOM TAB BAR ── */}
        <div className="flex-shrink-0 bg-card border-t border-border flex items-stretch z-30">
          {(
            [
              { id: "menu" as Tab, icon: UtensilsCrossed, label: "Menu" },
              { id: "likes" as Tab, icon: Heart, label: "Likes", badge: wishlist.length },
              { id: "profile" as Tab, icon: User, label: "Profile" },
            ] as { id: Tab; icon: typeof UtensilsCrossed; label: string; badge?: number }[]
          ).map(({ id, icon: Icon, label, badge }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors"
            >
              <div className="relative">
                <Icon
                  size={20}
                  className={tab === id ? "text-primary" : "text-muted-foreground"}
                  fill={tab === id && id === "likes" ? "currentColor" : "none"}
                  strokeWidth={tab === id ? 2.5 : 1.8}
                />
                {badge != null && badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-primary text-primary-foreground text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-semibold ${tab === id ? "text-primary" : "text-muted-foreground"}`}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MENU TAB ─────────────────────────────────────────────────
function MenuTab({
  filtered, activeCategory, setActiveCategory, search, setSearch,
  cart, cartCount, setCartOpen, onLightbox, wishlist, onWish, onAdd,
}: {
  filtered: MenuItem[];
  activeCategory: string;
  setActiveCategory: (c: string) => void;
  search: string;
  setSearch: (s: string) => void;
  cart: CartItem[];
  cartCount: number;
  setCartOpen: (b: boolean) => void;
  onLightbox: (item: MenuItem) => void;
  wishlist: number[];
  onWish: (id: number) => void;
  onAdd: (item: MenuItem) => void;
}) {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div
        className="flex-shrink-0 px-4 pt-2 pb-4"
        style={{ background: "linear-gradient(135deg, #ffb7ce 0%, #fde8ee 100%)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] font-semibold tracking-widest uppercase text-primary">🇮🇳 Welcome</p>
            <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
              Amma Ki Rasoi
            </h1>
            <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
              <MapPin size={10} /> Hyderabad · Open Now
            </p>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative bg-primary text-primary-foreground w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search dishes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-2xl border border-border bg-white/80 focus:outline-none focus:ring-2 focus:ring-accent placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Category pills */}
      <div className="flex-shrink-0 flex gap-2 px-4 py-2.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground shadow"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-4" style={{ scrollbarWidth: "none" }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
            <p className="text-4xl mb-2">🍽️</p>
            <p className="font-semibold text-sm">No dishes found</p>
          </div>
        ) : activeCategory === "All" ? (
          CATEGORIES.filter((c) => c !== "All").map((cat) => {
            const items = filtered.filter((i) => i.category === cat);
            if (!items.length) return null;
            return (
              <section key={cat} className="mb-5">
                <div className="flex items-center gap-3 mb-2.5">
                  <h2 className="text-xs font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {cat}
                  </h2>
                  <div className="flex-1 h-px bg-border" />
                  <button onClick={() => setActiveCategory(cat)} className="text-[10px] text-primary font-bold flex items-center">
                    All <ChevronRight size={10} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {items.slice(0, 4).map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      cartQty={cart.find((c) => c.id === item.id)?.qty ?? 0}
                      wished={wishlist.includes(item.id)}
                      onWish={onWish}
                      onAdd={onAdd}
                      onImageClick={onLightbox}
                    />
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {filtered.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                cartQty={cart.find((c) => c.id === item.id)?.qty ?? 0}
                wished={wishlist.includes(item.id)}
                onWish={onWish}
                onAdd={onAdd}
                onImageClick={onLightbox}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── DISH CARD ─────────────────────────────────────────────────
function DishCard({
  item, cartQty, wished, onWish, onAdd, onImageClick,
}: {
  item: MenuItem;
  cartQty: number;
  wished: boolean;
  onWish: (id: number) => void;
  onAdd: (item: MenuItem) => void;
  onImageClick: (item: MenuItem) => void;
}) {
  return (
    <article className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm flex flex-col">
      <div
        className="relative h-28 bg-muted cursor-pointer overflow-hidden"
        onClick={() => onImageClick(item)}
      >
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        {item.popular && (
          <span className="absolute top-1.5 left-1.5 bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">
            Popular
          </span>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onWish(item.id); }}
          className={`absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center shadow ${
            wished ? "bg-primary text-primary-foreground" : "bg-white/80 text-foreground"
          }`}
        >
          <Heart size={11} fill={wished ? "currentColor" : "none"} />
        </button>
        {/* Veg/non-veg indicator */}
        <div className="absolute bottom-1.5 left-1.5">
          {item.tags.includes("veg") ? (
            <span className="w-4 h-4 rounded-sm border-2 border-emerald-600 bg-white flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-600 block" />
            </span>
          ) : item.tags.includes("non-veg") ? (
            <span className="w-4 h-4 rounded-sm border-2 border-red-600 bg-white flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-red-600 block" />
            </span>
          ) : null}
        </div>
      </div>
      <div className="p-2.5 flex flex-col flex-1">
        <p className="text-xs font-bold leading-snug line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>
          {item.name}
        </p>
        <div className="flex items-center gap-1 mt-0.5 mb-2">
          <Star size={9} className="fill-amber-400 text-amber-400" />
          <span className="text-[10px] text-muted-foreground">{item.rating} · {item.time}</span>
          {item.spicy && <span className="text-[10px]">{SPICY[item.spicy]}</span>}
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm font-bold text-primary">₹{item.price}</span>
          <button
            onClick={() => onAdd(item)}
            className="flex items-center gap-0.5 bg-primary text-primary-foreground px-2.5 py-1.5 rounded-xl text-[11px] font-bold hover:opacity-90 transition-opacity"
          >
            <Plus size={10} />
            {cartQty > 0 ? cartQty : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}

// ── LIKES TAB ─────────────────────────────────────────────────
function LikesTab({
  wishItems, onWish, onAdd, onLightbox, cart,
}: {
  wishItems: MenuItem[];
  onWish: (id: number) => void;
  onAdd: (item: MenuItem) => void;
  onLightbox: (item: MenuItem) => void;
  cart: CartItem[];
}) {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-shrink-0 px-5 pt-4 pb-3 border-b border-border">
        <h2 className="text-base font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Liked Dishes ❤️</h2>
        <p className="text-xs text-muted-foreground">{wishItems.length} favourite{wishItems.length !== 1 ? "s" : ""}</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: "none" }}>
        {wishItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <Heart size={36} className="mb-3 opacity-30" />
            <p className="font-semibold text-sm">Nothing liked yet</p>
            <p className="text-xs mt-1">Tap ❤️ on any dish to save it here</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {wishItems.map((item) => {
              const qty = cart.find((c) => c.id === item.id)?.qty ?? 0;
              return (
                <div key={item.id} className="flex items-center gap-3 bg-card rounded-2xl border border-border p-2.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => onLightbox(item)}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-muted cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">{item.name}</p>
                    <p className="text-primary font-bold text-xs mt-0.5">₹{item.price}</p>
                  </div>
                  <div className="flex flex-col gap-1.5 items-end">
                    <button onClick={() => onWish(item.id)} className="text-primary">
                      <Heart size={14} fill="currentColor" />
                    </button>
                    <button
                      onClick={() => onAdd(item)}
                      className="bg-primary text-primary-foreground px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-0.5"
                    >
                      <Plus size={9} />{qty > 0 ? qty : "Add"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── PROFILE TAB ───────────────────────────────────────────────
function ProfileTab() {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
      <div
        className="flex-shrink-0 flex flex-col items-center pt-7 pb-5"
        style={{ background: "linear-gradient(135deg, #ffb7ce 0%, #fde8ee 100%)" }}
      >
        <div className="w-18 h-18 rounded-full bg-white border-4 border-primary flex items-center justify-center shadow-lg mb-2.5" style={{ width: 72, height: 72 }}>
          <span className="text-3xl">👤</span>
        </div>
        <p className="font-bold text-sm">adiyarapu durga</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">adiyarapu.durga@email.com</p>
        <div className="flex items-center gap-1 mt-2 bg-white/60 px-3 py-1 rounded-full">
          <Award size={11} className="text-primary" />
          <span className="text-[11px] font-semibold text-primary">Gold Member</span>
        </div>
      </div>

      <div className="grid grid-cols-3 border-b border-border">
        {[{ label: "Orders", value: "24" }, { label: "Points", value: "1,240" }, { label: "Saved", value: "₹840" }].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center py-3.5 border-r border-border last:border-r-0">
            <span className="font-bold text-base text-primary">{value}</span>
            <span className="text-[10px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 flex flex-col gap-0.5">
        {[
          { icon: "📦", label: "My Orders" },
          { icon: "📍", label: "Delivery Addresses" },
          { icon: "💳", label: "Payment Methods" },
          { icon: "🎁", label: "Offers & Coupons" },
          { icon: "⭐", label: "Rate Us" },
          { icon: "📞", label: "Help & Support" },
          { icon: "ℹ️", label: "About Restaurant" },
        ].map(({ icon, label }) => (
          <button key={label} className="flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-secondary transition-colors text-left">
            <span className="text-base">{icon}</span>
            <span className="text-xs font-medium flex-1">{label}</span>
            <ChevronRight size={13} className="text-muted-foreground" />
          </button>
        ))}
      </div>

      <div className="mx-4 mb-5 rounded-2xl bg-secondary p-3.5 border border-border">
        <p className="text-xs font-bold mb-1.5">Your Kitchen</p>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 mb-1">
          <MapPin size={10} className="text-primary" /> Banjara Hills, Hyderabad
        </p>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
          <Phone size={10} className="text-primary" /> +91 93xxx xxxxx
        </p>
      </div>
    </div>
  );
}
