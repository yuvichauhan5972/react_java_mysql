# ShopEase — E-Commerce Demo
React + Java 21 / Spring Boot + MySQL. Built as a learning project for AWS EC2 deployment.

## Features
- Product catalogue with search
- Add/remove items in shopping cart
- Checkout creates an order in MySQL
- View recent orders
- REST API with Spring Data JPA

This is a learning/demo checkout: it does not collect card details or process real payments.

## Database
Create a database and local app user in MySQL:

```sql
CREATE DATABASE ecommerce_db;
CREATE USER 'shopuser'@'localhost' IDENTIFIED BY 'ChangeThisPassword!';
GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'shopuser'@'localhost';
FLUSH PRIVILEGES;
```

The tables are created automatically by Spring JPA when the backend starts.

## Backend
Requires Java 21 and Maven.

```bash
cd backend
export DB_URL='jdbc:mysql://localhost:3306/ecommerce_db'
export DB_USERNAME='shopuser'
export DB_PASSWORD='ChangeThisPassword!'
mvn clean package
java -jar target/ecommerce-backend-0.0.1-SNAPSHOT.jar
```

API endpoints:
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/orders` — JSON: `{"customerName":"Aarav","email":"aarav@example.com","items":[{"productId":1,"quantity":2}]}`
- `GET /api/orders`

Backend listens on port 8080.

## Frontend
Requires Node.js LTS.

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

Vite uses port 5173 and proxies `/api` to `http://localhost:8080`.

For production:

```bash
npm run build
```

Serve `frontend/dist` using Nginx and proxy `/api/` to `http://127.0.0.1:8080/`.

## EC2 security
Allow inbound SSH (22) only from your IP and HTTP (80) from the internet (HTTPS 443 when configured). Do not expose MySQL 3306 or backend 8080 publicly when Nginx is the public entry point.

Use a strong database password and configure it via environment variables; do not commit production credentials. This demo does not include authentication, payment processing, tax, shipping integration, or production-grade order security.
