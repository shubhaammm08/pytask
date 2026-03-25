# Task Management Application - Quick Reference

## Project Files Overview

### Backend Structure
```
backend/
├── config/
│   ├── database.js      - MongoDB connection setup
│   └── swagger.js       - Swagger/OpenAPI documentation
├── controllers/
│   ├── authController.js   - Authentication logic (register, login, getMe)
│   └── taskController.js   - Task operations (CRUD + access control)
├── middleware/
│   ├── auth.js             - JWT verification & role authorization
│   ├── validation.js       - Input validation error handling
│   └── errorMiddleware.js  - Global error handler
├── models/
│   ├── User.js          - User schema with bcrypt hashing
│   └── Task.js          - Task schema with indexes
├── routes/
│   ├── authRoutes.js    - /api/v1/auth/* endpoints
│   ├── taskRoutes.js    - /api/v1/tasks/* endpoints
├── utils/
│   ├── errorHandler.js  - Custom AppError class
│   └── logger.js        - Logging utility
├── server.js            - Main Express server
├── package.json         - Dependencies
├── .env                 - Environment variables (create from .env.example)
└── .env.example         - Example environment variables
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      - Navigation with logout
│   │   ├── TaskForm.jsx    - Reusable task form (create/edit)
│   │   ├── TaskCard.jsx    - Task display with actions
│   │   └── Toast.jsx       - Notification component
│   ├── pages/
│   │   ├── Login.jsx       - Login page
│   │   ├── Register.jsx    - Registration page
│   │   └── Dashboard.jsx   - Main task management page
│   ├── services/
│   │   ├── api.js          - Axios instance with interceptors
│   │   └── apiService.js   - API call functions
│   ├── context/
│   │   └── AuthContext.jsx - Auth state & provider
│   ├── App.jsx             - Main app component with routing
│   └── main.jsx            - React entry point
├── index.html              - HTML template
├── vite.config.js          - Vite configuration
├── package.json            - Dependencies
└── tsconfig.json           - TypeScript configuration
```

---

## Key Features Implemented

### ✅ Authentication System
- User registration with password confirmation
- Login with email/password
- JWT token generation (7-day expiration)
- Bcryptjs password hashing (10 salt rounds)
- Secure token storage (localStorage)
- Auto token inclusion in API requests (interceptor)
- Auto logout on token expiration (401 response)

### ✅ Role-Based Access Control
- Two roles: "user" and "admin"
- Users access only their own tasks
- Admins access all tasks
- Middleware enforces access rules
- Role field in User model

### ✅ Task Management
- Create tasks with title, description, status
- Read tasks with pagination (10 per page default)
- Update tasks with ownership validation
- Delete tasks with ownership validation
- Filter by status (pending, in-progress, completed)
- Pagination with page numbers

### ✅ Frontend Features
- React Router for navigation
- Protected routes (PrivateRoute component)
- Context API for auth state
- Axios with request/response interceptors
- Toast notifications (success/error)
- Responsive UI layout
- Modal form for create/edit tasks
- Status filter dropdown
- Task cards with inline actions

### ✅ API Standards
- Versioned API routes (/api/v1/...)
- Proper HTTP status codes
- Consistent error response format
- Swagger documentation
- Bearer token authentication
- CORS enabled

### ✅ Database
- MongoDB with Mongoose ODM
- User model with validations
- Task model with timestamps
- Database indexing for performance
- Password hashing middleware

### ✅ Error Handling
- Custom AppError class
- Global error middleware
- Validation error handling
- MongoDB error mapping (duplicate keys, invalid IDs)
- JWT error handling (expired, invalid)

### ✅ Middleware
- Authentication: JWT verification
- Authorization: Role-based access
- Validation: Express-validator error handler
- Error handling: Global error middleware

---

## How It Works - Data Flow

### Registration Flow
```
1. User fills register form (name, email, password)
2. Frontend validates and sends POST /auth/register
3. Backend validates input
4. Checks if email exists
5. Hashes password with bcryptjs
6. Creates user in MongoDB
7. Generates JWT token (7 days)
8. Returns token + user data
9. Frontend stores token in localStorage
10. Redirect to dashboard
```

### Task Creation Flow
```
1. User clicks "New Task"
2. Modal form appears
3. User fills title, description, status
4. Clicks Save
5. Frontend sends POST /tasks with Bearer token
6. Middleware verifies JWT token
7. Extracts user ID from token
8. Backend creates task with userId
9. Saves to MongoDB
10. Returns created task
11. Frontend adds task to list
12. shows success toast
```

### Task Update Flow
```
1. User clicks Edit on task
2. Modal opens with task data prefilled
3. User modifies and clicks Save
4. Frontend sends PUT /tasks/:id with Bearer token
5. Middleware verifies token
6. Extracts user ID from token
7. Backend checks if user owns task or is admin
8. Updates task in MongoDB
9. Returns updated task
10. Frontend updates list
11. Shows success toast
```

### Access Control
```
Non-Admin User:
- GET /tasks → Only their tasks
- GET /tasks/:id → Only if they own it
- PUT /tasks/:id → Only if they own it
- DELETE /tasks/:id → Only if they own it

Admin User:
- GET /tasks → All tasks
- GET /tasks/:id → Any task
- PUT /tasks/:id → Any task
- DELETE /tasks/:id → Any task
```

---

## Installation Quick Steps

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Update .env with MongoDB URI and JWT secret
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Access Application
- Frontend: http://localhost:5173
- API Docs: http://localhost:5000/api/v1/docs
- API Base: http://localhost:5000/api/v1

---

## Testing the API

### Using Swagger UI
1. Go to http://localhost:5000/api/v1/docs
2. Click on endpoint
3. Click "Try it out"
4. Enter values
5. Click "Execute"
6. Copy token from login response
7. Click "Authorize" button
8. Paste: `Bearer <token>`

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456","confirmPassword":"123456"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Get tasks (replace TOKEN)
curl -X GET http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer TOKEN"
```

---

## Important Notes

### Security
- JWT_SECRET in .env - change in production
- Passwords hashed with bcryptjs
- Bearer tokens in Authorization header
- CORS configured for frontend origin
- Input validation on all endpoints
- Access control enforced

### Database
- Ensure MongoDB is running
- Connection string in .env
- Automatic indexes on schemas
- Password field not returned by default

### Deployment
- Use environment variables for secrets
- Enable HTTPS in production
- Use strong JWT_SECRET
- Configure CORS_ORIGIN correctly
- Use MongoDB Atlas for cloud database
- Deploy backend to Heroku/AWS/DigitalOcean
- Deploy frontend to Vercel/Netlify

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in that directory |
| Port in use | Change port in .env or kill process |
| MongoDB error | Start MongoDB or check connection string |
| CORS error | Update CORS_ORIGIN in .env to frontend URL |
| Auth error | Check JWT_SECRET is same |
| Token expired | Need to re-login (7 days default) |

---

## Next Steps

1. Start the application and register
2. Create some tasks
3. Test all CRUD operations
4. Check Swagger docs
5. Explore code structure
6. Customize styling/colors
7. Add new features (email verification, password reset, etc.)
8. Write unit tests
9. Deploy to production
10. Monitor and optimize

---

## Project Stats

- **Lines of Code**: ~2000+
- **Components**: 7
- **API Endpoints**: 8
- **Database Models**: 2
- **Middleware Functions**: 4
- **Time to Deploy**: 30 minutes

---

## File Sizes (Approximate)

| File | Size |
|------|------|
| Backend (with node_modules) | ~300MB |
| Frontend (with node_modules) | ~400MB |
| Built Frontend (dist) | ~200KB |
| Production Build | ~10MB |

---

## Recommended VS Code Extensions

- REST Client (for testing APIs)
- MongoDB for VS Code
- Thunder Client (API testing)
- ES7+ React/Redux/React-Native snippets
- Prettier (code formatter)
- ESLint (linter)

---

Last Updated: January 2024
