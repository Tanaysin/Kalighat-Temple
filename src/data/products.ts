export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  fullDescription: string;
  image: string;
  features: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const categories = [
  "All Products",
  "Incense Sticks",
  "Diya",
  "Ghee",
  "Kum Kum",
  "Flowers",
  "Chunri",
  "Anna Prasad",
  "Dhunochi"
];

export const products: Product[] = [
  // Incense Sticks
  {
    id: "inc-001",
    name: "Sandal Incense Stick",
    category: "Incense Sticks",
    price: 70,
    description: "Soothing sandalwood aroma for relaxation and focus",
    fullDescription: "Experience the divine essence of pure sandalwood with our premium incense sticks. Each stick is carefully crafted using traditional methods, infusing your sacred space with a calming, woodsy aroma that promotes deep meditation and spiritual connection. The soothing scent of sandalwood has been used for centuries in Hindu rituals and is known to purify the atmosphere while enhancing concentration and inner peace.",
    image: "/sandal.jpeg",
    features: [
      "100% natural sandalwood fragrance",
      "Burns for 45-60 minutes per stick",
      "Hand-rolled using traditional methods",
      "Perfect for daily pooja and meditation",
      "Pack of 25 premium quality sticks"
    ],
    inStock: true,
    rating: 4.8,
    reviews: 245
  },
  {
    id: "inc-002",
    name: "Lavender Incense Stick",
    category: "Incense Sticks",
    price: 60,
    description: "Floral fragrance to relieve stress and calm senses",
    fullDescription: "Immerse yourself in the tranquil embrace of our lavender incense sticks. Known for their stress-relieving properties, these aromatic sticks create a peaceful sanctuary wherever they're lit. The gentle floral notes help calm anxious minds, promote restful sleep, and create an atmosphere of serenity perfect for evening prayers and relaxation rituals.",
    image: "/lavender.jpeg",
    features: [
      "Pure lavender essential oil blend",
      "Stress-relief and calming properties",
      "Ideal for evening meditation",
      "Long-lasting fragrance",
      "Pack of 20 aromatic sticks"
    ],
    inStock: true,
    rating: 4.7,
    reviews: 189
  },
  {
    id: "inc-003",
    name: "Pack Of 4 Incense Stick",
    category: "Incense Sticks",
    price: 120,
    description: "Sweet, fresh fragrance symbolizing purity and positivity",
    fullDescription: "Immerse your senses in divine tranquility with Kali’s 4-in-1 Incense Stick Collection, crafted to elevate your daily rituals. Each fragrance—Kalahari, Canopy, Teahupo’o, and Grove—blends natural essential oils with soothing undertones to purify your space and calm the spirit. Perfect for meditation, prayer, or gifting, this set brings a harmonious balance of aroma and devotion.",
    image: "/packof4incense.jpeg",
    features: [
      "Sacred  essence",
      "Symbol of purity and enlightenment",
      "Perfect for temple offerings",
      "Premium quality ingredients",
      "Pack of 30 divine sticks"
    ],
    inStock: true,
    rating: 4.9,
    reviews: 312
  },
  // Diya
  {
    id: "diy-001",
    name: "Brass Oil Diya",
    category: "Diya",
    price: 150,
    description: "Handcrafted brass diya for daily pooja rituals",
    fullDescription: "Illuminate your sacred space with this beautifully handcrafted brass oil diya. Made by skilled artisans using traditional metalworking techniques, each diya features intricate designs that catch and reflect the sacred flame. The timeless elegance of brass combined with the warm glow of ghee or oil creates an atmosphere of divine presence, making it perfect for daily aarti and special ceremonies.",
    image: "/brassdiya.jpeg",
    features: [
      "Pure brass construction",
      "Handcrafted by skilled artisans",
      "Traditional design with modern finish",
      "Suitable for ghee or oil",
      "Easy to clean and maintain",
      "Dimensions: 3 inches diameter"
    ],
    inStock: true,
    rating: 4.9,
    reviews: 428
  },
  {
    id: "diy-002",
    name: "Clay Diya ",
    category: "Diya",
    price: 90,
    description: "Eco-friendly clay diyas perfect for festive occasions (Set of 10)",
    fullDescription: "Celebrate festivals in the most authentic and eco-friendly way with our traditional clay diya pack. Handmade from natural clay using age-old techniques, these diyas connect you to centuries of Indian spiritual tradition. Perfect for Diwali, Karthigai Deepam, or any celebration, these earthen lamps represent the victory of light over darkness and create a magical ambiance when lit together.",
    image: "/claydiya.jpeg",
    features: [
      "100% natural clay",
      "Eco-friendly and biodegradable",
      "Set of 10 authentic diyas",
      "Perfect for festivals and celebrations",
      "Traditional handmade quality",
      "Support local artisans"
    ],
    inStock: true,
    rating: 4.6,
    reviews: 567
  },
  
  // Ghee
  {
    id: "ghe-001",
    name: "Cow Ghee",
    category: "Ghee",
    price: 180,
    description: "Pure cow ghee suitable for worship and cooking (250ml)",
    fullDescription: "Experience the sacred essence of pure cow ghee, traditionally prepared using time-honored methods. Our ghee is sourced from indigenous Indian cows and processed with utmost care to preserve its divine properties. The rich, golden ghee produces a steady, bright flame in diyas and fills your home with the auspicious aroma of sacred offerings. Also perfect for preparing naivedyam and prasad.",
    image: "/ghee.jpeg",
    features: [
      "100% pure cow ghee",
      "Traditional bilona method",
      "No preservatives or additives",
      "Perfect for diya lighting",
      "Creates bright, steady flame",
      "250ml premium quality"
    ],
    inStock: true,
    rating: 4.9,
    reviews: 891
  },

  {
    id: "ghe-003",
    name: "Organic Ghee",
    category: "Ghee",
    price: 350,
    description: "Certified organic ghee with rich texture (500ml)",
    fullDescription: "Elevate your spiritual practice with our certified organic ghee, produced from cows raised on organic pastures without any chemical inputs. This premium ghee represents purity in its truest form, making it ideal for the most sacred rituals and offerings. The rich, creamy texture and divine aroma create an atmosphere of sanctity, while supporting sustainable and ethical farming practices.",
    image: "/organicghee.jpeg",
    features: [
      "100% certified organic",
      "From grass-fed cows",
      "No hormones or antibiotics",
      "Rich, creamy texture",
      "Supports ethical farming",
      "500ml family pack"
    ],
    inStock: true,
    rating: 4.8,
    reviews: 412
  },
  // Kum Kum
  {
    id: "kum-001",
    name: "Traditional Kum Kum",
    category: "Kum Kum",
    price: 40,
    description: "Bright red kum kum with natural ingredients (50g)",
    fullDescription: "Apply the sacred mark of devotion with our traditional kum kum, prepared using authentic methods passed down through generations. This vibrant red powder is an essential element of Hindu rituals, symbolizing auspiciousness, strength, and the divine feminine energy. Perfect for applying tilak, decorating idols, and participating in religious ceremonies with proper reverence.",
    image: "/traditional-kumkum.jpg",
    features: [
      "Bright, vibrant red color",
      "Made with natural ingredients",
      "Traditional preparation method",
      "Suitable for daily tilak",
      "50g convenient pack",
      "Long-lasting color"
    ],
    inStock: true,
    rating: 4.7,
    reviews: 756
  },
 
  {
    id: "kum-003",
    name: "Temple Kum Kum Premium",
    category: "Kum Kum",
    price: 120,
    description: "Premium temple-grade kum kum for offerings",
    fullDescription: "Experience the sanctity of temple-grade kum kum, specially prepared for religious offerings and sacred ceremonies. This premium quality kum kum is the same grade used in major temples across India for abhishekam and special poojas. Its fine texture, brilliant color, and pure composition make it the ultimate choice for devotees seeking the highest quality for their spiritual practices.",
    image: "/templekumkum.jpeg",
    features: [
      "Temple-grade premium quality",
      "Fine, smooth texture",
      "Brilliant, lasting color",
      "Used in major temples",
      "Perfect for abhishekam",
      "150g sacred pack"
    ],
    inStock: true,
    rating: 5.0,
    reviews: 892
  },
  // Flowers
  {
    id: "flo-001",
    name: "Hibiscus Flowers",
    category: "Flowers",
    price: 50,
    description: "Fresh hibiscus for Devi and Hanuman worship (Pack of 10)",
    fullDescription: "Offer devotion with fresh, vibrant hibiscus flowers, specially revered in the worship of Goddess Durga and Lord Hanuman. These brilliant red blooms symbolize divine power and devotion. Carefully selected for their freshness and beauty, each flower is perfect for adorning deities, making garlands, or offering during aarti. The rich color and natural fragrance enhance the spiritual atmosphere of your prayers.",
    image: "/hibiscus.jpeg",
    features: [
      "Fresh, hand-picked flowers",
      "Ideal for Devi worship",
      "Vibrant red color",
      "Pack of 10 premium blooms",
      "Morning-fresh delivery",
      "Symbol of divine shakti"
    ],
    inStock: true,
    rating: 4.6,
    reviews: 445
  },
  {
    id: "flo-002",
    name: "Lotus Flowers",
    category: "Flowers",
    price: 100,
    description: "Sacred lotus flowers for special poojas (Pack of 5)",
    fullDescription: "Honor the divine with sacred lotus flowers, the most revered bloom in Hindu tradition. Symbol of purity, enlightenment, and spiritual awakening, the lotus is especially dear to Goddess Lakshmi and Lord Vishnu. These pristine flowers are perfect for special poojas, festivals, and significant religious ceremonies. Their divine beauty and sweet fragrance create an atmosphere of supreme sanctity.",
    image: "/lotus-flowers.jpg",
    features: [
      "Sacred lotus blooms",
      "Symbol of purity and enlightenment",
      "Perfect for Lakshmi pooja",
      "Pack of 5 divine flowers",
      "Premium selection",
      "Fresh and fragrant"
    ],
    inStock: true,
    rating: 4.9,
    reviews: 678
  },
  {
    id: "flo-003",
    name: "Mixed Flower ",
    category: "Flowers",
    price: 150,
    description: "Colorful garland of marigold and jasmine",
    fullDescription: "Beautify your deity and home with our stunning mixed flower garland, artfully woven with fresh marigolds and fragrant jasmine. This traditional combination represents the perfect balance of color and fragrance, making it ideal for decorating temples, welcoming guests, and celebrating special occasions. Each garland is freshly made with love and devotion, ensuring the flowers retain their beauty and aroma throughout your ceremonies.",
    image: "/mixflower.jpeg",
    features: [
      "Fresh marigold and jasmine mix",
      "Traditional weaving technique",
      "Vibrant and fragrant",
      "Length: 3 feet",
      "Perfect for deity decoration",
      "Hand-woven with care"
    ],
    inStock: true,
    rating: 4.8,
    reviews: 834
  },
  // Chunri
  {
    id: "chu-001",
    name: "Red Chunri",
    category: "Chunri",
    price: 100,
    description: "Traditional red chunri with golden border (2 meters)",
    fullDescription: "Adorn your sacred space with this beautiful red chunri featuring an elegant golden border. The vibrant red color symbolizes auspiciousness and divine energy, making it perfect for covering deity idols, decorating pooja thalis, and using during special ceremonies. The golden border adds a touch of regal elegance, while the soft fabric drapes beautifully over idols and altars.",
    image: "/chunri.jpeg",
    features: [
      "Pure red color with golden border",
      "Soft, quality fabric",
      "2 meters length",
      "Perfect for deity covering",
      "Traditional design",
      "Easy to drape and style"
    ],
    inStock: true,
    rating: 4.7,
    reviews: 567
  },
  {
    id: "chu-002",
    name: "Black Chunri",
    category: "Chunri",
    price: 150,
    description: "Beautiful printed chunri for goddess idol (3 meters)",
    fullDescription: "Grace your goddess idols with this charming polka dot chunri, featuring traditional prints in auspicious colors. The playful yet respectful design makes it especially popular for decorating Durga, Lakshmi, and Saraswati idols. The generous 3-meter length allows for creative draping styles, while the quality fabric ensures the chunri maintains its beauty through multiple ceremonies and festivals.",
    image: "/blackchunri.jpeg",
    features: [
      "Colorful polka dot design",
      "Traditional patterns",
      "3 meters generous length",
      "Ideal for goddess worship",
      "Vibrant, lasting colors",
      "Premium fabric quality"
    ],
    inStock: true,
    rating: 4.8,
    reviews: 423
  },
  {
    id: "chu-003",
    name: "Mata Chunri ",
    category: "Chunri",
    price: 250,
    description: "Mata chunri ",
    fullDescription: "Bring divine grace to your rituals with this traditional Mata Chunri, crafted in vibrant red and golden hues symbolizing prosperity and devotion. Decorated with sacred motifs and shimmering borders, it is ideal for Kalighat temple offerings, home puja, or festive décor. Lightweight and auspicious, this chunri embodies purity and reverence in every thread.",
    image: "/matachhunri.jpeg",
    features: [
      "Pure silk fabric",
      "Zari embroidery work",
      "Luxurious finish",
      "Premium quality",
      "Perfect for special occasions",
      "Gift-worthy presentation"
    ],
    inStock: true,
    rating: 5.0,
    reviews: 289
  },
  // Anna Prasad
  {
    id: "ann-001",
    name: "Panchamrit Mix Pack",
    category: "Anna Prasad",
    price: 60,
    description: "Sacred blend of milk, curd, honey, ghee, and sugar",
    fullDescription: "Prepare authentic panchamrit with our carefully curated mix pack, containing the five sacred ingredients used in Hindu rituals for abhishekam and prasad. This divine mixture represents the five elements of nature and is believed to purify both body and soul. Perfect for offering to deities during pooja, festivals, and special ceremonies. Each ingredient is selected for purity and quality.",
    image: "/panchamrit.jpg",
    features: [
      "Five sacred ingredients",
      "Pure and natural components",
      "Perfect for abhishekam",
      "Traditional preparation guide included",
      "Suitable for all deities",
      "Complete mix pack"
    ],
    inStock: true,
    rating: 4.7,
    reviews: 512
  },
  {
    id: "ann-002",
    name: "Peda Prasad",
    category: "Anna Prasad",
    price: 190,
    description: "Kesar Peda for naivedyam (250g)",
    fullDescription: "A symbol of devotion and purity, our Kesar Peda is freshly prepared from rich khoya, saffron, and pistachios—offering a melt-in-mouth sweetness blessed at Kalighat Temple. Perfect as temple prashad or a sacred festive offering, each bite carries the divine essence of tradition and faith.",
    image: "/peda.jpeg",
    features: [
      "Traditional recipe",
      "Pure Khoya sweetness",
      "Fresh Saffron blend",
      "250g ready-to-offer pack",
      "Perfect for naivedyam",
      "Made with devotion"
    ],
    inStock: true,
    rating: 4.9,
    reviews: 678
  },
  {
    id: "ann-003",
    name: "Dry Fruit Mix Prasad",
    category: "Anna Prasad",
    price: 120,
    description: "Premium mix of almonds, cashews, and raisins (100g)",
    fullDescription: "Offer the finest to the divine with our premium dry fruit mix prasad, featuring carefully selected almonds, cashews, and raisins. This nutritious and auspicious offering is perfect for all occasions and deities. The natural sweetness and richness of dry fruits make them a favored prasad in temples and homes. Each ingredient is cleaned, sorted, and packed with care to ensure supreme quality.",
    image: "/dry-fruit-prasad.jpg",
    features: [
      "Premium quality dry fruits",
      "Almonds, cashews, and raisins",
      "100g premium pack",
      "Rich and nutritious",
      "Perfect for all deities",
      "Hygienically packed"
    ],
    inStock: true,
    rating: 4.8,
    reviews: 445
  },
  // Dhunochi
  {
    id: "dhu-001",
    name: "Clay Dhunochi ",
    category: "Dhunochi",
    price: 80,
    description: "Traditional dhunochi for Durga Puja rituals",
    fullDescription: "Perform the sacred dhunuchi dance with our authentic clay dhunochi, specially crafted for Durga Puja and daily aarti rituals. This traditional Bengali incense holder allows you to offer fragrant smoke to the Goddess, creating an atmosphere of divine celebration. The clay construction ensures safe handling while maintaining the authentic feel of traditional worship practices.",
    image: "/dhunochi.jpeg",
    features: [
      "Authentic clay construction",
      "Perfect for Durga Puja",
      "Traditional Bengali design",
      "Safe and easy to use",
      "Small, manageable size",
      "Cultural heritage item"
    ],
    inStock: true,
    rating: 4.6,
    reviews: 334
  },
  
  
];
