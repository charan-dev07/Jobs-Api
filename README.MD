# Jobs API

A RESTful Job Management API built with **Node.js, Express.js, and MongoDB**. It allows authenticated users to manage their job applications, track application statuses, and securely access their own data.

The API supports user authentication, authorization, CRUD operations, centralized error handling, and security middleware.

## Live Deployment

**Base URL:** [https://jobs-api-99s5.onrender.com/api-docs/](https://jobs-api-99s5.onrender.com/api/v1)

> Note: The API routes are available under `/api/v1`. The base domain itself does not expose a homepage.

## Features

### Authentication & Authorization

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API endpoints.
- User-specific job management.
- Users can only view, update, and delete their own jobs.

### Job Management

- Create new job applications.
- Retrieve all jobs belonging to the authenticated user.
- Retrieve an individual job by its ID.
- Update existing job applications.
- Delete job applications.

### Job Fields

| Field     | Type     | Description                                 |
| --------- | -------- | ------------------------------------------- |
| company   | String   | Company name (required, max 50 characters)  |
| position  | String   | Job position (required, max 100 characters) |
| status    | String   | Application status                          |
| createdBy | ObjectId | Reference to the user who created the job   |
| createdAt | Date     | Automatically generated creation date       |
| updatedAt | Date     | Automatically generated update date         |

Supported application statuses:

- `pending`
- `interview`
- `declined`

The default status is `pending`.

### Error Handling

- Centralized Express error-handling middleware.
- Custom API errors.
- Mongoose validation errors.
- Duplicate key errors.
- Invalid ObjectId handling.
- Generic server error handling.

### Security

- Helmet for HTTP security headers.
- CORS middleware.
- Express Rate Limit (100 requests per IP within 15 minutes).
- JWT authentication and ownership checks.
- Password hashing with bcrypt.

## Tech Stack

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Security**

- JSON Web Token (JWT)
- bcryptjs
- Helmet
- CORS
- express-rate-limit

**Development & Testing**

- Nodemon
- Postman
- Git and GitHub

**Deployment**

- Render
- MongoDB Atlas

## API Documentation

Interactive Swagger UI: [`/api-docs`](https://jobs-api-99s5.onrender.com/api-docs). For local development, open `http://localhost:3000/api-docs` (or replace `3000` with the configured `PORT`).

All endpoints use the following base URL:

`https://jobs-api-99s5.onrender.com/api/v1`

### Authentication Routes

| Method | Endpoint         | Description            | Access |
| ------ | ---------------- | ---------------------- | ------ |
| POST   | `/auth/register` | Register a new user    | Public |
| POST   | `/auth/login`    | Login an existing user | Public |

### Job Routes

| Method | Endpoint    | Description                                       | Access    |
| ------ | ----------- | ------------------------------------------------- | --------- |
| POST   | `/jobs`     | Create a job                                      | Protected |
| GET    | `/jobs`     | Retrieve all jobs belonging to the logged-in user | Protected |
| GET    | `/jobs/:id` | Retrieve a specific job                           | Protected |
| PATCH  | `/jobs/:id` | Update a job                                      | Protected |
| DELETE | `/jobs/:id` | Delete a job                                      | Protected |

### Example Requests

**Create a Job**

`POST /jobs`

Headers:

- Authorization: Bearer `<JWT_TOKEN>`
- Content-Type: application/json

Request body:

```json
{
  "company": "Google",
  "position": "Software Engineer"
}
```

The authenticated user's ID is automatically assigned to `createdBy`.

**Update a Job**

`PATCH /jobs/:id`

```json
{
  "company": "Microsoft",
  "position": "Backend Developer",
  "status": "interview"
}
```

**Get All Jobs**

`GET /jobs`

Returns only the jobs created by the authenticated user.

### HTTP Status Codes

| Status Code | Meaning                            |
| ----------- | ---------------------------------- |
| 200         | Request successful                 |
| 201         | Resource created                   |
| 400         | Bad request or validation error    |
| 401         | Authentication required or invalid |
| 404         | Resource not found                 |
| 429         | Too many requests                  |
| 500         | Internal server error              |

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/charan-dev07/Jobs-Api.git
```

### 2. Navigate to the Project Directory

```bash
cd Jobs-Api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your `.env` file or expose your database credentials or JWT secret.

### 5. Start the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The server will start on the configured port, defaulting to `3000` locally.

## Testing

The API was tested using Postman.

Testing included:

- User registration and login.
- Creating, retrieving, updating, and deleting jobs.
- JWT authentication.
- Multiple-user authorization.
- Preventing users from accessing other users' jobs.
- Invalid IDs and missing resources.
- Input validation and error handling.
- Testing deployed API endpoints.

## Deployment

The API is deployed using Render and connects to MongoDB Atlas.

**Live API:** [https://jobs-api-99s5.onrender.com](https://jobs-api-99s5.onrender.com)

The deployed application uses environment variables for database connectivity and authentication secrets.

## Project Structure

```text
Jobs-Api/
│
├── controllers/
│   ├── auth.js
│   └── jobs.js
│
├── db/
│   └── connect.js
│
├── errors/
│
├── middleware/
│   ├── authentication.js
│   ├── error-handler.js
│   └── not-found.js
│
├── models/
│   ├── Job.js
│   └── User.js
│
├── routes/
│   ├── auth.js
│   └── jobs.js
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Key Learning Outcomes

Through this project, I gained practical experience with:

- Building RESTful APIs using Express.js.
- Designing MongoDB schemas and relationships.
- Implementing JWT-based authentication.
- Implementing authorization and user-specific data access.
- Using Mongoose for database operations.
- Building centralized error-handling middleware.
- Applying backend security middleware.
- Testing APIs using Postman.
- Deploying Node.js applications using Render.

---

**Author:** Charan

**GitHub:** [https://github.com/charan-dev07](https://github.com/charan-dev07)
