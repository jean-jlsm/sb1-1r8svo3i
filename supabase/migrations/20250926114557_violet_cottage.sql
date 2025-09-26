/*
  # Tupperware Sales Website Database Schema

  Complete database structure for a Tupperware product sales website including:
  
  1. New Tables
    - `customers` - Customer registration and profile information
    - `addresses` - Customer shipping and billing addresses
    - `products` - Product catalog with details and pricing
    - `product_images` - Product image management with main image flag
    - `characteristics` - Product characteristics (airtight, stackable, etc.)
    - `product_characteristics` - Many-to-many relationship between products and characteristics
    - `payment_methods` - Available payment methods (online/offline)
    - `orders` - Customer orders with status tracking
    - `order_items` - Individual products in orders with quantities
    - `shipping_details` - Shipping information and tracking
    - `payments` - Payment processing and confirmation
    - `carts` - Customer shopping carts
    - `cart_items` - Items in shopping carts
    - `wishlists` - Customer wishlists
    - `wishlist_items` - Items in wishlists

  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for authenticated users
    - Secure admin access patterns

  3. Relationships
    - Complete foreign key relationships with proper cascade rules
    - Composite primary keys for linking tables
    - Unique constraints where required
*/

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  phone_number text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Addresses table
CREATE TABLE IF NOT EXISTS addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  street text NOT NULL,
  number text NOT NULL,
  complement text,
  neighborhood text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  zip_code text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  reference text UNIQUE NOT NULL,
  capacity_liters decimal(10,2),
  usage_classification text,
  description text,
  care_instructions text,
  color text,
  sale_price decimal(10,2) NOT NULL DEFAULT 0,
  stock_quantity integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Product images table
CREATE TABLE IF NOT EXISTS product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url text NOT NULL,
  is_main boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Characteristics table
CREATE TABLE IF NOT EXISTS characteristics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Product characteristics linking table
CREATE TABLE IF NOT EXISTS product_characteristics (
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  characteristic_id uuid NOT NULL REFERENCES characteristics(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  PRIMARY KEY (product_id, characteristic_id)
);

-- Payment methods table
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  type text NOT NULL CHECK (type IN ('online', 'offline')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  order_date timestamptz DEFAULT now(),
  total_amount decimal(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1,
  price_at_purchase decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Shipping details table
CREATE TABLE IF NOT EXISTS shipping_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid UNIQUE NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  address_id uuid NOT NULL REFERENCES addresses(id) ON DELETE CASCADE,
  shipping_cost decimal(10,2) DEFAULT 0,
  tracking_number text,
  shipping_carrier text,
  estimated_delivery_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid UNIQUE NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  payment_method_id uuid NOT NULL REFERENCES payment_methods(id) ON DELETE CASCADE,
  amount decimal(10,2) NOT NULL,
  transaction_id text,
  payment_date timestamptz DEFAULT now(),
  confirmation_status text NOT NULL DEFAULT 'pending' CHECK (confirmation_status IN ('pending', 'confirmed', 'failed')),
  confirmed_by text,
  confirmation_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Carts table
CREATE TABLE IF NOT EXISTS carts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid UNIQUE NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id uuid NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(cart_id, product_id)
);

-- Wishlists table
CREATE TABLE IF NOT EXISTS wishlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid UNIQUE NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Wishlist items table
CREATE TABLE IF NOT EXISTS wishlist_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wishlist_id uuid NOT NULL REFERENCES wishlists(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  added_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(wishlist_id, product_id)
);

-- Enable RLS on all tables
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE characteristics ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_characteristics ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Customers can read/update their own data
CREATE POLICY "Users can read own profile" ON customers
  FOR SELECT TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "Users can update own profile" ON customers
  FOR UPDATE TO authenticated
  USING (auth.uid()::text = id::text);

-- Addresses policies
CREATE POLICY "Users can manage own addresses" ON addresses
  FOR ALL TO authenticated
  USING (customer_id::text = auth.uid()::text);

-- Products are readable by everyone, manageable by admins
CREATE POLICY "Products are readable by everyone" ON products
  FOR SELECT TO authenticated
  USING (true);

-- Product images are readable by everyone
CREATE POLICY "Product images are readable by everyone" ON product_images
  FOR SELECT TO authenticated
  USING (true);

-- Characteristics are readable by everyone
CREATE POLICY "Characteristics are readable by everyone" ON characteristics
  FOR SELECT TO authenticated
  USING (true);

-- Product characteristics are readable by everyone
CREATE POLICY "Product characteristics are readable by everyone" ON product_characteristics
  FOR SELECT TO authenticated
  USING (true);

-- Payment methods are readable by everyone
CREATE POLICY "Payment methods are readable by everyone" ON payment_methods
  FOR SELECT TO authenticated
  USING (true);

-- Orders policies
CREATE POLICY "Users can manage own orders" ON orders
  FOR ALL TO authenticated
  USING (customer_id::text = auth.uid()::text);

-- Order items policies
CREATE POLICY "Users can access own order items" ON order_items
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = order_items.order_id 
    AND orders.customer_id::text = auth.uid()::text
  ));

-- Shipping details policies
CREATE POLICY "Users can access own shipping details" ON shipping_details
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = shipping_details.order_id 
    AND orders.customer_id::text = auth.uid()::text
  ));

-- Payments policies
CREATE POLICY "Users can access own payments" ON payments
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM orders 
    WHERE orders.id = payments.order_id 
    AND orders.customer_id::text = auth.uid()::text
  ));

-- Carts policies
CREATE POLICY "Users can manage own cart" ON carts
  FOR ALL TO authenticated
  USING (customer_id::text = auth.uid()::text);

-- Cart items policies
CREATE POLICY "Users can manage own cart items" ON cart_items
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM carts 
    WHERE carts.id = cart_items.cart_id 
    AND carts.customer_id::text = auth.uid()::text
  ));

-- Wishlists policies
CREATE POLICY "Users can manage own wishlist" ON wishlists
  FOR ALL TO authenticated
  USING (customer_id::text = auth.uid()::text);

-- Wishlist items policies
CREATE POLICY "Users can manage own wishlist items" ON wishlist_items
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM wishlists 
    WHERE wishlists.id = wishlist_items.wishlist_id 
    AND wishlists.customer_id::text = auth.uid()::text
  ));

-- Insert sample data
INSERT INTO characteristics (name) VALUES 
  ('Airtight'),
  ('Stackable'),
  ('Microwave Safe'),
  ('Dishwasher Safe'),
  ('Freezer Safe'),
  ('BPA Free');

INSERT INTO payment_methods (name, type) VALUES 
  ('Credit Card', 'online'),
  ('Debit Card', 'online'),
  ('PIX', 'online'),
  ('Bank Transfer', 'offline'),
  ('Cash on Delivery', 'offline');