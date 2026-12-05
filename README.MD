# Jobs API

Jobs API is a Node.js and Express backend project for managing job listings and user accounts. It uses MongoDB through Mongoose and organizes the API into versioned authentication and jobs routes.

## Current status

This project is under development. User registration currently validates required fields, hashes the password, and saves the user. Login and job endpoints are present as route/controller scaffolding and still need their full implementation. Authentication middleware is also not implemented yet.

## API routes

| Method | Route | Status |
| --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Creates a user with a hashed password |
| `POST` | `/api/v1/auth/login` | Placeholder |
| `GET` | `/api/v1/jobs` | Placeholder |
| `POST` | `/api/v1/jobs` | Placeholder |
| `GET` | `/api/v1/jobs/:id` | Placeholder |
| `PATCH` | `/api/v1/jobs/:id` | Placeholder |
| `DELETE` | `/api/v1/jobs/:id` | Placeholder |

## Getting started

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and set your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Start the development server:

```bash
npm start
```

The server uses port `3000` by default if `PORT` is not set.
