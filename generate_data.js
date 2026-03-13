const fs = require('fs');
const path = require('path');

const categories = [
    {
        name: "Fruits & Vegetables",
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Dairy & Bread",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Snacks & Munchies",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Beverages",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Instant Foods",
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Personal Care",
        image: "https://images.unsplash.com/photo-1629367357497-6a161c9e8378?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Household Essentials",
        image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Frozen Foods",
        image: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=300"
    }
];

const generateProducts = () => {
    const products = [];
    let id = 1;

    const templates = {
        "Fruits & Vegetables": [
            { name: "Fresh Bananas", qty: "500 g", basePrice: 45, img: "1528825871115-3581a5387919" },
            { name: "Red Tomatoes", qty: "1 kg", basePrice: 60, img: "1592924357228-91a4daadcfea" },
            { name: "Potatoes", qty: "1 kg", basePrice: 40, img: "1518977676645-90ebaa2a6d7a" },
            { name: "Onions", qty: "1 kg", basePrice: 50, img: "1620574387722-e362144ddf37" },
            { name: "Carrots", qty: "500 g", basePrice: 35, img: "1598170845206-8d59bf3ff628" },
            { name: "Green Apples", qty: "4 pcs", basePrice: 120, img: "1568702846914-96c9058b76ce" },
            { name: "Garlic", qty: "200 g", basePrice: 30, img: "1540420773420-3366772f4999" },
            { name: "Ginger", qty: "100 g", basePrice: 20, img: "1611105658639-6612febb1b53" },
            { name: "Lemon", qty: "250 g", basePrice: 40, img: "1590502593747-4254b1f630ef" },
            { name: "Cabbage", qty: "1 pc", basePrice: 45, img: "1592395133605-e87f620bdcb3" },
            { name: "Cauliflower", qty: "1 pc", basePrice: 55, img: "1568051243-d3493e8e2baf" },
            { name: "Capsicum Green", qty: "250 g", basePrice: 30, img: "1554620021-d13fb6aa62dc" },
            { name: "Green Chilli", qty: "100 g", basePrice: 15, img: "1596649299486-5cdea75dc112" },
            { name: "Coriander Leaves", qty: "1 bunch", basePrice: 15, img: "1596700877908-1f19665bc7aa" },
            { name: "Watermelon", qty: "1 pc", basePrice: 90, img: "1587049352848-0d19bc16550b" }
        ],
        "Dairy & Bread": [
            { name: "Toned Milk", qty: "500 ml", basePrice: 27, img: "1550583724-b2692b85b150" },
            { name: "Full Cream Milk", qty: "500 ml", basePrice: 33, img: "1563636619-e9143da7973b" },
            { name: "White Bread", qty: "1 pack", basePrice: 45, img: "1598373182133-c9e894c25eb4" },
            { name: "Brown Bread", qty: "1 pack", basePrice: 50, img: "1509440159596-0249088772ff" },
            { name: "Amul Butter", qty: "100 g", basePrice: 58, img: "1589301760014-a927a3c301c3" },
            { name: "Cheese Slices", qty: "10 pcs", basePrice: 125, img: "1486297678162-eb2a19b0a32d" },
            { name: "Paneer", qty: "200 g", basePrice: 85, img: "1631452180519-c081f2118337" },
            { name: "Curd/Dahi", qty: "400 g", basePrice: 35, img: "1567116744040-cfc9d2f2c8d2" },
            { name: "Eggs", qty: "6 pcs", basePrice: 48, img: "1506976785307-8732e854bc0b" },
            { name: "Almond Milk", qty: "1 L", basePrice: 250, img: "1600788880650-ec4087b3263b" },
            { name: "Oat Milk", qty: "1 L", basePrice: 300, img: "1615410190509-009df382b6c3" },
            { name: "Greek Yogurt", qty: "100 g", basePrice: 45, img: "1488477181947-315bfc870c5e" },
            { name: "Fresh Cream", qty: "250 ml", basePrice: 65, img: "1637688339199-a1d2e1fa074f" },
            { name: "Mozzarella Cheese", qty: "200 g", basePrice: 135, img: "1550821033-de19f9794dca" },
            { name: "Pav Pack", qty: "6 pcs", basePrice: 30, img: "1608638161563-3ee2ce195861" }
        ],
        "Snacks & Munchies": [
            { name: "Lays Classic Salted", qty: "50 g", basePrice: 20, img: "1622227922687-fa21dce3e7c8" },
            { name: "Kurkure Masala", qty: "90 g", basePrice: 20, img: "1598642750699-246d84fbb7f4" },
            { name: "Doritos Nacho Cheese", qty: "60 g", basePrice: 30, img: "1600952841320-cc0a6cc11e4c" },
            { name: "Britannia Marie Gold", qty: "250 g", basePrice: 30, img: "1626073849313-2d5eaf43a05f" },
            { name: "Parle-G", qty: "800 g", basePrice: 75, img: "1558961363719-f024b4fccd7e" },
            { name: "Haldiram's Bhujia", qty: "400 g", basePrice: 105, img: "1615486171565-dfa2db7f69df" },
            { name: "Peanuts Salted", qty: "200 g", basePrice: 60, img: "1593368297071-8742880c1081" },
            { name: "Dark Fantasy Choco Fills", qty: "75 g", basePrice: 30, img: "1621345472851-f76dbbbb59cd" },
            { name: "Oreo Original", qty: "120 g", basePrice: 40, img: "1558961363719-f024b4fccd7e" },
            { name: "Almonds", qty: "200 g", basePrice: 250, img: "1508061461528-9192854b7ae2" },
            { name: "Cashews", qty: "100 g", basePrice: 160, img: "1615486171565-dfa2db7f69df" }, // fallback image
            { name: "Walnuts", qty: "200 g", basePrice: 380, img: "1524314781442-8c1d5ece1928" },
            { name: "Popcorn Butter", qty: "90 g", basePrice: 50, img: "1574542289139-787dbf07dbb3" },
            { name: "Pringles Original", qty: "110 g", basePrice: 110, img: "1600952841320-cc0a6cc11e4c" },
            { name: "Mixed Dry Fruits", qty: "250 g", basePrice: 450, img: "1508061461528-9192854b7ae2" }
        ],
        "Beverages": [
            { name: "Coca Cola", qty: "750 ml", basePrice: 40, img: "1622483767028-3f66f32aef97" },
            { name: "Sprite", qty: "750 ml", basePrice: 40, img: "1625772299849-227bbdfaee84" },
            { name: "Thumbs Up", qty: "750 ml", basePrice: 40, img: "1567171465-985160acab3a" },
            { name: "Red Bull Energy Drink", qty: "250 ml", basePrice: 125, img: "1653494791557-08013f982181" },
            { name: "Tropicana Orange Juice", qty: "1 L", basePrice: 110, img: "1600271886742-f049cd451bba" },
            { name: "Real Mixed Fruit Juice", qty: "1 L", basePrice: 115, img: "1615486171565-dfa2db7f69df" },
            { name: "Kinley Water", qty: "1 L", basePrice: 20, img: "1548839140-392e9e7135e5" },
            { name: "Filter Coffee Powder", qty: "200 g", basePrice: 180, img: "1559525839-b184a4d698c7" },
            { name: "Nescafe Classic", qty: "50 g", basePrice: 155, img: "1517487881594-2787fef5ebf7" },
            { name: "Taj Mahal Tea", qty: "250 g", basePrice: 160, img: "1576092768241-dec231879fc3" },
            { name: "Green Tea Teabags", qty: "25 pcs", basePrice: 145, img: "1564890369479-5ad60ce79ba9" },
            { name: "Diet Coke", qty: "300 ml", basePrice: 40, img: "1598214886806-c87b84b7078b" },
            { name: "Cold Coffee", qty: "200 ml", basePrice: 65, img: "1461023058943-07fc2029780a" },
            { name: "Coconut Water", qty: "200 ml", basePrice: 50, img: "1567171465-985160acab3a" },
            { name: "Monster Energy", qty: "350 ml", basePrice: 110, img: "1622483767028-3f66f32aef97" }
        ],
        "Instant Foods": [
            { name: "Maggi 2-Minute Noodles", qty: "140 g", basePrice: 28, img: "1612929633738-8fe44f7ec841" },
            { name: "Yippee Noodles", qty: "240 g", basePrice: 48, img: "1555507018-095cb700eaee" },
            { name: "Oats", qty: "1 kg", basePrice: 190, img: "1517673132405-b040e3ac71ee" },
            { name: "Kellogg's Corn Flakes", qty: "475 g", basePrice: 175, img: "1521404018873-1f198be128d5" },
            { name: "Chocos", qty: "250 g", basePrice: 140, img: "1521404018873-1f198be128d5" }, // fallback
            { name: "Muesli Fruit & Nut", qty: "400 g", basePrice: 320, img: "1517673132405-b040e3ac71ee" },
            { name: "Peanut Butter Creamy", qty: "340 g", basePrice: 160, img: "1588195155610-ea5f810df660" },
            { name: "Mixed Fruit Jam", qty: "500 g", basePrice: 145, img: "1588195155610-ea5f810df660" }, // fallback
            { name: "Cup Noodles Veg", qty: "70 g", basePrice: 50, img: "1612929633738-8fe44f7ec841" },
            { name: "Pasta Penne", qty: "500 g", basePrice: 65, img: "1555126634-1dd0eb352ff9" },
            { name: "Tomato Ketchup", qty: "950 g", basePrice: 135, img: "1583226920251-248cd906e579" },
            { name: "Soya Chunks", qty: "200 g", basePrice: 45, img: "1564890369479-5ad60ce79ba9" }, // fallback
            { name: "Idli/Dosa Batter", qty: "1 kg", basePrice: 80, img: "1567116744040-cfc9d2f2c8d2" }, // fallback
            { name: "Instant Poha", qty: "150 g", basePrice: 40, img: "1555507018-095cb700eaee" }, // fallback
            { name: "Mayonnaise", qty: "250 g", basePrice: 85, img: "1583226920251-248cd906e579" }
        ],
        "Personal Care": [
            { name: "Colgate Toothpaste", qty: "200 g", basePrice: 110, img: "1559828552-d1dcad3b05a7" },
            { name: "Dove Soap", qty: "3x100 g", basePrice: 160, img: "1608248543803-ba4f8c70ae0b" },
            { name: "Sunsilk Shampoo", qty: "340 ml", basePrice: 280, img: "1631729371254-42c2892f0e6e" },
            { name: "Hand Sanitizer", qty: "100 ml", basePrice: 50, img: "1584362916604-8b548b1bf76e" },
            { name: "Deodorant Sprite", qty: "150 ml", basePrice: 199, img: "1629367357497-6a161c9e8378" },
            { name: "Body Lotion", qty: "200 ml", basePrice: 220, img: "1556228578-0d85b1a4d571" },
            { name: "Face Wash", qty: "100 g", basePrice: 150, img: "1556228578-0d85b1a4d571" }, // fallback
            { name: "Razor Pack", qty: "1 pc", basePrice: 250, img: "1629367357497-6a161c9e8378" }, // fallback
            { name: "Shaving Cream", qty: "100 g", basePrice: 85, img: "1608248543803-ba4f8c70ae0b" }, // fallback
            { name: "Toothbrush Multi-pack", qty: "3 pcs", basePrice: 90, img: "1559828552-d1dcad3b05a7" },
            { name: "Talcum Powder", qty: "100 g", basePrice: 75, img: "1556228578-0d85b1a4d571" }, // fallback
            { name: "Hair Oil", qty: "300 ml", basePrice: 140, img: "1631729371254-42c2892f0e6e" }
        ],
        "Household Essentials": [
            { name: "Surf Excel Detergent", qty: "1 kg", basePrice: 250, img: "1583947215259-38e31be8751f" },
            { name: "Vim Dishwash Liquid", qty: "500 ml", basePrice: 110, img: "1583947581924-811cce4b4453" },
            { name: "Lizol Floor Cleaner", qty: "500 ml", basePrice: 105, img: "1645069258054-dfa2db7f69df" },
            { name: "Harpic Toilet Cleaner", qty: "500 ml", basePrice: 95, img: "1583947581924-811cce4b4453" },
            { name: "Garbage Bags Large", qty: "30 pcs", basePrice: 120, img: "1605335198032-4d1cccddeb4c" },
            { name: "Mosquito Repellent Liquid", qty: "45 ml", basePrice: 80, img: "1645069258054-dfa2db7f69df" }, // fallback
            { name: "Tissue Paper Roll", qty: "4 pcs", basePrice: 150, img: "1584362916604-8b548b1bf76e" }, // fallback
            { name: "Aluminum Foil", qty: "9 m", basePrice: 75, img: "1584362916604-8b548b1bf76e" } // fallback
        ],
        "Frozen Foods": [
            { name: "McCain French Fries", qty: "400 g", basePrice: 125, img: "1576107246835-cdcdb83e0da0" },
            { name: "Green Peas Frozen", qty: "500 g", basePrice: 65, img: "1558222218-b7b54eede3f3" },
            { name: "Chicken Nuggets", qty: "400 g", basePrice: 220, img: "1562967914618-4ea2d2a4501a" },
            { name: "Sweet Corn Frozen", qty: "500 g", basePrice: 85, img: "1558222218-b7b54eede3f3" },
            { name: "Ice Cream Vanilla", qty: "700 ml", basePrice: 150, img: "1570197780067-ce056345bc4a" }
        ]
    };

    for (const cat in templates) {
        templates[cat].forEach((item) => {
            // randomly assign stock from 0 to 20
            const stock = Math.random() > 0.9 ? 0 : Math.floor(Math.random() * 20) + 1;
            products.push({
                id: id++,
                name: item.name,
                category: cat,
                quantityLabel: item.qty,
                price: item.basePrice,
                stock: stock,
                image: \`https://images.unsplash.com/photo-\${item.img}?auto=format&fit=crop&q=80&w=300&h=300\`
      });
    });
  }
  
  // ensure we have exactly 100 items if we need to fill
  while (products.length < 100) {
    products.push({
      id: id++,
      name: \`Extra Product \${id}\`,
      category: "Snacks & Munchies",
      quantityLabel: "100 g",
      price: 50,
      stock: 10,
      image: "https://images.unsplash.com/photo-1599599811462-cb2647c23bc4?auto=format&fit=crop&q=80&w=300&h=300"
    });
  }

  return products;
};

const data = {
  categories,
  products: generateProducts()
};

fs.mkdirSync(path.join(__dirname, 'src', 'data'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'src', 'data', 'products.js'), 
  \`export const categories = \${JSON.stringify(data.categories, null, 2)};\\n\\nexport const products = \${JSON.stringify(data.products, null, 2)};\\n\`
);

console.log('Data generated successfully. Total products:', data.products.length);
