# Inventory & Order Management System

A full-stack web application for managing products, customers, and orders with real-time inventory tracking.

## Tech Stack

- **Frontend:** React (JavaScript) with Vite
- **Backend:** Python with FastAPI
- **Database:** PostgreSQL
- **Containerization:** Docker & Docker Compose

## Live Deployment

| Service | URL |
|---------|-----|
| Frontend | `YOUR_VERCEL_URL_HERE` |
| Backend API | `YOUR_RENDER_URL_HERE` |
| Docker Hub Image | `YOUR_DOCKERHUB_URL_HERE` |

## Features

- **Product Management** — Add, edit, delete, and view products with SKU tracking
- **Customer Management** — Manage customer records with unique email enforcement
- **Order Management** — Create orders with automatic stock deduction and total calculation
- **Dashboard** — Summary view with total counts and low-stock alerts
- **Business Logic** — Unique SKU/email enforcement, stock validation, auto-calculated totals

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/dashboard` | Dashboard summary |
| POST | `/api/v1/products` | Create product |
| GET | `/api/v1/products` | List all products |
| GET | `/api/v1/products/{id}` | Get product by ID |
| PUT | `/api/v1/products/{id}` | Update product |
| DELETE | `/api/v1/products/{id}` | Delete product |
| POST | `/api/v1/customers` | Create customer |
| GET | `/api/v1/customers` | List all customers |
| GET | `/api/v1/customers/{id}` | Get customer by ID |
| DELETE | `/api/v1/customers/{id}` | Delete customer |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders` | List all orders |
| GET | `/api/v1/orders/{id}` | Get order by ID |
| DELETE | `/api/v1/orders/{id}` | Delete/cancel order |

## Running Locally with Docker Compose

### Prerequisites
- Docker Desktop installed and running

### Steps

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/inventory-management.git
cd inventory-management
```

2. Start all services:
```bash
docker-compose up --build
```

3. Access the application:
   - **Frontend:** http://localhost:3000
   - **Backend API Docs:** http://localhost:8000/docs

4. Stop services:
```bash
docker-compose down
```

## Environment Variables

Copy `.env.example` to `.env` and update values:

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_USER` | Database username | `admin` |
| `POSTGRES_PASSWORD` | Database password | `admin123` |
| `POSTGRES_DB` | Database name | `inventory_db` |

## Deployment

- **Backend:** Deployed on Render (Docker)
- **Frontend:** Deployed on Vercel
- **Database:** PostgreSQL on Render

## Business Rules

1. Product SKU must be unique
2. Customer email must be unique
3. Product quantity cannot be negative
4. Orders are rejected if insufficient stock exists
5. Creating an order automatically reduces available stock
6. Deleting an order restores the stock
7. Order total is auto-calculated by the backend
