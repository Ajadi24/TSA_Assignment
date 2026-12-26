# Product REST API

A simple RESTful API built with **Node.js** and **Express.js** for managing e-commerce products. It supports creating, retrieving, updating, and deleting products using JSON requests and responses.

## Features

- Create a new product.
- Retrieve all products.
- Retrieve a product by ID.
- Update an existing product.
- Delete a product.
- Generate unique product IDs using Node.js `crypto`.
- Validate required product fields.
- Handle invalid JSON and unknown routes.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman (API testing)

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project directory:

   ```bash
   cd YOUR_PROJECT_FOLDER
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node app.js
   ```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/products` | Create a product |
| GET | `/products` | Retrieve all products |
| GET | `/products/:id` | Retrieve a product by ID |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Product Properties

Each product can contain:

- `name`
- `description`
- `price`
- `category`
- `brand`
- `image`
- `stock`
- `sku`
- `ratings`
- `isAvailable`
- `color`

The API automatically generates a unique ID for every new product.

## Testing

Use **Postman** to test the API endpoints.

For POST and PUT requests:
- Select **Body → raw → JSON**.
- Set the request content type to `application/json`.
- Provide the product data as JSON.

## Current Limitation

Products are stored in an in-memory JavaScript array. Data is lost whenever the server restarts. Database integration will be added in a future version.

## Author

Developed as a backend development learning project.
