# Jobs API – Job Application Management System

A backend project that helps users keep track of their job applications.

You can create an account, log in, add jobs, view your jobs, update them, and delete them.

**You don't need to install anything to try this project. You can use it directly from your browser!**

 </escape>
## 🚀 Try the Project Yourself!

### 👉 [CLICK HERE TO OPEN THE LIVE API](https://jobs-api-99s5.onrender.com/api-docs/)

Welcome to the interactive documentation of this project!

You will see a page containing different buttons and API operations. Don't worry if you don't understand the technical terms. Just follow the instructions below.

### What is Swagger and why did I add it?

Imagine building a machine but not giving anyone instructions on how to use it.

People wouldn't know which buttons to press or what information to enter.

That's why I added **Swagger UI** to this project.

Swagger acts like an instruction manual for the API. It allows anyone to:

- See what the API can do.
- Understand what information each operation needs.
- Try the API directly from their browser.
- See the results immediately.

You don't need Postman, VS Code, or any coding knowledge to try it!

---

# 🧪 Let's Try It! (Step-by-Step)

Follow these steps in order. Don't skip any steps.

## Step 1 – Open the Swagger Page

Click this link:

👉 https://jobs-api-99s5.onrender.com/api-docs/

You will see two main sections:

- **Auth** – Used to create an account and log in.
- **Jobs** – Used to add, view, change, and delete jobs.

We will start with Auth.

## Step 2 – Create Your Account

Find this operation:

`POST /api/v1/auth/register`

1. Click the operation to expand it.
2. Click the **Try it out** button.
3. You will see a box containing some JSON text.
4. Replace it with the following example:

```json
{
  "name": "charan",
  "email": "charan123@example.com",
  "password": "charan12345"
}
```

5. Click the **Execute** button.

That's it! You have registered your account.

**Important:** Use your own email address, not the example address above. Each email can only be registered once.

## Step 3 – Log In to Your Account

Now find:

`POST /api/v1/auth/login`

1. Expand the operation.
2. Click **Try it out**.
3. Enter the same email and password you used while registering.

```json
{
  "email": "charan123@example.com",
  "password": "charan12345"
}
```

4. Click **Execute**.

You should receive a successful response containing something called a `token`.

**What is this token?**

Think of it as a temporary entry pass. It tells the API that you have successfully logged in.

You need this pass before you can use the Jobs operations.

## Step 4 – Give Swagger Your Entry Pass

Now we need to tell Swagger that you have logged in.

1. Find the **Authorize** button at the top of the Swagger page.
2. Click it.
3. Go back to your Login response.
4. Find the word `"token"` and copy the long text next to it.
5. Return to the Authorize popup.
6. Paste the token into the input box.
7. Click **Authorize**.
8. Click **Close**.

**Important:** Copy only the token text. Don't copy the quotation marks and don't add the word `Bearer`.

Great! Swagger now knows that you are logged in.

You can use the protected Jobs operations.

## Step 5 – Add Your First Job!

Now open the **Jobs** section.

Find:

`POST /api/v1/jobs`

1. Expand it.
2. Click **Try it out**.
3. Enter the following information:

```json
{
  "company": "Google",
  "position": "Software Engineer Intern",
  "status": "pending"
}
```

4. Click **Execute**.

Congratulations! You have added your first job.

You should receive a successful response containing the job you created.

**You don't need to enter your user ID.** The API automatically identifies which user created the job.

## Step 6 – See Your Jobs

Find:

`GET /api/v1/jobs`

1. Expand the operation.
2. Click **Try it out**.
3. Click **Execute**.

You should now see the job you created in the response!

This operation displays the jobs belonging to your account.

## Step 7 – See One Particular Job

Find:

`GET /api/v1/jobs/{id}`

This allows you to see one particular job.

1. First, go to the response from Step 5 or Step 6.
2. Find the `_id` field of your job.
3. Copy its value.
4. Open `GET /api/v1/jobs/{id}`.
5. Click **Try it out**.
6. Paste the copied ID into the `id` field.
7. Click **Execute**.

You should see the details of that particular job.

## Step 8 – Update Your Job

Let's say you applied to Google, but now you have received an interview invitation.

Find:

`PATCH /api/v1/jobs/{id}`

1. Expand the operation.
2. Click **Try it out**.
3. Enter the job ID you copied earlier.
4. In the request body, enter:

```json
{
  "status": "interview"
}
```

5. Click **Execute**.

Your job status should now be updated to `interview`.

Other supported statuses are:

- `pending`
- `interview`
- `declined`

You can also update the company or position.

## Step 9 – Delete Your Job

Want to remove a job application?

Find:

`DELETE /api/v1/jobs/{id}`

1. Expand the operation.
2. Click **Try it out**.
3. Enter the job ID.
4. Click **Execute**.

Your job will be deleted.

**Be careful:** This permanently deletes that job record from the database.

---

## 🎉 That's It!

You have successfully:

- Created an account.
- Logged in.
- Authenticated yourself.
- Added a job.
- Viewed your jobs.
- Updated a job.
- Deleted a job.

You have now tried all the main features of this API!

---

# 👥 Can Multiple People Use This API?

YES!

Anyone can open the Swagger link and create their own account.

For example:

- Charan creates an account and adds Google as a job.
- Rahul creates another account and adds Microsoft as a job.
- Alex creates another account and adds Amazon as a job.

All their accounts and jobs are stored in the connected MongoDB database.

However, each person can only access and manage their own jobs.

One user cannot view, update, or delete another user's jobs.

**Important:** This is a public demonstration API. Please use sample information and test passwords only. Do not enter sensitive personal information or reuse an important password.

---

# ✨ Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes.

### Job Management
- Create job applications.
- View all your applications.
- View an individual application.
- Update job information and application status.
- Delete job applications.
- User-specific job management.

### Security and Error Handling
- Helmet security middleware.
- CORS configuration.
- Rate limiting.
- Centralized error handling.
- MongoDB validation and error handling.
- User ownership checks.

### API Documentation
- Interactive Swagger UI.
- Request and response documentation.
- JWT authorization support.
- Direct API testing from the browser.

---

# 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Building the API |
| MongoDB | Database |
| Mongoose | Database operations |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Helmet | Security headers |
| CORS | Cross-origin requests |
| Swagger UI | Interactive API documentation |
| Postman | API testing |
| Render | Deployment |
| MongoDB Atlas | Cloud database |

---

# 🔗 API Endpoints

Base URL:

`https://jobs-api-99s5.onrender.com/api/v1`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in |

### Jobs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/jobs` | Get all your jobs |
| GET | `/jobs/:id` | Get a particular job |
| POST | `/jobs` | Create a job |
| PATCH | `/jobs/:id` | Update a job |
| DELETE | `/jobs/:id` | Delete a job |

---

# 💻 Want to Run the Project on Your Computer?

You can also download the source code and run the project locally.

### Requirements
- Node.js
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/charan-dev07/Jobs-Api.git
```

### 2. Open the Project

```bash
cd Jobs-Api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a `.env` File

Add the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the example values with your own credentials.

Never upload your `.env` file or share your database credentials.

### 5. Start the Server

```bash
npm run dev
```

Your API will be available at:

`http://localhost:3000`

Swagger documentation will be available at:

`http://localhost:3000/api-docs/`

---

# 📚 What I Learned

Through this project, I gained practical experience with:

- Building REST APIs using Express.js.
- Working with MongoDB and Mongoose.
- Implementing authentication and authorization.
- Using JWT for protected routes.
- Handling errors centrally.
- Applying backend security practices.
- Documenting APIs using Swagger.
- Testing APIs using Postman.
- Deploying backend applications using Render.

---

# 👨‍💻 Author

**Charan**

GitHub: [charan-dev07](https://github.com/charan-dev07)

---

⭐ If you find this project useful, consider giving the repository a star!