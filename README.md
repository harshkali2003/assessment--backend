# Backend – Task Management API

This project is a backend REST API built as part of an internship assessment.  
It demonstrates secure authentication, role-based access control, and CRUD operations using Node.js and Express.

---

## 🚀 Features

- User registration and login with JWT authentication
- Password hashing using bcrypt
- Role-based access control (User / Admin)
- CRUD operations for Tasks
- Protected routes using middleware
- Clean and scalable project structure
- CORS enabled for frontend integration

---

## 📘 API Documentation

Interactive API documentation is available using Swagger UI:

http://localhost:5000/api-docs

Swagger supports JWT-based authorization for testing protected routes.

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcrypt
- dotenv

---

## 📂 Project Structure

backend/
├── controllers/
├── routes/
├── middleware/
├── models/
├── utils/
├── index.js
└── README.md

yaml
Copy code

---

## 🔐 Admin APIs

Admin-specific APIs (user and task management) are protected using role-based
authorization and are tested using Swagger/Postman. No separate admin UI is
implemented as it was not required for this assessment.

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
▶️ How to Run the Backend
bash
Copy code
git clone <repository_url>
cd backend
npm install
npm start
The server will start on:

arduino
Copy code
http://localhost:5000
🔐 Authentication Flow
User registers using /register

User logs in using /login

Server returns a JWT token

Token is sent in Authorization header for protected routes

makefile
Copy code
Authorization: Bearer <JWT_TOKEN>
📌 API Endpoints
Auth Routes
Method	Endpoint	Description
POST	/register	Register a new user
POST	/login	Login user
GET	/all	Get logged-in user profile (JWT required)

Task Routes (JWT Required)
Method	Endpoint	Description
POST	/task	Create a task
GET	/task	Get own tasks
GET	/task/:id	Get task by ID
PUT	/task/:id	Update task