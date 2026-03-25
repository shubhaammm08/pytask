# 🚀 Task Management REST API (Full Stack App)

A production-ready full-stack Task Management application with a scalable REST API, secure authentication, role-based access control, and a modern React frontend.

---

# 🌟 Features

## 🔧 Backend

* JWT-based authentication with secure password hashing (bcrypt)
* Role-Based Access Control (Admin & User)
* Full CRUD operations for tasks
* Ownership validation (users can only manage their tasks)
* MongoDB integration with Mongoose
* Centralized error handling
* API documentation using Swagger
* Request logging with Morgan
* CORS configuration
* Pagination & filtering support

## 💻 Frontend

* Built with React 18 and Vite
* React Router v6 for navigation
* JWT token management (localStorage)
* Axios interceptors for authentication
* Protected routes
* Context API for global state
* Responsive UI
* Toast notifications

---

# 🛠️ Tech Stack

| Layer       | Technology          |
| ----------- | ------------------- |
| Backend     | Node.js, Express.js |
| Database    | MongoDB + Mongoose  |
| Auth        | JWT + bcrypt        |
| Frontend    | React 18 + Vite     |
| API Docs    | Swagger UI          |
| HTTP Client | Axios               |
| Logging     | Morgan              |

---

# 📁 Project Structure

```
pytask/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── context/
│   └── App.jsx
│
├── package.json
└── README.md
```

---

# ⚙️ Installation & Setup

## 🔹 Prerequisites

* Node.js (v14+)
* npm or yarn
* MongoDB (local or cloud)

---

## 🔹 Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

### Update `.env`

```
MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Run Backend

```bash
npm run dev
```

Server: http://localhost:5000

---

## 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

---

# 📚 API Documentation

Swagger UI available at:

```
http://localhost:5000/api/v1/docs
```

---

# 🔐 Authentication APIs

## Register

```
POST /api/v1/auth/register
```

## Login

```
POST /api/v1/auth/login
```

## Get Current User

```
GET /api/v1/auth/me
Authorization: Bearer TOKEN
```

---

# 📌 Task APIs

## Get Tasks

```
GET /api/v1/tasks?page=1&limit=10&status=pending
```

## Create Task

```
POST /api/v1/tasks
```

## Update Task

```
PUT /api/v1/tasks/:id
```

## Delete Task

```
DELETE /api/v1/tasks/:id
```

---

# 🔒 Security Features

* Password hashing with bcrypt
* JWT authentication
* Role-based authorization
* Input validation
* CORS protection
* Centralized error handling

---

# 👥 Access Control

### User

* Manage only own tasks

### Admin

* Manage all users’ tasks
* Full system access

---

# 📈 Scalability Highlights

* Stateless API design
* Horizontal scaling ready
* MongoDB indexing
* Redis-ready caching layer
* Microservices-ready architecture
* Docker & Kubernetes friendly

---

# ⚡ Performance Optimizations

* Pagination for large datasets
* Optimized MongoDB queries
* Compression support (gzip)
* Connection pooling

---

# 🧪 Testing (Planned)

* Backend: Jest, Supertest
* Frontend: React Testing Library
* E2E: Cypress / Playwright

---

# 🚀 Future Enhancements

* Refresh token authentication
* Rate limiting
* File uploads
* Email notifications
* Real-time updates (WebSockets)
* Admin analytics dashboard

---

# 🧑‍💻 Usage Example

### Register User

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
-H "Content-Type: application/json" \
-d '{ "name": "John Doe", "email": "john@example.com", "password": "password123", "confirmPassword": "password123" }'
```

---

# ⚠️ Common Issues

### MongoDB not connecting

* Ensure MongoDB is running
* Check connection string

### CORS Error

* Match frontend URL in backend `.env`

### Token issues

* Clear localStorage
* Re-login

---

# 📄 License

ISC

---

# 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Commit changes
4. Open a pull request

---

# 💬 Support

For issues or suggestions, please open an issue in the repository.

---

# ⭐ If you like this project, don’t forget to star the repo!
