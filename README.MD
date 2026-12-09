# Jobs API – Job Application Management System

A RESTful backend application built using **Node.js, Express.js, and MongoDB** to create, manage, and track job applications.

---

## 📌 1. About the Project

Applying for jobs at multiple companies can become difficult to manage.

Imagine applying to Google, Microsoft, Amazon, and several other companies. You need to remember:

- Which companies have you applied to?
- What position did you apply for?
- Is your application still pending?
- Have you received an interview invitation?
- Has your application been declined?

Managing all this information manually can become confusing, especially when applying to multiple companies.

**Jobs API is a backend application designed to provide a centralized way to manage job applications.**

It allows users to create an account and maintain their own collection of job applications. Each application contains details such as the company name, job position, and current application status.

For example:

| Company | Position | Application Status |
|---|---|---|
| Google | Software Engineer Intern | Pending |
| Microsoft | SDE Intern | Interview |
| Amazon | Backend Developer | Declined |

Whenever an application's status changes, users can update the corresponding record.

Instead of maintaining scattered information, users can manage their job applications through a single backend system.

### What does this project offer?

- **User Registration:** Create an account to access the application.
- **User Login:** Securely log in using registered credentials.
- **Create Applications:** Add job applications with company and position details.
- **Track Applications:** Maintain statuses such as pending, interview, and declined.
- **View Applications:** Retrieve all your applications or a particular application.
- **Update Applications:** Modify job details and application status.
- **Delete Applications:** Remove applications that are no longer needed.

Each user has their own collection of job applications. Users cannot access or modify another user's records.

### How does it work?

The application follows a client-server architecture.

1. A user sends a request to the backend.
2. The Express.js server receives and processes the request.
3. The backend performs the required operation using MongoDB.
4. The server sends a response containing the result.

For protected operations, JWT authentication is used to identify the logged-in user and ensure that they can access only their own job applications.

**An important distinction:** This project is a backend API, not a complete website with a frontend dashboard. It provides the functionality through API endpoints, which other applications or tools can communicate with.

---

## 🎯 2. How Can Someone Try a Backend API?

Now imagine you have built this backend application and want someone else to explore and test it.

They open your project, but there is no traditional website with buttons, forms, or a dashboard to interact with.

So how would they communicate with your backend?

Normally, they would need a separate API testing tool such as **Postman** or a command-line tool such as **cURL**.

They would have to:

1. Find out which API endpoints are available.
2. Understand which HTTP method to use (`GET`, `POST`, `PATCH`, or `DELETE`).
3. Figure out what information needs to be sent with each request.
4. Manually enter the request URL and JSON data.
5. Configure authentication headers and provide their JWT token for protected operations.
6. Send requests and inspect the server's responses.

For someone unfamiliar with backend development, this process can be confusing and time-consuming.

### This is the problem I wanted to solve.

I wanted anyone visiting this project to be able to explore its functionality without first learning how to use Postman, constructing API requests manually, or writing code.

### That's why I integrated Swagger UI.

**Swagger UI is an interactive API documentation tool that allows users to understand and test backend endpoints directly through their browser.**

Instead of manually constructing requests, users can see the available operations, enter the required information, click a button, and immediately view the server's response.

### Without Swagger vs With Swagger

| Without Swagger UI | With Swagger UI |
|---|---|
| Need a separate testing tool such as Postman or cURL. | Test directly from your browser. |
| Need to know and configure the request URL and HTTP method. | Available endpoints and methods are displayed. |
| Need to construct request bodies manually. | Expected request formats are documented. |
| Need to configure authentication headers in the testing tool. | Use the Authorize button to provide your JWT token. |
| Need to send requests and inspect responses separately. | Click Execute and view the response on the same page. |

With Swagger UI, users can:

- Explore all available API endpoints.
- Understand what each endpoint does.
- See the expected request formats.
- Enter their own information.
- Execute API requests.
- View response data and HTTP status codes.
- Authorize themselves to access protected endpoints.

**The goal of integrating Swagger was to make the backend easier to explore, understand, and test.**

It allows developers, recruiters, and even beginners with no prior API testing experience to interact with the project without first setting up Postman or writing code.

---

## 🚀 3. Try the Live Project Yourself!

Now that you understand what this project does, how a backend API is normally tested, and why Swagger makes the process easier, it's time to try it yourself!

The project is publicly deployed and connected to MongoDB Atlas. You can register an account, create job applications, update them, and test all the available operations directly through your browser.

### How will you try it?

I've provided a complete, step-by-step tutorial in this README itself.

You don't need any previous experience with APIs or backend development.

Here's how it works:

1. **Read the instructions** in this README.
2. **Open Swagger UI** when a step asks you to perform an API operation.
3. **Follow the instructions in this README** while interacting with the Swagger page.

**Important:** The instructions are written in this README, not inside Swagger. Keep this README open while trying the project.

You don't need to clone the repository, install Node.js, configure MongoDB, or write any code.

---

# 🧪 4. Step-by-Step Guide to Using the Live API

**No coding knowledge required!** Follow these steps in order. You can complete the entire demonstration using just your browser.

### Before starting

You will be using two browser tabs:

- **Tab 1 – This README:** Read the instructions and follow each step.
- **Tab 2 – Swagger UI:** Perform the API operations described in the instructions.

### A few buttons you'll see in Swagger

| Button | What it does |
|---|---|
| **Try it out** | Allows you to enter your own information. |
| **Execute** | Sends your request to the server. |
| **Authorize** | Allows you to provide your login token for protected operations. |

## Step 1 – Open Swagger UI

Now open the interactive API documentation in a new browser tab:

### [Open Jobs API – Swagger UI →](https://jobs-api-99s5.onrender.com/api-docs/)

**Tip:** On your computer, hold `Ctrl` while clicking the link to open it in a new tab.

Keep this README open. Switch between the two tabs whenever needed.

Once Swagger opens, you will see two main sections:

| Section | Purpose |
|---|---|
| Authentication | Create an account and log in |
| Jobs | Create, view, update, and delete job applications |

Let's start!

## Step 2 – Register an account

First, you need an account.

Under the Authentication section, find:

`POST /api/v1/auth/register`

Follow these instructions:

1. Switch to the Swagger tab.
2. Expand the endpoint.
3. Click **Try it out**.
4. Find the Request Body text box.
5. Enter the following example:

```json
{
  "name": "Charan",
  "email": "charan.demo@example.com",
  "password": "DemoPass123"
}
```

6. Replace the example details with your own test details.
7. Click **Execute**.

**Expected result: `201 Created`**

Congratulations! Your account has been registered.

**Important:**

- Use a unique email address that hasn't already been registered.
- Name must be between 3 and 50 characters.
- Password must contain at least 6 characters.
- The API does not send a verification email.

Registration also returns a JWT token. We'll perform a separate login in the next step so you can experience the login process too.

## Step 3 – Log in

Find:

`POST /api/v1/auth/login`

1. Expand the endpoint.
2. Click **Try it out**.
3. Enter the same email and password you used during registration.

```json
{
  "email": "charan.demo@example.com",
  "password": "DemoPass123"
}
```

4. Click **Execute**.

**Expected result: `200 OK`**

You should receive a response containing your user information and a JWT token.

### What is a JWT token?

Think of it as a digital entry pass.

It tells the server that you have successfully logged in. You need this token before accessing protected Jobs operations.

## Step 4 – Copy your token

Look at the login response.

Find the field named:

`token`

Copy its entire value.

**Copy only the token itself.** Do not copy the field name, quotation marks, or the example placeholder.

Keep this token private, just like your password.

The token expires after 30 days.

## Step 5 – Authorize Swagger

Now we need to give Swagger your entry pass.

1. Switch to the Swagger tab.
2. Scroll to the top of the page.
3. Find the **Authorize** button.
4. Click it.
5. Paste the token you copied.
6. Click **Authorize** in the popup.
7. Click **Close**.

**Important:** Paste only the raw token. Do not manually add the word `Bearer`. Swagger adds it automatically when sending requests.

You are now authorized to access the protected Jobs endpoints.

If an operation returns `401 Unauthorized`, log in again and authorize Swagger using your new token.

## Step 6 – Create your first job application

Under the Jobs section, find:

`POST /api/v1/jobs`

1. Expand the endpoint.
2. Click **Try it out**.
3. Enter the following request body:

```json
{
  "company": "Google",
  "position": "Software Engineer Intern",
  "status": "pending"
}
```

4. Click **Execute**.

**Expected result: `201 Created`**

Your first job application has now been saved in MongoDB!

The API automatically identifies the user who is logged in and associates the newly created job with that account.

You do not need to provide a `createdBy` field or user ID yourself.

**Important:** Keep the response open. You will need the job's `_id` for the next operations.

## Step 7 – View all your job applications

Find:

`GET /api/v1/jobs`

1. Expand the endpoint.
2. Click **Try it out**.
3. Click **Execute**.

**Expected result: `200 OK`**

You should receive a response containing your job applications.

If you receive an empty array (`"jobs": []`), it means your account currently has no jobs. If you just created a job, make sure Swagger is authorized with the same account.

## Step 8 – View a particular job

Find:

`GET /api/v1/jobs/{id}`

1. Expand the endpoint.
2. Click **Try it out**.
3. Go back to the response from Step 6 or Step 7.
4. Find the `_id` field of your job.
5. Copy its value.
6. Paste it into the `id` input field.
7. Click **Execute**.

**Expected result: `200 OK`**

You should now see the details of that particular job.

**Important:** Enter only the actual ID. Do not type the curly braces `{}`.

## Step 9 – Update your job application

Imagine you applied to Google and your application has moved from pending to interview.

Let's update the job.

Find:

`PATCH /api/v1/jobs/{id}`

1. Expand the endpoint.
2. Click **Try it out**.
3. Enter the same job ID.
4. Enter the following request body:

```json
{
  "company": "Google",
  "position": "Software Engineer Intern",
  "status": "interview"
}
```

5. Click **Execute**.

**Expected result: `200 OK`**

Your job has now been updated!

Supported application statuses:

| Status | Meaning |
|---|---|
| `pending` | Waiting for a response |
| `interview` | Application has reached the interview stage |
| `declined` | Application has been declined |

**Important:** This update operation expects all three fields: `company`, `position`, and `status`. Only these fields can be updated. You cannot change `createdBy`.

## Step 10 – Delete your job application

Finally, let's remove a job application.

Find:

`DELETE /api/v1/jobs/{id}`

1. Expand the endpoint.
2. Click **Try it out**.
3. Enter the job ID.
4. Click **Execute**.

**Expected result: `200 OK`**

Your job has now been deleted from the database.

Be careful: deleting a job permanently removes that record.

If you request the same job ID again, you should receive `404 Not Found`.

---

## 🎉 Congratulations! You have completed the demonstration.

You have successfully:

- Registered a new account.
- Logged in.
- Authenticated your requests.
- Created a job application.
- Retrieved all your applications.
- Retrieved an individual application.
- Updated a job.
- Deleted a job.

You have now interacted with a real, deployed backend API entirely through your browser!

---

## 👥 5. Multiple Users and Database Storage

Can multiple people use this application?

**Absolutely!**

Anyone can open the Swagger documentation and register their own account.

For example:

- Charan registers and adds a Google application.
- Rahul registers and adds a Microsoft application.
- John registers and adds an Amazon application.

All accounts and job applications are stored in the same connected MongoDB database.

However, each authenticated user can only access and manage their own applications.

The API associates every job with its creator using the `createdBy` field and checks ownership before allowing access, updates, or deletion.

### What happens to the data?

| User action | What happens in MongoDB? |
|---|---|
| Register | A new user record is created |
| Log in | Credentials are verified and a token is returned |
| Create a job | A new job document is saved |
| View jobs | Existing records are retrieved |
| Update a job | The existing document is modified |
| Delete a job | The job document is removed |

### Important information about the live demo

This is a publicly accessible demonstration environment connected to MongoDB Atlas.

- Use fictional job details and test credentials only.
- Do not enter sensitive personal information.
- Do not reuse an important password.
- User accounts remain in the database; there is currently no account-deletion endpoint.
- Job records can be removed using the DELETE operation.

The API allows up to 100 requests per IP address every 15 minutes. Avoid repeatedly sending unnecessary requests.

---

## ✨ 6. Main Features

### Authentication and Authorization

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API endpoints.
- User-specific data access.
- Job ownership verification.

### Job Application Management

- Create job applications.
- Retrieve all jobs belonging to the authenticated user.
- Retrieve a particular job by ID.
- Update job details and application status.
- Delete job applications.

### Error Handling

- Centralized Express error-handling middleware.
- Custom API error classes.
- Mongoose validation error handling.
- Duplicate key error handling.
- Invalid MongoDB ObjectId handling.
- Appropriate HTTP status codes.

### Security

- Helmet for HTTP security headers.
- CORS middleware.
- Express Rate Limit.
- JWT authentication.
- Password hashing.
- User ownership checks.

### API Documentation

- Interactive Swagger UI.
- Documented API request and response formats.
- JWT authorization support.
- Browser-based API testing.

---

## 🛠️ 7. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Persistent database |
| Mongoose | Database operations |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin configuration |
| express-rate-limit | Rate limiting |
| Swagger UI | Interactive API documentation |
| Postman | API testing |
| Render | Backend deployment |
| MongoDB Atlas | Cloud database |

---

## 🔗 8. API Reference

**Live API Base URL:**

`https://jobs-api-99s5.onrender.com/api/v1`

### Authentication Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Log in an existing user | Public |

### Jobs Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/jobs` | Create a job | Protected |
| GET | `/jobs` | Retrieve all your jobs | Protected |
| GET | `/jobs/:id` | Retrieve a particular job | Protected |
| PATCH | `/jobs/:id` | Update a job | Protected |
| DELETE | `/jobs/:id` | Delete a job | Protected |

All Jobs routes require a valid JWT.

### Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| `200` | Request completed successfully |
| `201` | A new resource was created |
| `400` | Invalid or missing request data |
| `401` | Missing, invalid, or expired authentication token |
| `404` | Resource not found or not owned by the user |
| `429` | Rate limit exceeded |
| `500` | Unexpected server error |

---

## 📋 9. Database Fields and Validation

### User

| Field | Description |
|---|---|
| `name` | User's name |
| `email` | Unique email address |
| `password` | Hashed password |

User registration validation:

- Name: 3–50 characters.
- Email: Must be valid and unique.
- Password: Minimum 6 characters.

Passwords are hashed before being stored in MongoDB.

### Job

| Field | Description |
|---|---|
| `company` | Company name |
| `position` | Job position |
| `status` | Application status |
| `createdBy` | ID of the user who created the job |
| `createdAt` | Automatically generated creation timestamp |
| `updatedAt` | Automatically generated update timestamp |

Job validation:

- Company: Required, maximum 50 characters.
- Position: Required, maximum 100 characters.
- Status: `pending`, `interview`, or `declined`.
- Default status: `pending` when creating a job.
- `createdBy`: Assigned automatically from the authenticated user.

---

## 🔐 10. Authentication, Authorization, and Data Ownership

This project uses JSON Web Tokens (JWT) to authenticate users.

When a user registers or logs in, the backend generates a signed token.

Protected routes require that token in the Authorization header.

The backend also checks ownership of job records:

- `GET /jobs` returns only jobs created by the authenticated user.
- `GET /jobs/:id` retrieves only a job belonging to that user.
- `PATCH /jobs/:id` updates only a job belonging to that user.
- `DELETE /jobs/:id` deletes only a job belonging to that user.
- `POST /jobs` automatically associates the new job with the authenticated user.

A user cannot access, update, or delete another user's job application.

---

## 💻 11. Run the Project Locally

Want to download the source code and run the backend on your own computer?

### Prerequisites

- Node.js and npm.
- A MongoDB database.
- Git.

### Step 1 – Clone the repository

```bash
git clone https://github.com/charan-dev07/Jobs-Api.git
```

### Step 2 – Navigate to the project

```bash
cd Jobs-Api
```

### Step 3 – Install dependencies

```bash
npm install
```

### Step 4 – Configure environment variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the example values with your own credentials.

- `PORT`: Port on which the server runs. Defaults to `3000` if omitted.
- `MONGO_URI`: Connection string for your MongoDB database.
- `JWT_SECRET`: Secret used to sign and verify JWTs.

**Never commit your `.env` file or expose your database credentials or JWT secret.**

### Step 5 – Start the server

For development:

```bash
npm run dev
```

For regular startup:

```bash
npm start
```

Make sure MongoDB is accessible. The server connects to the database before listening for requests.

### Step 6 – Open Swagger locally

Once the server starts, open:

[http://localhost:3000/api-docs/](http://localhost:3000/api-docs/)

You can now explore and test your local API in the same way as the live deployment.

---

## 📁 12. Project Structure

```text
Jobs-Api/
│
├── config/
│   └── swagger.js
│
├── controllers/
│   ├── auth.js
│   └── jobs.js
│
├── db/
│   └── connect.js
│
├── errors/
│   ├── bad-request.js
│   ├── custom-api.js
│   ├── index.js
│   ├── not-found.js
│   └── unauthenticated.js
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
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.MD
```

---

## 🧪 13. Testing

The project has been manually tested using Postman and Swagger UI.

Testing covered:

- User registration and login.
- JWT authentication and authorization.
- Creating, retrieving, updating, and deleting jobs.
- Multiple-user access control.
- Preventing users from accessing other users' jobs.
- Input validation.
- Invalid IDs and missing records.
- Error handling.
- Live API deployment.

There is currently no automated test command in `package.json`. The live Swagger documentation provides a way to try the main API operations yourself.

---

## 📚 14. Key Learning Outcomes

Building this project provided practical experience with:

- Designing and building RESTful APIs using Express.js.
- Working with MongoDB and Mongoose.
- Implementing JWT-based authentication.
- Implementing authorization and user-specific data access.
- Hashing passwords securely.
- Building centralized error-handling middleware.
- Applying backend security middleware.
- Documenting APIs using Swagger UI.
- Testing APIs using Postman.
- Deploying a backend application using Render.

---

## 👨‍💻 Author

**Charan**

GitHub: [charan-dev07](https://github.com/charan-dev07)

---

⭐ If you find this project useful, consider giving the repository a star!