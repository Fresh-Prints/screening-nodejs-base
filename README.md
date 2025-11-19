# Favorites Analytics API - Interview Task

## Overview
This project is a prepared environment for a live coding interview. It provides a basic NodeJS/Express/TypeScript setup with a MySQL database (via Docker).

The goal is to implement specific API endpoints to handle user favorites and analytics.

## Setup Instructions

### Prerequisites
- **Docker & Docker Compose**: Required to run the MySQL database.
- **Node.js (v18+)**: Required to run the application.

### Getting Started
1.  **Start the Database**:
    ```bash
    docker-compose up -d
    ```
    This starts a MySQL container on port 3306.

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Migrations**:
    ```bash
    npm run migrate
    ```
    This will create the necessary tables (`users`, `designs`, `favorites`) and seed the database with **300 sample designs** for testing.

4.  **Start the Server**:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

5.  **View API Documentation**:
    Open `http://localhost:3000/api-docs` to view the Swagger UI and test the API endpoints.

### Project Structure
- `src/index.ts`: Main entry point.
- `src/db/`: Database connection and migrations.
- `src/routes/`: API route definitions.
- `src/controllers/`: Request handlers.

## The Challenge

You are tasked with building the backend for a "Favorites" feature.

### Database Schema
The database already contains the following schema:

- **`users`**: Registered users (id, email).
- **`designs`**: Design items (id, name). *Pre-populated with 300 designs.*
- **`favorites`**: Join table for user favorites.

```sql
CREATE TABLE favorites (
  user_id BIGINT NOT NULL,
  design_id BIGINT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, design_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (design_id) REFERENCES designs(id)
);
```

### Task 1: Toggle Favorite Endpoint
**Goal**: Create an API to allow a user to favorite or unfavorite a design.

- **Endpoint**: `POST /favorites/toggle`
- **Body**: `{ userId: number, designId: number, action: "favorite" | "unfavorite" }`
- **Requirements**:
    -   **Idempotency**: Repeated calls with the same action should have the same result.
    -   **Performance**: Handle potential race conditions or duplicate key errors efficiently.
    -   **Validation**: Ensure inputs are valid.

### Task 2: Top Designs Analytics Endpoint
**Goal**: Create an API to retrieve the top most favorited designs within a specific time range.

- **Endpoint**: `GET /analytics/top-designs`
- **Query Params**:
    -   `from`: Start date (YYYY-MM-DD)
    -   `to`: End date (YYYY-MM-DD)
    -   `limit`: Max results (default 10)
    -   `offset`: Pagination offset (default 0)
- **Response**: List of designs with their favorite count.
    -   `[{ designId, name, favoritesCount, lastFavoritedAt }, ...]`
- **Requirements**:
    -   Filter by the `created_at` timestamp of the favorite.
    -   Sort by `favoritesCount` (descending) and then `lastFavoritedAt` (descending).
    -   Implement pagination.

## Verification
You can verify your implementation using `curl` or Postman.

**Example Toggle:**
```bash
curl -X POST http://localhost:3000/favorites/toggle \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "designId": 5, "action": "favorite"}'
```

**Example Analytics:**
```bash
curl "http://localhost:3000/analytics/top-designs?from=2023-01-01&to=2025-12-31&limit=5"
```

Good luck!
