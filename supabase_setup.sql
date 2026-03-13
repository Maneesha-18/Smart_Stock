-- Supabase Database Setup for Smart Stock
-- Unified Script: Categories, Products, and Orders

-- 0. Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    quantity_label TEXT,
    price NUMERIC NOT NULL,
    stock INTEGER DEFAULT 0,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. Create Orders table
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    address TEXT NOT NULL,
    total_amount NUMERIC NOT NULL,
    status TEXT DEFAULT 'Order Confirmed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create Order Items table
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    product_name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    quantity INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Insert Initial Categories
INSERT INTO categories (name, image) VALUES
('Fruits & Vegetables', 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=300'),
('Dairy & Bread', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300'),
('Snacks & Munchies', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=300'),
('Beverages', 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300'),
('Instant Foods', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=300'),
('Personal Care', 'https://images.unsplash.com/photo-1629367357497-6a161c9e8378?auto=format&fit=crop&q=80&w=300'),
('Household Essentials', 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=300'),
('Frozen Foods', 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=300')
ON CONFLICT (name) DO NOTHING;

-- 6. Insert All Products (Consolidated from setup, seed, and expansion)
-- Initial Core Products (IDs 1-30)
INSERT INTO products (id, name, category_id, quantity_label, price, stock, image)
SELECT 1, 'Fresh Bananas', id, '500 g', 45, 12, 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 2, 'Red Tomatoes', id, '1 kg', 60, 8, 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 3, 'Potatoes', id, '1 kg', 40, 15, 'https://images.unsplash.com/photo-1518977676645-90ebaa2a6d7a?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 4, 'Onions', id, '1 kg', 50, 2, 'https://images.unsplash.com/photo-1620574387722-e362144ddf37?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 5, 'Carrots', id, '500 g', 35, 5, 'https://images.unsplash.com/photo-1598170845206-8d59bf3ff628?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 6, 'Green Apples', id, '4 pcs', 120, 10, 'https://images.unsplash.com/photo-1568702846914-96c9058b76ce?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 7, 'Garlic', id, '200 g', 30, 20, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 8, 'Ginger', id, '100 g', 20, 1, 'https://images.unsplash.com/photo-1611105658639-6612febb1b53?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 9, 'Lemon', id, '250 g', 40, 7, 'https://images.unsplash.com/photo-1590502593747-4254b1f630ef?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 10, 'Cabbage', id, '1 pc', 45, 14, 'https://images.unsplash.com/photo-1592395133605-e87f620bdcb3?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 11, 'Cauliflower', id, '1 pc', 55, 0, 'https://images.unsplash.com/photo-1568051243-d3493e8e2baf?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 12, 'Capsicum Green', id, '250 g', 30, 6, 'https://images.unsplash.com/photo-1554620021-d13fb6aa62dc?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 13, 'Green Chilli', id, '100 g', 15, 11, 'https://images.unsplash.com/photo-1596649299486-5cdea75dc112?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 14, 'Coriander Leaves', id, '1 bunch', 15, 9, 'https://images.unsplash.com/photo-1596700877908-1f19665bc7aa?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 15, 'Watermelon', id, '1 pc', 90, 4, 'https://images.unsplash.com/photo-1587049352848-0d19bc16550b?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 16, 'Toned Milk', id, '500 ml', 27, 15, 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 17, 'Full Cream Milk', id, '500 ml', 33, 8, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 18, 'White Bread', id, '1 pack', 45, 10, 'https://images.unsplash.com/photo-1598373182133-c9e894c25eb4?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 19, 'Brown Bread', id, '1 pack', 50, 5, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 20, 'Amul Butter', id, '100 g', 58, 12, 'https://images.unsplash.com/photo-1589301760014-a927a3c301c3?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 21, 'Cheese Slices', id, '10 pcs', 125, 6, 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 22, 'Paneer', id, '200 g', 85, 2, 'https://images.unsplash.com/photo-1631452180519-c081f2118337?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 23, 'Curd/Dahi', id, '400 g', 35, 18, 'https://images.unsplash.com/photo-1567116744040-cfc9d2f2c8d2?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 24, 'Eggs', id, '6 pcs', 48, 0, 'https://images.unsplash.com/photo-1506976785307-8732e854bc0b?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 25, 'Almond Milk', id, '1 L', 250, 4, 'https://images.unsplash.com/photo-1600788880650-ec4087b3263b?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 26, 'Oat Milk', id, '1 L', 300, 3, 'https://images.unsplash.com/photo-1615410190509-009df382b6c3?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 27, 'Greek Yogurt', id, '100 g', 45, 7, 'https://images.unsplash.com/photo-1488477181947-315bfc870c5e?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 28, 'Fresh Cream', id, '250 ml', 65, 9, 'https://images.unsplash.com/photo-1637688339199-a1d2e1fa074f?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 29, 'Mozzarella Cheese', id, '200 g', 135, 4, 'https://images.unsplash.com/photo-1550821033-de19f9794dca?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 30, 'Pav Pack', id, '6 pcs', 30, 5, 'https://images.unsplash.com/photo-1608638161563-3ee2ce195861?auto=format&fit=crop&q=80&w=300&h=300' FROM categories WHERE name = 'Dairy & Bread' 
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    category_id = EXCLUDED.category_id,
    quantity_label = EXCLUDED.quantity_label,
    price = EXCLUDED.price,
    stock = EXCLUDED.stock,
    image = EXCLUDED.image;

-- Reset SERIAL sequence after manual ID inserts
SELECT setval(pg_get_serial_sequence('products', 'id'), coalesce(max(id),0) + 1, false) FROM products;

-- Additional Products (Categories populated via SELECT)
-- Snacks, Beverages, Instant Foods, etc.
INSERT INTO products (name, category_id, quantity_label, price, stock, image)
SELECT 'Potato Chips', id, '150 g', 30, 50, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Nachos', id, '200 g', 65, 40, 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Salted Peanuts', id, '100 g', 45, 100, 'https://images.unsplash.com/photo-1536620300421-4f16b208940e?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Popcorn Kernel', id, '500 g', 80, 25, 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Cola Soda', id, '750 ml', 45, 60, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Orange Juice', id, '1 L', 95, 20, 'https://images.unsplash.com/photo-1589733901241-5e58cd2900dc?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Mineral Water', id, '1 L', 20, 200, 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Instant Coffee', id, '100 g', 180, 15, 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Cup Noodles', id, '70 g', 45, 80, 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Pasta Kit', id, '250 g', 120, 30, 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Instant Upma', id, '60 g', 25, 45, 'https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Shampoo', id, '400 ml', 250, 25, 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Hand Wash', id, '250 ml', 90, 40, 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Toothpaste', id, '150 g', 85, 55, 'https://images.unsplash.com/photo-1559591937-e62758f3346b?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Dishwash Gel', id, '500 ml', 110, 35, 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Floor Cleaner', id, '1 L', 160, 20, 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Detergent Powder', id, '1 kg', 220, 15, 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Frozen Veggies', id, '500 g', 130, 18, 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods' UNION ALL
SELECT 'Frozen Nuggets', id, '400 g', 180, 12, 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods';

-- Expansion Products
INSERT INTO products (name, category_id, quantity_label, price, stock, image)
SELECT 'Avocado', id, '1 pc', 150, 15, 'https://images.unsplash.com/photo-1523049673857-eb18f1d7dc58?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 'Blueberries', id, '125 g', 299, 10, 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 'Sweet Corn', id, '2 pcs', 45, 30, 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 'Broccoli', id, '1 pc', 85, 20, 'https://images.unsplash.com/photo-1452967712862-0cca1839ff27?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 'Red Bell Pepper', id, '2 pcs', 120, 12, 'https://images.unsplash.com/photo-1563513307168-a400ed4335aa?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Fruits & Vegetables' UNION ALL
SELECT 'Greek Yogurt Blueberry', id, '90 g', 65, 25, 'https://images.unsplash.com/photo-1488477181947-315bfc870c5e?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 'Croissants', id, '2 pcs', 140, 10, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 'Tofu Extra Firm', id, '200 g', 110, 15, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 'Salted Caramel Butter', id, '100 g', 180, 8, 'https://images.unsplash.com/photo-1589301760014-a927a3c301c3?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 'Lactose Free Milk', id, '1 L', 120, 20, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Dairy & Bread' UNION ALL
SELECT 'Dark Chocolate 70%', id, '80 g', 199, 45, 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Roasted Cashews', id, '200 g', 350, 30, 'https://images.unsplash.com/photo-1509911595633-720307ecaa15?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Gummy Bears', id, '150 g', 120, 50, 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Rice Cakes', id, '130 g', 110, 20, 'https://images.unsplash.com/photo-1599307767316-776533da8002?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Granola Bar', id, '35 g', 40, 100, 'https://images.unsplash.com/photo-1536304993881-ff6e9ec6ab3e?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Snacks & Munchies' UNION ALL
SELECT 'Green Tea Bags', id, '25 pcs', 220, 40, 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Energy Drink Red', id, '250 ml', 110, 60, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Sparkling Water', id, '500 ml', 85, 30, 'https://images.unsplash.com/photo-1551065191-2092f694fd35?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Coconut Water', id, '200 ml', 50, 50, 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Apple Cider', id, '500 ml', 180, 15, 'https://images.unsplash.com/photo-1571613316887-6f8d13ebc83d?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Beverages' UNION ALL
SELECT 'Spicy Ramen', id, '120 g', 150, 40, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Oats Porridge', id, '500 g', 199, 35, 'https://images.unsplash.com/photo-1586201327102-330ad3c32e9a?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Instant Soup Tomato', id, '40 g', 35, 100, 'https://images.unsplash.com/photo-1547592115-f996c8107937?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Masala Poha', id, '60 g', 30, 80, 'https://images.unsplash.com/photo-1605663737298-29e2858b9015?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Honey Mug Cake', id, '55 g', 55, 20, 'https://images.unsplash.com/photo-1586985289906-4069f0c926ff?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Instant Foods' UNION ALL
SELECT 'Moisturizing Cream', id, '100 ml', 350, 20, 'https://images.unsplash.com/photo-1570172619380-0a26f836a3c6?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Aloe Vera Gel', id, '150 ml', 180, 30, 'https://images.unsplash.com/photo-1564020148299-1ad52815299b?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Hair Wax', id, '75 g', 299, 15, 'https://images.unsplash.com/photo-1590159763121-7c9ff3121ce0?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Sunscreen SPF 50', id, '50 ml', 450, 10, 'https://images.unsplash.com/photo-1556229167-767098e91677?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Face Wash Neem', id, '100 ml', 120, 40, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Personal Care' UNION ALL
SELECT 'Multi-surface Cleaner', id, '500 ml', 199, 25, 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Garbage Bags Large', id, '15 pcs', 140, 50, 'https://images.unsplash.com/photo-1591193520257-c4bf01fa266a?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Laundry Pods', id, '20 pcs', 450, 15, 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Air Freshener Aqua', id, '250 ml', 180, 20, 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Scrub Pad Set', id, '3 pcs', 60, 100, 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Household Essentials' UNION ALL
SELECT 'Vanilla Ice Cream', id, '500 ml', 250, 15, 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods' UNION ALL
SELECT 'Frozen Pizza', id, '350 g', 399, 10, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods' UNION ALL
SELECT 'Frozen Green Peas', id, '1 kg', 180, 20, 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods' UNION ALL
SELECT 'Chicken Kebabs', id, '250 g', 299, 12, 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods' UNION ALL
SELECT 'Frozen Berries Mix', id, '300 g', 550, 8, 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=300' FROM categories WHERE name = 'Frozen Foods';

-- 7. Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- 8. Policies
-- Categories Policy
DROP POLICY IF EXISTS "Allow public read-only access for categories" ON categories;
CREATE POLICY "Allow public read-only access for categories" ON categories FOR SELECT USING (true);

-- Products Policy (Added UPDATE for stock reduction)
DROP POLICY IF EXISTS "Allow public access for products" ON products;
DROP POLICY IF EXISTS "Allow public select for products" ON products;
DROP POLICY IF EXISTS "Allow public update for products" ON products;

CREATE POLICY "Allow public select for products" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public update for products" ON products FOR UPDATE USING (true) WITH CHECK (true);

-- Orders Policy
DROP POLICY IF EXISTS "Allow public to insert orders" ON orders;
CREATE POLICY "Allow public to insert orders" ON orders FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow public read-only access for orders" ON orders;
CREATE POLICY "Allow public read-only access for orders" ON orders FOR SELECT USING (true);

-- Order Items Policy
DROP POLICY IF EXISTS "Allow public to insert order items" ON order_items;
CREATE POLICY "Allow public to insert order items" ON order_items FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow public read-only access for order items" ON order_items;
CREATE POLICY "Allow public read-only access for order items" ON order_items FOR SELECT USING (true);
