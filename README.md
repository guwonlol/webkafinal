# Task Manager — Assignment 3

A full-stack Task Manager web app with authentication, role-based access (admin/user),
tasks + categories management, and an admin panel for user management

---

## Features

### Auth
- Register / Login (JWT)
- Stores token on client
- Protected routes via middleware

### Tasks
- Create / Read / Update / Delete
- Status + Priority fields
- Category selection
- Filtering + sorting 

### Categories
- Create / List / Delete
- Unique category names (MongoDB unique index)

### Admin Panel
- View all users
---

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcrypt
- Vanilla HTML/CSS/JS (served from `/public`)
- Render (deployment)

---

## Project Structure

---

```text
assignment3/
├── controllers/
│   ├── authController.js
│   ├── taskController.js
│   └── categoryController.js
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── User.js
│   ├── WorkItem.js
│   └── Category.js
├── public/
│   └── index.html
├── routes/
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   └── categoryRoutes.js
├── server.js
├── seed.js
├── package.json
└── .env (NOT pushed)
```
---

## Environment Variables (.env)

Create a file named `.env` in the project root:

```env
PORT=3000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```


## Install & Run Locally

1) Install dependencies

```npm install```

2) Run server

```node server.js```

App will run on:

```http://localhost:3000```


## API Documentation

Base URL (Local)

```http://localhost:3000```

Base URL (Production)

```https://webkafinal.onrender.com```

## Authentication Endpoints

POST /auth/register  
POST /auth/login  

## User Management (Admin Only)

GET /auth/users  

## Category Endpoints

GET /categories  
POST /categories  
DELETE /categories/:id  

## Task Endpoints

GET /tasks  
POST /tasks  
PUT /tasks/:id  
DELETE /tasks/:id  

---

## Authorization

All protected routes require:

Authorization: Bearer <JWT_TOKEN>


