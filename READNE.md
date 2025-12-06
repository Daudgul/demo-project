Task 3: Product Inventory Manager
Goal
Expose basic product and category management with validation and relational lookup.
Context
You are building an internal inventory service for a small shop. No auth needed.
Database Schema
Minimum required tables:
categories
● id (auto)
● name (string, required, unique-ish is nice to have)

products
● id (auto)
● name (string, required)
● price (number > 0)
● category_id (foreign key to categories.id)
● created_at (timestamp)

Requirements
Endpoints
POST /categories
Request:
{ "name": "Electronics" }

1.  ○ name required, ≥ 3 chars.
    Response:
    ○ 201 Created with new category.

POST /products
Request:
{
"name": "iPhone 16",
"price": 1299,
"categoryId": 1
} 2. Rules:
○ name required, ≥ 3 chars.
○ price required, must be > 0.
○ categoryId must exist in categories. 3. Response:
○ 201 Created with the saved product. 4. GET /products

Return a list of products with their category name, e.g.:
[
{
"id": 5,
"name": "iPhone 16",
"price": 1299,
"category": "Electronics",
"createdAt": "2025-10-24T10:00:00Z"
}

] 5. PUT /products/:id
○ Allow updating name and/or price.
○ Must still validate (e.g. price > 0).
○ Return 404 if product not found.

Bonus (optional) 5. GET /categories/:id/products
○ Return all products that belong to a single category (join/filter).
○ Return 404 if category doesn't exist at all.

Middleware / infra
● Request logger.
● Central error handler.
● Validation errors must respond with 400 and helpful error message.

Acceptance Criteria
● You can create categories with POST /categories.
● You can create products with POST /products, and it checks categoryId is valid.
● GET /products returns each product plus the category name (a join or equivalent lookup).
● PUT /products/:id updates valid fields and rejects invalid price/name with 400.

● Nonexistent product on update returns 404.
● Centralized error handler is used.
● Logger middleware logs each request.
● README includes setup (DB init/migrations if any) and example curl calls.

Bonus acceptance:
● GET /categories/:id/products
