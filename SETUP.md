# Setup Instructions

## Prerequisites
- Node.js v14+ (download from https://nodejs.org/)
- npm or yarn
- MongoDB (either local or MongoDB Atlas)
- Git (optional)
- Code editor (VS Code recommended)

## Initial Setup

### 1. Clone/Download Project
```bash
# Navigate to your desired location
cd path/to/desktop
git clone <repository-url> pytask
# OR extract the project folder
```

### 2. Backend Setup

#### Step 1: Navigate to backend
```bash
cd pytask/backend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Create environment file
```bash
# Copy the example env file
cp .env.example .env

# OR create manually
echo "MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173" > .env
```

#### Step 4: Update .env file
Open `.env` and update:
```env
# Database - Local or Atlas
MONGODB_URI=mongodb://localhost:27017/task-management
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management

# JWT Secret - Change this!
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Token expiration
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173
```

#### Step 5: Start MongoDB (if using local)
```bash
# On macOS with brew
brew services start mongodb-community

# On Windows Command Prompt (if installed)
net start MongoDB

# Or use MongoDB Atlas (cloud) - update MONGODB_URI in .env
```

#### Step 6: Start backend server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

**Expected output:**
```
Server running on port 5000
Swagger docs available at http://localhost:5000/api/v1/docs
MongoDB Connected: localhost
```

### 3. Frontend Setup

#### Step 1: Open new terminal and navigate to frontend
```bash
cd pytask/frontend
```

#### Step 2: Install dependencies
```bash
npm install
```

#### Step 3: Start development server
```bash
npm run dev
```

**Expected output:**
```
Local:   http://localhost:5173/
Press q to quit
```

## Accessing the Application

### Frontend
- Open browser: `http://localhost:5173/`

### Backend API
- Base URL: `http://localhost:5000/api/v1`
- API Documentation: `http://localhost:5000/api/v1/docs`

### Health Check
```bash
curl http://localhost:5000/api/v1/health
```

## Quick Start - First User

1. Open `http://localhost:5173/` in browser
2. Click "Register here" on login page
3. Fill registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
4. Click Register
5. You'll be logged in and redirected to Dashboard

## MongoDB Setup Options

### Option 1: Local MongoDB

#### macOS (with Homebrew)
```bash
# Install
brew tap mongodb/brew
brew install mongodb-community

# Start service
brew services start mongodb-community

# Verify connection in .env:
MONGODB_URI=mongodb://localhost:27017/task-management
```

#### Windows
1. Download from https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB should auto-start as service
4. Verify connection in .env:
```
MONGODB_URI=mongodb://localhost:27017/task-management
```

#### Linux (Ubuntu)
```bash
# Install
sudo apt-get install mongodb

# Start service
sudo systemctl start mongodb

# Verify connection in .env:
MONGODB_URI=mongodb://localhost:27017/task-management
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster
4. Get connection string (Change <password> and <username>)
5. Update .env:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management
```

## Environment Configuration

### Backend .env file
```env
# Database
MONGODB_URI=mongodb://localhost:27017/task-management

# JWT Configuration
JWT_SECRET=change_this_to_a_strong_secret_key_!@#$%
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# CORS - Frontend URL
CORS_ORIGIN=http://localhost:5173
```

## Troubleshooting

### "Cannot find module" error
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Port already in use (5000 or 5173)
```bash
# Find and kill process on port
# macOS/Linux
lsof -i :5000
kill -9 <PID>

# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Use different port - update .env and vite.config.js
```

### MongoDB connection failed
```bash
# Check MongoDB is running
mongosh  # Try to open MongoDB shell

# If fails, start MongoDB:
# macOS: brew services start mongodb-community
# Windows: Check Services app for MongoDB service
# Linux: sudo systemctl start mongodb
```

### CORS errors
- Ensure backend CORS_ORIGIN matches frontend URL
- Backend: `http://localhost:5173`
- Frontend: `http://localhost:5173`

### Cannot login after registration
1. Go to Swagger docs: `http://localhost:5000/api/v1/docs`
2. Verify JWT_SECRET is same in .env
3. Check MongoDB has user data: `db.users.find()`
4. Try login with registered email/password

## Development Workflow

### File Structure
- Backend changes auto-reload with `npm run dev`
- Frontend changes auto-reload with `npm run dev`
- No manual restart needed during development

### Testing API Endpoints
1. Use Swagger UI: `http://localhost:5000/api/v1/docs`
2. Copy token from login response
3. Paste in Authorization box (Bearer {token})
4. Test endpoints directly

### Common Development Tasks

#### Reset Database
```bash
# Connect to MongoDB
mongosh

# In MongoDB shell
use task-management
db.users.deleteMany({})
db.tasks.deleteMany({})
exit
```

#### Check Logs
```bash
# Backend logs appear in terminal running `npm run dev`
# Frontend logs appear in browser console (F12)
```

#### Debug Mode
1. Backend: Add `console.log()` statements and check terminal
2. Frontend: Open browser DevTools (F12) and check console

## Production Deployment

### Backend Deployment (Example: Heroku)

1. Create Heroku account at https://heroku.com
2. Install Heroku CLI
3. In `backend/` directory:
```bash
heroku login
heroku create your-app-name
heroku config:set JWT_SECRET=your_production_secret
heroku config:set MONGODB_URI=your_atlas_connection_string
git push heroku main
```

### Frontend Deployment (Example: Vercel)

1. Create Vercel account at https://vercel.com
2. Install Vercel CLI
3. In `frontend/` directory:
```bash
vercel
# Follow prompts
# Update API_BASE_URL to production backend URL
```

## Database Backup

### Backup MongoDB (Local)
```bash
# Export database
mongodump --db task-management --out ./backup

# Restore database
mongorestore --db task-management ./backup/task-management
```

### MongoDB Atlas Backup
- Automatic daily backups enabled
- Access via Atlas dashboard

## Performance Tips

1. **Frontend**: Use production build
   ```bash
   npm run build
   npm run preview
   ```

2. **Backend**: Use clustering (PM2)
   ```bash
   npm install -g pm2
   pm2 start server.js -i max
   ```

3. **Database**: Enable indexing (already done)

4. **API calls**: Use pagination (already implemented)

## Next Steps

1. ✅ Register and login
2. ✅ Create a task
3. ✅ Update task status
4. ✅ Delete task
5. ✅ Test pagination
6. ✅ Check Swagger docs
7. Test API with cURL or Postman
8. Customize styling
9. Add tests
10. Deploy to production

## Getting Help

1. Check API_ENDPOINTS.md for endpoint details
2. Open GitHub issues
3. Check browser console (F12) for frontend errors
4. Check terminal for backend errors
5. Verify .env variables are set correctly
6. Check MongoDB Atlas connection string format

## Quick Reference

| Task | Command |
|------|---------|
| Start backend | `cd backend && npm run dev` |
| Start frontend | `cd frontend && npm run dev` |
| Install dependencies | `npm install` |
| Build frontend | `cd frontend && npm run build` |
| Reset database | Use MongoDB shell: `db.users.deleteMany({})` |
| View API docs | `http://localhost:5000/api/v1/docs` |
| Open app | `http://localhost:5173/` |

Last Updated: January 2024
