# Task Management REST API

A complete full-stack application with a scalable REST API, JWT authentication, role-based access control, and a modern React frontend.

## Project Features

### Backend
- ✅ JWT-based authentication with bcrypt password hashing
- ✅ Role-based access control (Admin & User roles)
- ✅ Task management CRUD operations with ownership validation
- ✅ MongoDB integration with Mongoose ODM
- ✅ Comprehensive error handling
- ✅ Swagger API documentation
- ✅ Request logging with Morgan
- ✅ CORS enabled
- ✅ Pagination and filtering support

### Frontend
- ✅ React 18 with React Router v6
- ✅ Vite bundler for fast development
- ✅ JWT token management in localStorage
- ✅ Axios interceptors for auth headers
- ✅ Responsive UI components
- ✅ Context API for state management
- ✅ Toast notifications for user feedback
- ✅ Protected routes

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **Frontend**: React 18, Vite
- **API Documentation**: Swagger UI
- **HTTP Client**: Axios
- **Logging**: Morgan

## Project Structure

```
pytask/
├── backend/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── swagger.js        # Swagger configuration
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── Task.js           # Task schema
│   ├── controllers/
│   │   ├── authController.js # Auth logic
│   │   └── taskController.js # Task logic
│   ├── routes/
│   │   ├── authRoutes.js     # Auth endpoints
│   │   └── taskRoutes.js     # Task endpoints
│   ├── middleware/
│   │   ├── auth.js           # JWT verification
│   │   ├── validation.js     # Validation
│   │   └── errorMiddleware.js # Error handling
│   ├── utils/
│   │   ├── errorHandler.js   # Error class
│   │   └── logger.js         # Logging utility
│   ├── server.js             # Main server file
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx        # Navigation bar
    │   │   ├── TaskForm.jsx      # Task form
    │   │   ├── TaskCard.jsx      # Task display
    │   │   └── Toast.jsx         # Notifications
    │   ├── pages/
    │   │   ├── Login.jsx         # Login page
    │   │   ├── Register.jsx      # Registration page
    │   │   └── Dashboard.jsx     # Main dashboard
    │   ├── services/
    │   │   ├── api.js            # Axios instance
    │   │   └── apiService.js     # API calls
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth provider
    │   ├── App.jsx               # Main component
    │   └── main.jsx              # Entry point
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── tsconfig.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm/yarn
- MongoDB running locally or connection string

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

5. Start the server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Documentation

Swagger documentation available at: `http://localhost:5000/api/v1/docs`

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register
- **URL**: `/auth/register`
- **Method**: POST
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
- **Response**: 201 Created
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login
- **URL**: `/auth/login`
- **Method**: POST
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**: 200 OK (Same as register)

#### Get Current User
- **URL**: `/auth/me`
- **Method**: GET
- **Headers**: `Authorization: Bearer <token>`
- **Response**: 200 OK

### Task Endpoints

#### Get All Tasks (with pagination & filtering)
- **URL**: `/tasks?page=1&limit=10&status=pending`
- **Method**: GET
- **Headers**: `Authorization: Bearer <token>`
- **Query Params**:
  - `page` (optional): Page number
  - `limit` (optional): Items per page
  - `status` (optional): Filter by status (pending/in-progress/completed)
- **Response**: 200 OK
```json
{
  "success": true,
  "count": 5,
  "total": 15,
  "page": 1,
  "pages": 2,
  "tasks": [...]
}
```

#### Get Single Task
- **URL**: `/tasks/:id`
- **Method**: GET
- **Headers**: `Authorization: Bearer <token>`
- **Response**: 200 OK

#### Create Task
- **URL**: `/tasks`
- **Method**: POST
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "Task Title",
  "description": "Task description",
  "status": "pending"
}
```
- **Response**: 201 Created

#### Update Task
- **URL**: `/tasks/:id`
- **Method**: PUT
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-progress"
}
```
- **Response**: 200 OK

#### Delete Task
- **URL**: `/tasks/:id`
- **Method**: DELETE
- **Headers**: `Authorization: Bearer <token>`
- **Response**: 200 OK

## Database Schemas

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Schema
```javascript
{
  title: String (required),
  description: String (optional),
  status: String (enum: ['pending', 'in-progress', 'completed'], default: 'pending'),
  userId: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

1. **Password Hashing**: bcryptjs with salt rounds = 10
2. **JWT Tokens**: Configurable expiration
3. **Role-Based Access**: User and Admin roles
4. **Input Validation**: Express-validator for all inputs
5. **CORS**: Configured origin whitelist
6. **Error Handling**: Centralized error handling
7. **Authorization**: Middleware to verify resource ownership

## Access Control Rules

### User Role
- Can view their own tasks only
- Can create, edit, and delete only their own tasks

### Admin Role
- Can view all tasks across all users
- Can edit and delete any task
- Can access all endpoints

## Error Handling

Standard error responses:
```json
{
  "success": false,
  "error": "Error message here"
}
```

Common HTTP Status Codes:
- `200 OK`: Successful request
- `201 Created`: Resource created
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Missing/invalid token
- `403 Forbidden`: Not authorized for resource
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Scalability Considerations

### Current Architecture
- Single Node.js server
- Single MongoDB instance
- Stateless API design

### Scaling Strategies

#### 1. **Horizontal Scaling**
- Load balancer (Nginx, HAProxy)
- Multiple Node.js instances
- PM2 for process management
- Session/token stored in JWT (no server session state)

#### 2. **Database Optimization**
- Database indexing (userId on tasks)
- Connection pooling
- Read replicas for read-heavy operations
- Sharding if data grows significantly

#### 3. **Caching Layer**
- Redis for:
  - JWT token blacklist
  - User session cache
  - Task list pagination cache
- Cache invalidation strategies

#### 4. **Microservices Architecture**
- Auth service
- Task service
- User service
- Message queue for async operations

#### 5. **API Gateway**
- API rate limiting
- Request throttling
- Authentication at gateway level
- Load distribution

#### 6. **Deployment**
- Docker containers for:
  - Backend API
  - MongoDB
  - Redis (if added)
- Docker Compose for local development
- Kubernetes for orchestration
- CI/CD pipeline (GitHub Actions, Jenkins)

#### 7. **Monitoring & Logging**
- Centralized logging (ELK Stack, Splunk)
- APM tools (Node.js monitoring)
- Health checks & metrics

### Performance Optimizations
- Request batching (GraphQL alternative)
- CDN for static assets (frontend)
- Compression (gzip)
- Database query optimization
- Connection pooling
- Implementing soft deletes instead of hard deletes

## Testing

### Backend Testing (to be added)
- Unit tests (Jest/Mocha)
- Integration tests
- API tests

### Frontend Testing (to be added)
- Component tests (React Testing Library)
- E2E tests (Cypress/Playwright)

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (vite.config.js)
```
API_BASE_URL=http://localhost:5000/api/v1
```

## Usage Example

### Register a New User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create a Task (using token from login)
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the full-stack project",
    "status": "in-progress"
  }'
```

## Common Issues & Solutions

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify network connectivity

### CORS Errors
- Ensure CORS_ORIGIN in backend matches frontend URL
- Check browser console for full error

### Token Issues
- Token stored in localStorage
- Clear localStorage if experiencing issues
- Re-login to get fresh token

### Port Already in Use
- Backend: `lsof -i :5000` and kill process
- Frontend: Change port in vite.config.js

## License

ISC

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request

## Support

For issues and questions, please open a GitHub issue.
#   p y t a s k  
 