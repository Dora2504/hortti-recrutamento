CREATE TABLE product (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) DEFAULT 0,
    stock INTEGER DEFAULT 0,
    volume INTEGER,
    weight INTEGER,
    imageUrl VARCHAR(500),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seeds com dados mais realistas
INSERT INTO product (name, category, price, stock, volume, weight, imageUrl) VALUES
('Maçã Fuji', 'fruta', 8.99, 50, NULL, 150, 'https://example.com/maca-fuji.jpg'),
('Banana Nanica', 'fruta', 4.99, 100, NULL, 200, 'https://example.com/banana-nanica.jpg'),
('Alface Crespa', 'verdura', 3.50, 30, NULL, 300, 'https://example.com/alface-crespa.jpg'),
('Cenoura', 'legume', 5.25, 80, NULL, 500, 'https://example.com/cenoura.jpg'),
('Tomate', 'legume', 7.80, 60, NULL, 400, 'https://example.com/tomate.jpg'),
('Laranja Pera', 'fruta', 6.40, 120, NULL, 180, 'https://example.com/laranja-pera.jpg');

-- Usuário para autenticação (se necessário)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

INSERT INTO users (username, password) VALUES 
('admin', '$2b$10$your-hashed-password-here'); -- senha: admin