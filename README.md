# CRUD API (Fastify + TypeScript)

## 📌 Description

Simple CRUD API for managing a product catalog.
Built with Fastify and TypeScript using an in-memory database.

---

## ⚙️ Installation

```bash
npm install
```

---

## 🚀 Run application

### Development mode

```bash
npm run start:dev
```

### Production mode

```bash
npm run build
npm run start:prod
```

---

## 🌱 Environment variables

Create a `.env` file based on `.env.example`:

```env
PORT=4000
```

---

## 📡 API Endpoints

### Get all products

```
GET /api/products
```

### Get product by ID

```
GET /api/products/:productId
```

### Create product

```
POST /api/products
```

### Update product

```
PUT /api/products/:productId
```

### Delete product

```
DELETE /api/products/:productId
```

---

## 🧾 Request body example

```json
{
  "name": "Smartphone",
  "description": "Latest model",
  "price": 799,
  "category": "electronics",
  "inStock": true
}
```

---

## ❗ Error responses

* 400 — Invalid data or ID
* 404 — Product not found
* 500 — Internal server error
