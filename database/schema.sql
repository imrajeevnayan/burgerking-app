-- Burger King Web Application Database Schema
-- MySQL/PostgreSQL Compatible

-- Users Table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15),
    address TEXT,
    role ENUM('CUSTOMER', 'ADMIN') DEFAULT 'CUSTOMER',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Categories Table
CREATE TABLE categories (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
);

-- Products Table
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    discounted_price DECIMAL(10,2),
    image_url VARCHAR(500),
    ingredients TEXT,
    allergens TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    stock_quantity INT DEFAULT 0,
    category_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_category (category_id),
    INDEX idx_name (name),
    INDEX idx_available (is_available),
    INDEX idx_featured (is_featured),
    UNIQUE KEY unique_product_name (name)
);

-- Orders Table
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    payment_status ENUM('PENDING', 'PAID', 'FAILED', 'REFUNDED') DEFAULT 'PENDING',
    type ENUM('DELIVERY', 'PICKUP', 'DINE_IN') DEFAULT 'DELIVERY',
    subtotal DECIMAL(10,2),
    tax_amount DECIMAL(10,2),
    delivery_fee DECIMAL(10,2),
    discount_amount DECIMAL(10,2),
    total_amount DECIMAL(10,2),
    delivery_address TEXT,
    contact_number VARCHAR(20),
    special_instructions VARCHAR(100),
    payment_method VARCHAR(50),
    payment_reference VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    estimated_delivery_time TIMESTAMP,
    actual_delivery_time TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_order_number (order_number),
    INDEX idx_status (status),
    INDEX idx_created (created_at)
);

-- Order Items Table
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2),
    total_price DECIMAL(10,2),
    special_instructions VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_order (order_id),
    INDEX idx_product (product_id)
);

-- Sample Data Insertion

-- Insert sample categories
INSERT INTO categories (name, description, image_url) VALUES
('Premium Burgers', 'Delicious premium burgers with high-quality ingredients', '/images/categories/premium-burgers.jpg'),
('BK Cafe', 'Fresh coffee and beverages from BK Cafe', '/images/categories/bk-cafe.jpg'),
('Chicken Wings & Nuggets', 'Crispy chicken wings and nuggets', '/images/categories/chicken-wings.jpg'),
('Desserts', 'Sweet treats and desserts', '/images/categories/desserts.jpg'),
('Sides & Beverages', 'Delicious sides and refreshing beverages', '/images/categories/sides-beverages.jpg');

-- Get category IDs for products
-- Note: In a real application, you would get these via application logic
-- For now, we'll use the IDs that would be auto-generated (assuming sequential)

-- Insert sample products for Premium Burgers (assuming category_id = 1)
INSERT INTO products (name, description, price, discounted_price, is_featured, category_id, ingredients) VALUES
('Whopper', 'The iconic Burger King burger with flame-grilled beef patty', 299.00, NULL, TRUE, 1, 'Sesame bun, flame-grilled beef patty, lettuce, tomato, pickles, onions, ketchup, mayonnaise'),
('Chicken Whopper', 'Flame-grilled chicken patty with fresh vegetables', 279.00, NULL, FALSE, 1, 'Sesame bun, flame-grilled chicken patty, lettuce, tomato, pickles, onions, ketchup, mayonnaise'),
('Paneer King Melt', 'Crispy paneer patty with melted cheese', 189.00, 169.00, TRUE, 1, 'Brioche bun, crispy paneer patty, melted cheese, lettuce, tomato, special sauce'),
('Veggie Burger', 'Delicious vegetarian burger with fresh vegetables', 159.00, NULL, FALSE, 1, 'Sesame bun, veggie patty, lettuce, tomato, pickles, ketchup, mayonnaise'),
('Double Whopper', 'Two flame-grilled beef patties with all the fixings', 399.00, 359.00, TRUE, 1, 'Sesame bun, two flame-grilled beef patties, lettuce, tomato, pickles, onions, ketchup, mayonnaise');

-- Insert sample products for BK Cafe (assuming category_id = 2)
INSERT INTO products (name, description, price, is_featured, category_id) VALUES
('Americano Coffee', 'Rich and bold Americano coffee', 120.00, TRUE, 2),
('Cold Coffee', 'Refreshing cold coffee with ice', 150.00, FALSE, 2),
('Cappuccino', 'Creamy cappuccino with foam art', 140.00, FALSE, 2),
('Latte', 'Smooth latte with steamed milk', 160.00, FALSE, 2),
('Hot Chocolate', 'Rich and creamy hot chocolate', 130.00, FALSE, 2);

-- Insert sample products for Chicken Wings & Nuggets (assuming category_id = 3)
INSERT INTO products (name, description, price, is_featured, category_id) VALUES
('Chicken Wings (8 pieces)', '8 pieces of crispy chicken wings', 199.00, TRUE, 3),
('Chicken Nuggets (6 pieces)', '6 pieces of golden chicken nuggets', 149.00, FALSE, 3),
('Chicken Wings (12 pieces)', '12 pieces of crispy chicken wings', 299.00, FALSE, 3),
('Chicken Tenders', '4 crispy chicken tenderloins', 179.00, FALSE, 3);

-- Insert sample products for Desserts (assuming category_id = 4)
INSERT INTO products (name, description, price, is_featured, category_id) VALUES
('Apple Pie', 'Warm apple pie with cinnamon', 89.00, FALSE, 4),
('Soft Serve Ice Cream', 'Creamy vanilla soft serve ice cream', 79.00, TRUE, 4),
('Chocolate Sundae', 'Rich chocolate sundae with whipped cream', 99.00, FALSE, 4),
('Strawberry Shake', 'Thick and creamy strawberry milkshake', 129.00, FALSE, 4);

-- Insert sample products for Sides & Beverages (assuming category_id = 5)
INSERT INTO products (name, description, price, is_featured, category_id) VALUES
('French Fries', 'Crispy golden french fries', 99.00, TRUE, 5),
('Onion Rings', 'Crispy battered onion rings', 129.00, FALSE, 5),
('Coca Cola', 'Refreshing Coca Cola beverage', 60.00, TRUE, 5),
('Sprite', 'Crisp lemon-lime beverage', 60.00, FALSE, 5),
('Iced Tea', 'Refreshing iced tea', 80.00, FALSE, 5);

-- Insert sample admin user (password: admin123)
INSERT INTO users (username, email, password, first_name, last_name, role) VALUES
('admin', 'admin@burgerking.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDi', 'Admin', 'User', 'ADMIN');

-- Insert sample customer user (password: customer123)
INSERT INTO users (username, email, password, first_name, last_name, phone_number, address) VALUES
('customer1', 'customer1@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Doe', '9876543210', '123 Main Street, Mumbai, Maharashtra');

-- Sample orders for the customer
INSERT INTO orders (order_number, user_id, status, payment_status, type, subtotal, tax_amount, delivery_fee, total_amount, delivery_address, contact_number, payment_method) VALUES
('BK1703123456', 2, 'DELIVERED', 'PAID', 'DELIVERY', 598.00, 107.64, 50.00, 755.64, '123 Main Street, Mumbai, Maharashtra', '9876543210', 'CREDIT_CARD'),
('BK1703123457', 2, 'PREPARING', 'PAID', 'PICKUP', 378.00, 68.04, 0.00, 446.04, NULL, '9876543210', 'UPI');

-- Sample order items
INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price, special_instructions) VALUES
(1, 1, 1, 299.00, 299.00, NULL),
(1, 5, 2, 99.00, 198.00, 'Extra crispy'),
(1, 12, 1, 60.00, 60.00, 'Less ice'),
(2, 3, 2, 189.00, 378.00, NULL);

-- Indexes for better performance
CREATE INDEX idx_products_search ON products (name, description);
CREATE INDEX idx_orders_user_status ON orders (user_id, status);
CREATE INDEX idx_order_items_order ON order_items (order_id);

-- Views for common queries
CREATE VIEW featured_products_view AS
SELECT p.*, c.name as category_name 
FROM products p 
JOIN categories c ON p.category_id = c.id 
WHERE p.is_featured = TRUE AND p.is_available = TRUE;

CREATE VIEW category_with_product_count AS
SELECT c.*, COUNT(p.id) as product_count
FROM categories c
LEFT JOIN products p ON c.id = p.category_id AND p.is_available = TRUE
GROUP BY c.id;