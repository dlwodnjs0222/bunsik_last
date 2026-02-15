INSERT INTO ORDERS (product_id, quantity, total_price, customer_name, customer_email, order_date, status) VALUES
(1, 1, 1200000.0, '분식', 'hong@example.com', CURRENT_TIMESTAMP(), 'COMPLETED'),
(2, 2, 1600000.0, '분식', 'kim@example.com', CURRENT_TIMESTAMP(), 'PENDING'),
(3, 1, 300000.0, '분식', 'lee@example.com', CURRENT_TIMESTAMP(), 'PROCESSING');