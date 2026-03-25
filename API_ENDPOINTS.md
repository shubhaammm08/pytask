# API Endpoints Reference

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication Endpoints

### 1. Register User
```
POST /auth/register
```
**Public | No Auth Required**

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

Response (201 Created):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### 2. Login User
```
POST /auth/login
```
**Public | No Auth Required**

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200 OK):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### 3. Get Current User
```
GET /auth/me
```
**Protected | Bearer Token Required**

Headers:
```
Authorization: Bearer <token>
```

Response (200 OK):
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## Task Endpoints

### 4. Get All Tasks
```
GET /tasks?page=1&limit=10&status=pending
```
**Protected | Bearer Token Required**

Query Parameters:
- `page` (optional, default: 1): Page number
- `limit` (optional, default: 10): Items per page
- `status` (optional): Filter by status (pending, in-progress, completed)

Headers:
```
Authorization: Bearer <token>
```

Response (200 OK):
```json
{
  "success": true,
  "count": 5,
  "total": 25,
  "page": 1,
  "pages": 3,
  "tasks": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete project",
      "description": "Finish the full-stack project",
      "status": "in-progress",
      "userId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 5. Get Single Task
```
GET /tasks/:id
```
**Protected | Bearer Token Required**

Headers:
```
Authorization: Bearer <token>
```

Response (200 OK):
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete project",
    "description": "Finish the full-stack project",
    "status": "in-progress",
    "userId": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 6. Create Task
```
POST /tasks
```
**Protected | Bearer Token Required**

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "title": "New Task",
  "description": "Task description here",
  "status": "pending"
}
```

Response (201 Created):
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "New Task",
    "description": "Task description here",
    "status": "pending",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:35:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

---

### 7. Update Task
```
PUT /tasks/:id
```
**Protected | Bearer Token Required | Owner or Admin**

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "title": "Updated Task Title",
  "description": "Updated description",
  "status": "completed"
}
```

Response (200 OK):
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Updated Task Title",
    "description": "Updated description",
    "status": "completed",
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:40:00.000Z"
  }
}
```

---

### 8. Delete Task
```
DELETE /tasks/:id
```
**Protected | Bearer Token Required | Owner or Admin**

Headers:
```
Authorization: Bearer <token>
```

Response (200 OK):
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Health Check

### 9. Health Check
```
GET /api/v1/health
```
**Public | No Auth Required**

Response (200 OK):
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## Swagger Documentation
```
GET /api/v1/docs
```
Interactive API documentation available at this endpoint.

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200  | OK - Successful request |
| 201  | Created - Resource successfully created |
| 400  | Bad Request - Invalid input/validation error |
| 401  | Unauthorized - Missing or invalid token |
| 403  | Forbidden - Not authorized to access resource |
| 404  | Not Found - Resource doesn't exist |
| 500  | Internal Server Error - Server error |

---

## Error Response Format

All errors follow this format:
```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

Common error messages:
- "Please provide all required fields"
- "Email is already in use"
- "Invalid credentials"
- "Not authorized to access this route"
- "Not authorized to access this task"
- "Task not found"
- "Resource not found"

---

## Authentication

### Token Format
```
Authorization: Bearer <jwt_token>
```

### Token Storage (Frontend)
- Stored in `localStorage` as `token`
- Automatically included in all API requests via Axios interceptor
- Removed on logout or unauthorized (401) response

### Token Expiration
- Default: 7 days (configurable in .env)
- User must re-login after expiration

---

## Rate Limiting & Pagination

### Pagination Example
```
GET /tasks?page=2&limit=20
```

- `page`: Current page number (1-indexed)
- `limit`: Items per page (default: 10)
- Response includes `total`, `pages` for pagination info

### Filtering Example
```
GET /tasks?status=completed&page=1&limit=10
```

- `status`: Filter tasks by status (pending, in-progress, completed)

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Tasks (replace TOKEN with actual token)
```bash
curl -X GET http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer TOKEN"
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Task",
    "description": "Task description",
    "status": "pending"
  }'
```

---

## API Response Structure

### Success Response
```json
{
  "success": true,
  "data": {...}  // or message, user, task, tasks array
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

---

## Role-Based Access

### User Role
- Access own tasks only
- Cannot view other users' tasks
- Cannot access admin endpoints

### Admin Role
- Access all tasks
- Can view any user's tasks
- Full access to all endpoints

---

Last Updated: January 2024
