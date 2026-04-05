# 🚀 Quick Start Guide

## 30-Second Setup

### Step 1: Verify Prerequisites
```bash
node --version    # Should be 16+
npm --version     # Any recent version
mongod --version  # MongoDB installed
```

### Step 2: Start MongoDB (in separate terminal)
```bash
mongod
```

### Step 3: Start Backend (in separate terminal)
```bash
cd server
npm start
# Server running on http://localhost:5000
```

### Step 4: Start Frontend (in separate terminal)
```bash
cd client
npm start
# App opens at http://localhost:3000
```

## 🧪 Testing the App

### Create Account
1. Navigate to http://localhost:3000/register
2. Fill in name, email, password
3. Click "Create Account"

### Login
1. Go to Login page
2. Use credentials from registration
3. You'll be redirected to dashboard

### Report an Issue
1. Click "Report" in navbar
2. Fill in issue details:
   - Title: "Broken streetlight on 5th Ave"
   - Description: "Light has been out for 3 days"
   - Type: Select "Streetlight"
   - Click "📍 Capture current location" or enter coordinates
   - Upload an image (optional)
3. Click "Submit Report"

### View Dashboard
1. Click "Dashboard" after login
2. See all your reported issues
3. Track status and credibility scores

### Admin Panel
1. Click "Admin" (accessible after any login)
2. View all reported issues
3. Update status: Pending → In Progress → Resolved

## 📊 Sample Test Data

### Sample Issue Report
```json
{
  "title": "Pothole on Main Street",
  "description": "Large pothole near intersection causing traffic hazard",
  "issueType": "pothole",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

### Test User
```
Email: test@example.com
Password: Test123!
```

## 🔧 Configuration Files

### Frontend (.env if needed)
Backend API proxy is configured in `client/package.json`

### Backend (.env already configured)
```
MONGODB_URI=mongodb://localhost:27017/civic-issues
JWT_SECRET=civic_pulse_jwt_secret_key_2024
PORT=5000
```

## 🎨 UI Customization

### Dark Theme Colors
- Edit `tailwind.config.js` for other color schemes
- Update Slate/Cyan colors in component classes

### Logo/Branding
- Change "CivicPulse" text in `Navbar.tsx`
- Update favicon in `client/public/favicon.ico`

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Run `mongod` in separate terminal |
| Port 5000 already in use | Change `PORT` in `server/.env` |
| CORS error | Ensure backend is running on :5000 |
| Build fails | Run `npm install` in client folder |
| Images not uploading | Check `server/uploads/` permissions |

## 📦 Build for Production

```bash
# Create optimized build
cd client
npm run build

# Output in client/build/ - ready to deploy
```

## 🌐 Deployment Options

### Vercel (Recommended for Frontend)
```bash
npm install -g vercel
vercel
# Select client/ folder for deployment
```

### Heroku (For Backend)
```bash
heroku login
heroku create civic-issue-app
git push heroku main
```

### Docker Compose
```bash
# Both services with docker-compose.yml
docker-compose up
```

## 📚 API Reference

### Register
```bash
POST http://localhost:5000/api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
{
  "email": "john@example.com",
  "password": "secure123"
}
# Returns: { token: "jwt_token_here" }
```

### Report Issue
```bash
POST http://localhost:5000/api/issues/report
Headers: Authorization: Bearer <token>
FormData: {
  "title": "Issue Title",
  "description": "Details",
  "issueType": "pothole",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "image": <file>
}
```

## ✨ Features Ready to Test

- ✅ User Authentication (JWT)
- ✅ Issue Reporting with Images
- ✅ GPS Location Capture
- ✅ Status Tracking
- ✅ Admin Dashboard
- ✅ Credibility Scoring
- ✅ Priority Assignment
- ✅ Real-time Dashboard

## 💡 Tips & Tricks

1. **Test without MongoDB:** Modify `server.js` connection to skip MongoDB for mock testing
2. **Use Postman:** Import API endpoints for testing backend independently
3. **Browser DevTools:** Use Network tab to see API calls between frontend and backend
4. **Mobile Testing:** Use `npm start` then visit from mobile on same network

## 📞 Support

- Check `PROJECT_STATUS.md` for detailed setup
- Review `ITERATION_SUMMARY.md` for technical details
- All TypeScript files have JSDoc comments for reference

---

**Happy Testing! 🎉**

Your civic issue app is ready to go!
