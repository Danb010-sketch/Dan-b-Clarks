# Testing Guide

## ✅ What You Can Test Right Now

### 1. Landing Page (Working Now!)

The landing page is running on **http://localhost:8000**

**To view it:**
1. Open your web browser
2. Navigate to: `http://localhost:8000`
3. You should see the FamilyTask landing page with:
   - Hero section with app preview
   - Features section
   - Pricing plans ($5.50, $12.50, $22.50)
   - School deployment section
   - Testimonials
   - Footer

**To stop the server:**
```bash
lsof -ti:8000 | xargs kill -9
```

**To restart:**
```bash
cd landing-page
python3 -m http.server 8000
```

### 2. Mobile Apps (Requires Development Tools)

#### iOS App
**Requirements:**
- Xcode installed
- macOS

**To test:**
1. Open `ios-app/FamilyTask.xcodeproj` in Xcode
2. Select a simulator (iPhone 14, etc.)
3. Click Run (⌘R)
4. App will launch with:
   - Login screen
   - Task list
   - Routines
   - Gamification (XP, badges)
   - Family view
   - Profile

**Note:** Currently uses mock data. Connect to backend API when ready.

#### Android App
**Requirements:**
- Android Studio installed
- Java/Kotlin SDK

**To test:**
1. Open `android-app` folder in Android Studio
2. Wait for Gradle sync
3. Select an emulator or connected device
4. Click Run
5. App will launch with same features as iOS

**Note:** Currently uses mock data. Connect to backend API when ready.

### 3. Backend API (Requires Node.js)

**To install Node.js:**
- macOS: `brew install node`
- Or download from: https://nodejs.org/

**Once Node.js is installed:**

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database settings

# Start development server
npm run start:dev
```

**API will be available at:** `http://localhost:3001`

**Test endpoints:**
```bash
# Health check (when implemented)
curl http://localhost:3001

# Login (mock)
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### 4. Dashboard (Requires Node.js)

**Once Node.js is installed:**

```bash
cd dashboard

# Install dependencies
npm install

# Create .env.local
echo "API_URL=http://localhost:3001" > .env.local

# Start development server
npm run dev
```

**Dashboard will be available at:** `http://localhost:3000`

**Features to test:**
- Overview dashboard with stats
- Task analytics charts
- Family overview
- School deployment management

## 🧪 Testing Checklist

### Landing Page ✅
- [x] Page loads correctly
- [ ] All sections visible
- [ ] Navigation works
- [ ] Responsive design (mobile/tablet/desktop)
- [ ] Buttons and links functional

### Backend API (After Node.js install)
- [ ] Server starts
- [ ] Database connection works
- [ ] Authentication endpoints
- [ ] Task CRUD operations
- [ ] Family management
- [ ] School endpoints

### Dashboard (After Node.js install)
- [ ] Dashboard loads
- [ ] Connects to backend API
- [ ] Charts render correctly
- [ ] Data displays properly

### iOS App (After Xcode setup)
- [ ] App builds successfully
- [ ] All screens render
- [ ] Navigation works
- [ ] Mock data displays
- [ ] Can connect to backend (when configured)

### Android App (After Android Studio setup)
- [ ] App builds successfully
- [ ] All screens render
- [ ] Navigation works
- [ ] Mock data displays
- [ ] Can connect to backend (when configured)

## 🐛 Troubleshooting

### Landing Page Not Loading
```bash
# Check if server is running
lsof -i:8000

# Restart server
cd landing-page
python3 -m http.server 8000
```

### Backend Won't Start
- Check Node.js: `node --version`
- Check PostgreSQL: `pg_isready`
- Check .env file exists and has correct values
- Check port 3001 is not in use

### Dashboard Won't Connect
- Verify backend is running on port 3001
- Check API_URL in .env.local
- Check browser console for errors
- Verify CORS settings in backend

### Mobile Apps Issues
- **iOS**: Check Xcode version, select correct team in Signing
- **Android**: Check Gradle sync completed, SDK versions match
- **Both**: Update API URLs in service files to match backend

## 📝 Current Status

✅ **Working Now:**
- Landing page (Python HTTP server)

⏳ **Requires Setup:**
- Backend (needs Node.js + PostgreSQL)
- Dashboard (needs Node.js)
- iOS App (needs Xcode)
- Android App (needs Android Studio)

## 🚀 Quick Test Commands

```bash
# Test landing page
cd landing-page && python3 -m http.server 8000
# Open http://localhost:8000 in browser

# Test backend (after Node.js install)
cd backend && npm install && npm run start:dev

# Test dashboard (after Node.js install)
cd dashboard && npm install && npm run dev
```

## 📞 Next Steps

1. **Install Node.js** to test backend and dashboard
2. **Set up PostgreSQL** for backend database
3. **Open iOS app in Xcode** to test mobile interface
4. **Open Android app in Android Studio** to test mobile interface
5. **Connect all components** together

Happy testing! 🎉

