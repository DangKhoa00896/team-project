CREATE TABLE IF NOT EXISTS products (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- [THÊM] Dữ liệu mẫu để API có kết quả ngay
INSERT INTO products (name, price) VALUES
('iPhone 15 Pro Max', 34990000),
('MacBook Pro M3', 49990000),
('Tai nghe AirPods Pro 2', 5990000);
