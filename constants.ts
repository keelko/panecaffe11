import type { Product, Extra } from './types';

export const RESTAURANT_ADDRESS = "Via Pasquale Stanislao Mancini 13, 83031 Ariano Irpino (AV)";

export const DELIVERY_FEE = 3;

export const REMOVABLE_INGREDIENTS = ['formaggio', 'bacon', 'insalata', 'pomodoro', 'cipolla', 'cetrioli'];

export const EXTRAS_BURGER: Extra[] = [
    { name: 'Bacon', price: 1 },
    { name: 'Doppio Formaggio', price: 1 },
    { name: 'Doppio Hamburger', price: 4 },
];

export const EXTRAS_SAUCES: Extra[] = [
    { name: 'Ketchup', price: 0 },
    { name: 'Maionese', price: 0 },
    { name: 'Barbecue', price: 0 },
    { name: 'Cetriolini', price: 1 },
];

export const FRY_SAUCES: Extra[] = [
    { name: 'Ketchup', price: 0 },
    { name: 'Maionese', price: 0 },
    { name: 'Barbecue', price: 0 },
];

// These are drinks for the menu option, price is 0 as it's included.
export const DRINKS: Product[] = [
  { id: 101, name: "Coca Cola", price: 0, description: "33cl", image: "https://i.imgur.com/I39zBFO.png", category: 'drink', isDrink: true },
  { id: 109, name: "Coca Cola Zero", price: 0, description: "33cl", image: "https://www.acqua.store/wp-content/uploads/2024/09/coca-cola-zero-lat-33cl.webp", category: 'drink', isDrink: true },
  { id: 102, name: "Fanta", price: 0, description: "33cl", image: "https://i.imgur.com/kgcxxR1.png", category: 'drink', isDrink: true },
  { id: 103, name: "Sprite", price: 0, description: "33cl", image: "https://i.imgur.com/SBHwZQ7.png", category: 'drink', isDrink: true },
  { id: 104, name: "Estathé Limone", price: 0, description: "33cl", image: "https://i.imgur.com/mAxJlOq.png", category: 'drink', isDrink: true },
  { id: 108, name: "Estathé Pesca", price: 0, description: "33cl", image: "https://i.imgur.com/evKbSj3.png", category: 'drink', isDrink: true },
  { id: 105, name: "Birra Castello", price: 0, description: "33cl", image: "https://cdn.tescoma.com/content/images/product/boccale-birra-piccolo-mybeer-salute_144119.jpg?width=2048", category: 'drink', isDrink: true },
  { id: 106, name: "Acqua Naturale", price: 0, description: "33cl", image: "https://i.imgur.com/w8aQbQc.png", category: 'drink', isDrink: true },
  { id: 107, name: "Acqua Frizzante", price: 0, description: "33cl", image: "https://i.imgur.com/cPU8HfW.png", category: 'drink', isDrink: true },
];

export const KIDS_DRINKS: Product[] = DRINKS.filter(drink => 
    !drink.name.toLowerCase().includes('birra') &&
    !drink.name.toLowerCase().includes('nastro azzurro') &&
    !drink.name.toLowerCase().includes('becks') &&
    !drink.name.toLowerCase().includes('heineken') &&
    !drink.name.toLowerCase().includes('weisse') &&
    !drink.name.toLowerCase().includes('ipa')
);


export const PRODUCTS: Product[] = [
  // Panini del Mese
  {
    id: 37, name: "Joker 2.0", price: 12, menuPrice: 17, category: 'panini-del-mese',
    description: "Hamburger di manzo, gorgonzola, zucca al forno, chips di cipolla, maionese.",
    image: "https://i.imgur.com/gIiM0oF.png",
    galleryImages: ["https://i.imgur.com/v4f76on.png"],
    ingredients: ["Hamburger di Manzo", "Gorgonzola (formaggio)", "Zucca al forno", "Chips di cipolla", "Maionese"],
  },
  {
    id: 38, name: "Giorgione 2.0", price: 12, menuPrice: 17, category: 'panini-del-mese',
    description: "Hamburger di manzo, crema di patate arrosto, provola, broccoli spadellati, maionese.",
    image: "https://i.imgur.com/NcICtpd.png",
    galleryImages: ["https://i.imgur.com/mPWwOTj.png"],
    ingredients: ["Hamburger di Manzo", "Crema di patate arrosto", "Provola (formaggio)", "Broccoli spadellati", "Maionese"],
  },

  // Hamburger
  {
    id: 1, name: "Classico", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, insalata, pomodoro e bacon.",
    image: "https://i.imgur.com/ef6SXEe.png",
    ingredients: ["Hamburger di Manzo", "Provola (formaggio)", "Insalata", "Pomodoro", "Bacon"],
    galleryImages: ["https://i.imgur.com/EiYXakH.png", "https://i.imgur.com/E9KWa9F.png"],
  },
  {
    id: 2, name: "Cheeseburger", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, cheddar, bacon, cipolla caramellata, insalata e pomodoro.",
    image: "https://i.imgur.com/6LAQ19M.png",
    ingredients: ["Hamburger di Manzo", "Cheddar (formaggio)", "Bacon", "Cipolla caramellata", "Insalata", "Pomodoro"],
  },
  {
    id: 3, name: "Signore degli Anelli", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, bacon, anelli di cipolla, maionese e salsa bbq.",
    image: "https://i.imgur.com/wJC8l8C.png",
    ingredients: ["Hamburger di Manzo", "Provola (formaggio)", "Bacon", "Anelli di Cipolla", "Maionese", "Salsa BBQ"],
    galleryImages: ["https://i.imgur.com/aAFQ3CQ.png", "https://i.imgur.com/zzNIT3K.png"],
  },
  {
    id: 4, name: "Smash Classic", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, provola, cipolla caramellata, bacon e insalata di cavolo.",
    image: "https://i.imgur.com/NfgNPFu.png",
    ingredients: ["Doppio Smashburger 90g", "Provola (formaggio)", "Cipolla Caramellata", "Bacon", "Insalata di Cavolo"],
  },
  {
    id: 5, name: "Smash American", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, cheddar, crispy bacon, cetriolini e salsa cane's.",
    image: "https://i.imgur.com/NfgNPFu.png",
    ingredients: ["Doppio Smashburger 90g", "Cheddar (formaggio)", "Crispy Bacon", "Cetriolini", "Salsa Cane's"],
    galleryImages: ["https://i.imgur.com/Jo2wUZC.png", "https://i.imgur.com/WffE6mZ.png"],
  },
  {
    id: 6, name: "Smash Pork", price: 12, menuPrice: 17, category: 'hamburger',
    description: "Smashburger da 90g, pulled pork, cheddar, bacon e salsa cane's.",
    image: "https://i.imgur.com/NfgNPFu.png",
    ingredients: ["Smashburger 90g", "Pulled Pork", "Cheddar (formaggio)", "Bacon", "Salsa Cane's"],
  },
  {
    id: 51, name: "San’ duja smash", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, nduja calabra, provola, cipolla caramellata.",
    image: "https://i.imgur.com/6zU7iIP.png",
    ingredients: ["Doppio Smashburger 90g", "Nduja Calabra", "Provola (formaggio)", "Cipolla Caramellata"],
    galleryImages: ["https://i.imgur.com/Dq7bbAB.png"],
  },
  
  // American Sandwich
  {
    id: 52, name: "Brisket sandwich", price: 15, menuPrice: 20, category: 'american-sandwich',
    description: "Brisket (Punta di petto di manzo), cheddar fuso, insalata di cavolo, salsa segreta.",
    image: "https://i.imgur.com/tvWJJtG.png",
    ingredients: ["Brisket (Punta di petto di manzo)", "Cheddar fuso (formaggio)", "Insalata di cavolo", "Salsa segreta"],
  },

  // Sandwiches di Maiale
  {
    id: 7, name: "Hot Dog", price: 7, menuPrice: 12, category: 'sandwich-maiale',
    description: "Wurstel di maiale affumicato, cheddar, bacon, ketchup o senape.",
    image: "https://i.imgur.com/ZWQO4Jq.png",
    ingredients: ["Wurstel di Maiale Affumicato", "Cheddar (formaggio)", "Bacon", "Ketchup o Senape"],
    galleryImages: ["https://i.imgur.com/EYt3K8E.png"],
  },
  {
    id: 8, name: "Big Pork", price: 10, menuPrice: 15, category: 'sandwich-maiale',
    description: "Maialino cotto a bassa temperatura in forno a legna, cheddar e bacon.",
    image: "https://i.imgur.com/99v7zpB.png",
    ingredients: ["Maialino a bassa temperatura", "Cheddar (formaggio)", "Bacon"],
  },
  
  // Sandwiches di Pollo
  {
    id: 10, name: "Pec Chicken", price: 8, menuPrice: 13, category: 'sandwich-pollo',
    description: "Petto di pollo panato e fritto, provola, insalata e tzatziki.",
    image: "https://i.imgur.com/PKc70V0.png",
    ingredients: ["Petto di Pollo Panato", "Provola (formaggio)", "Insalata", "Tzatziki"],
  },
  {
    id: 11, name: "Chicken Crunch", price: 10, menuPrice: 15, category: 'sandwich-pollo',
    description: "Pollo alla paprika pastellato e fritto, insalata, stealth fries e salsa allo yogurt.",
    image: "https://i.imgur.com/7Nz80IN.png",
    ingredients: ["Pollo alla Paprika", "Insalata", "Stealth Fries", "Salsa allo Yogurt"],
  },
  {
    id: 12, name: "Pol - Corn", price: 10, menuPrice: 15, category: 'sandwich-pollo',
    description: "Pollo impanato nei corn flakes, salsa yogurt, pomodoro, insalata e salsa sweet chili.",
    image: "https://i.imgur.com/0LnF4y2.jpeg",
    ingredients: ["Pollo impanato nei Corn Flakes", "Salsa Yogurt", "Pomodoro", "Insalata", "Salsa Sweet Chili"],
  },

  // Vegetariano
  {
    id: 13, name: "Vegetariano", price: 9, menuPrice: 14, category: 'veggy',
    description: "Broccoli, provola panata e fritta, crema di patate arrosto e maionese.",
    image: "https://i.imgur.com/aUGn1kN.png",
    ingredients: ["Broccoli", "Provola panata e fritta (formaggio)", "Crema di patate arrosto", "Maionese"],
  },

  // Menu Kids & Junior
  {
    id: 14, name: "Menù Kids", price: 10, category: 'kids-junior',
    description: "Miniburger, ketchup, maionese, patatine fritte e bibita.",
    image: "https://i.imgur.com/CZZP9r9.png",
    ingredients: ["Miniburger", "Ketchup", "Maionese", "Patatine Fritte", "Bibita"],
    imagePosition: 'bottom',
  },
  {
    id: 15, name: "Menù Junior", price: 10, category: 'kids-junior',
    description: "Hamburger, cheddar, bacon, patatine fritte, ketchup/maionese e bibita.",
    image: "https://i.imgur.com/P4QDEkr.png",
    ingredients: ["Hamburger", "Cheddar (formaggio)", "Bacon", "Patatine Fritte", "Ketchup/Maionese", "Bibita"],
    imagePosition: 'bottom',
  },

  // Chips
  {
    id: 16, name: "Patate Classiche", price: 4, category: 'chips',
    description: "Porzione di patatine fritte classiche. Includono salse in bustina (Ketchup, Maionese).",
    image: "https://i.imgur.com/UTefjLJ.png",
  },
  {
    id: 17, name: "Patate Bacon e Cheddar", price: 6, category: 'chips',
    description: "Patatine fritte con bacon croccante e cheddar fuso. Includono salse in bustina (Ketchup, Maionese, BBQ).",
    image: "https://i.imgur.com/z3mnYqm.png",
    galleryImages: ["https://i.imgur.com/2bxm5Ax.png"],
    imagePosition: 'center 85%',
  },
  {
    id: 18, name: "Patate Pulled Pork e Cheddar", price: 8, category: 'chips',
    description: "Patatine fritte con pulled pork, cheddar fuso e salsa bbq. Includono salse in bustina.",
    image: "https://i.imgur.com/sfuXkZJ.png",
    galleryImages: ["https://i.imgur.com/5j6sdlV.png", "https://i.imgur.com/OB53IG4.jpeg"],
  },

  // Starter
  {
    id: 19, name: "Alette di Pollo Fritte", price: 5, category: 'starter',
    description: "6 Pezzi di alette di pollo croccanti e saporite.",
    image: "https://i.imgur.com/sUFH4dJ.png",
    galleryImages: ["https://i.imgur.com/T205g8u.png"],
    imagePosition: 'center 85%',
  },
  {
    id: 20, name: "Nuggets di Pollo", price: 5, category: 'starter',
    description: "6 Pezzi di bocconcini di pollo panati e fritti.",
    image: "https://i.imgur.com/Mj5JdYe.png",
    galleryImages: ["https://i.imgur.com/ofQ78Us.png"],
    imagePosition: 'center 85%',
  },
  {
    id: 21, name: "Anelli di Cipolla e Salsa Crispy", price: 5, category: 'starter',
    description: "8 Pezzi di anelli di cipolla in pastella con salsa crispy.",
    image: "https://i.imgur.com/Mgy1Fis.png",
  },
  {
    id: 54, name: "Arancino al Ragù", price: 2.5, category: 'starter',
    description: "Un arancino artigianale ripieno di ragù, piselli e mozzarella. 1 pezzo (220g circa).",
    image: "https://i.imgur.com/j0Wbv68.png",
    ingredients: ["Riso", "Ragù", "Piselli", "Mozzarella"],
  },
  {
    id: 55, name: "Crocché di patate", price: 2, category: 'starter',
    description: "Crocché di patate fresche con cuore filante di provola e salame Napoli. 1 pezzo (170g circa).",
    image: "https://i.imgur.com/2bWbK4Q.png",
    ingredients: ["Patate", "Provola", "Salame Napoli"],
  },
  {
    id: 56, name: "Frittatina di pasta", price: 2, category: 'starter',
    description: "Classica frittatina di bucatini con besciamella, carne macinata, prosciutto cotto e piselli. 1 pezzo (170g circa).",
    image: "https://i.imgur.com/JXicCIC.png",
    ingredients: ["Bucatini", "Besciamella", "Carne macinata", "Prosciutto cotto", "Piselli"],
  },
  {
    id: 57, name: "Crocché Bacon e Cheddar fuso", price: 3, category: 'starter',
    description: "Crocché di patate artigianale, farcito con bacon croccante e cheddar fuso. 1 pezzo (200g circa).",
    image: "https://i.imgur.com/7E8adeG.png",
    ingredients: ["Patate", "Provola", "Salame Napoli", "Bacon", "Cheddar"],
  },

  // Box
  {
    id: 23, name: "Baby Crunch Box", price: 8, category: 'box',
    description: "Stick di pollo panati e fritti, patatine fritte, anelli di cipolla e salsa cane's.",
    image: "https://i.imgur.com/fzhXBA0.png",
  },
  {
    id: 24, name: "Chicken Box", price: 15, category: 'box',
    description: "La tua box comprende 4 tipi di pollo: Alette (5pz), Nuggets (5pz), Baby crunch (5pz), Stick di pollo ai corn flakes (5pz). Comprende le seguenti salse: Cane's, Cheddar, BBQ, Cheddar.",
    image: "https://i.imgur.com/dAHbcNK.jpeg",
  },

  // Dolci
  {
    id: 25, name: "Donuts", price: 2, category: 'dolci',
    description: "Ciambella fritta e glassata, vari gusti disponibili.",
    image: "https://i.imgur.com/Bj8stKu.png",
  },

  // Salse
  { id: 39, name: "Salsa Cane's", price: 1, description: "La nostra salsa speciale.", image: "https://i.imgur.com/DSgrypZ.png", category: 'salse' },
  { id: 40, name: "Salsa Crispy", price: 1, description: "Salsa per un tocco croccante.", image: "https://i.imgur.com/ODZXJfw.png", category: 'salse' },
  { 
    id: 53, 
    name: "Salsa Cheddar", 
    price: 1, 
    description: "Salsa al formaggio cheddar, perfetta per patatine e panini.", 
    image: "https://i.imgur.com/VQiNmK2.png", 
    category: 'salse',
    variants: [
      { name: 'Small', price: 1.5 },
      { name: 'Large', price: 3.5 },
    ]
  },
  
  // Bibite standalone
  { id: 29, name: "Acqua Naturale", price: 1, description: "Naturale 33cl", image: "https://i.imgur.com/w8aQbQc.png", category: 'drink', isDrink: true },
  { id: 35, name: "Acqua Frizzante", price: 1, description: "Frizzante 33cl", image: "https://i.imgur.com/cPU8HfW.png", category: 'drink', isDrink: true },
  { id: 30, name: "Coca Cola", price: 2, description: "33cl", image: "https://i.imgur.com/I39zBFO.png", category: 'drink', isDrink: true },
  { id: 49, name: "Coca Cola Zero", price: 2, description: "33cl", image: "https://www.acqua.store/wp-content/uploads/2024/09/coca-cola-zero-lat-33cl.webp", category: 'drink', isDrink: true },
  { id: 50, name: "Pepsi", price: 2, description: "33cl", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Pepsi_logo_2014.svg/1509px-Pepsi_logo_2014.svg.png", category: 'drink', isDrink: true },
  { id: 31, name: "Fanta", price: 2, description: "33cl", image: "https://i.imgur.com/kgcxxR1.png", category: 'drink', isDrink: true },
  { id: 32, name: "Sprite", price: 2, description: "33cl", image: "https://i.imgur.com/SBHwZQ7.png", category: 'drink', isDrink: true },
  { id: 33, name: "Estathé Limone", price: 2, description: "33cl", image: "https://i.imgur.com/mAxJlOq.png", category: 'drink', isDrink: true },
  { id: 36, name: "Estathé Pesca", price: 2, description: "33cl", image: "https://i.imgur.com/evKbSj3.png", category: 'drink', isDrink: true },
  { id: 45, name: "Redbull", price: 2.5, description: "25cl", image: "https://upload.wikimedia.org/wikipedia/it/9/98/Red_Bull_Logo.png", category: 'drink', isDrink: true },
  { id: 34, name: "Birra Castello", price: 2, description: "33cl", image: "https://cdn.tescoma.com/content/images/product/boccale-birra-piccolo-mybeer-salute_144119.jpg?width=2048", category: 'drink', isDrink: true },
  { id: 43, name: "Birra Castello 0.5L", price: 3.5, description: "50cl", image: "https://cdn.tescoma.com/content/images/product/boccale-birra-piccolo-mybeer-salute_144119.jpg?width=2048", category: 'drink', isDrink: true },
  { id: 46, name: "Nastro Azzurro", price: 2, description: "33cl", image: "https://cdn.winelivery.com/public/products/images/62cfecb258e12b006793fd36.jpeg", category: 'drink', isDrink: true },
  { id: 47, name: "Becks", price: 2, description: "33cl", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqGlW5bafAUHt4IDIzmqN3LoH0Z2IOA813UA&s", category: 'drink', isDrink: true },
  { id: 48, name: "Heineken", price: 2, description: "33cl", image: "https://eu.beerwulf.com/cdn/shop/files/Draught_keg_5L_Heineken_original_2.png?v=1753183787", category: 'drink', isDrink: true },
  { id: 42, name: "Weisse", price: 4, description: "50cl", image: "https://cdn.tescoma.com/content/images/product/boccale-birra-piccolo-mybeer-salute_144119.jpg?width=2048", category: 'drink', isDrink: true },
  { id: 44, name: "IPA", price: 5, description: "33cl", image: "https://www.topbeer.it/image/cache/wp/lj/slideshow/ipa-luppolo-350x525.webp", category: 'drink', isDrink: true },
];