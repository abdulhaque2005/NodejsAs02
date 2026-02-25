# NodejsAs02
# 🛒 E-Commerce Product API  
### Express.js REST API (In-Memory Data)

A simple RESTful API built using **Node.js + Express** to manage product listings for an e-commerce platform.

⚡ This project uses an **in-memory JSON array** (No database).  
⚡ Built following proper **REST principles**.  
⚡ Uses correct **HTTP status codes**.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- CORS
- JavaScript

---

# 📦 Product Structure

Each product follows this format:

```json
{
  "id": 1,
  "name": "Wireless Mouse",
  "category": "Electronics",
  "price": 799,
  "stock": 25,
  "rating": 4.3
}
```

---

# 📌 API Routes

---

## 🔍 GET Routes

---

### 1️⃣ GET /products
Return all products.

✅ Status: `200 OK`  
📤 Returns full products array

---

### 2️⃣ GET /products/:id
Return product by ID.

Example:
```
GET /products/3
```

✅ If found → returns product object  
❌ If not found → `404 Not Found`

Status Codes:
- `200 OK`
- `404 Not Found`

---

### 3️⃣ GET /products/category/:categoryName
Return products by category.

Example:
```
GET /products/category/Electronics
```

✅ Returns filtered products  
✅ Returns empty array if none found  

Status: `200 OK`

---

## ➕ POST Route

---

### 4️⃣ POST /products
Add a new product.

Request Body:
```json
{
  "name": "Bluetooth Speaker",
  "category": "Electronics",
  "price": 2999,
  "stock": 20,
  "rating": 4.6
}
```

✅ Auto-generates ID  
✅ Adds product to array  

Status: `201 Created`

---

## 🔄 PUT Routes

---

### 5️⃣ PUT /products/:id
Replace entire product (except ID).

✅ Updates all fields  
❌ Returns 404 if product not found  

Status Codes:
- `200 OK`
- `404 Not Found`

---

### 6️⃣ PUT /products/:id/stock
Update only stock value.

Request Body:
```json
{
  "stock": 60
}
```

✅ Updates only stock field  

Status Codes:
- `200 OK`
- `404 Not Found`

---

### 7️⃣ PUT /products/:id/price
Update only price value.

Request Body:
```json
{
  "price": 1299
}
```

✅ Updates only price field  

Status Codes:
- `200 OK`
- `404 Not Found`

---

# 🛠 How To Run Locally

```bash
git clone https://github.com/your-username/ecommerce-product-api.git
cd ecommerce-product-api
npm install
node index.js
```

Server runs on:
```
http://localhost:5000
```

---

# 🌍 Deployment (Render)

Live API Link:
```
https://your-app-name.onrender.com
```

Make sure all routes work on deployed URL (no localhost references).

---

# 📬 Postman Documentation

Postman Collection Link:
```
https://your-postman-link
```

Collection includes:
- All 7 routes
- Sample request bodies
- Sample responses
- Proper status codes

---

# 📂 Project Structure

```
ecommerce-product-api/
│
├── index.js
├── package.json
└── README.md
```

---

# ✅ REST Principles Followed

- Proper resource-based routing
- Correct HTTP methods
- Correct status codes (200, 201, 404)
- Clean route structure
- Stateless API design


---

⭐ If you like this project, give it a star on GitHub!