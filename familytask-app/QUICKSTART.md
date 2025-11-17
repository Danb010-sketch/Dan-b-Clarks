# Quick Start Guide

Get up and running with FamilyTask in minutes!

## 🚀 Quick Setup

### 1. Landing Page (5 minutes)

```bash
cd landing-page
# Open index.html in a browser, or use a simple server:
python3 -m http.server 8000
# Visit http://localhost:8000
```

### 2. Backend API (10 minutes)

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database credentials

# Start PostgreSQL (if not running)
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql

# Create database
createdb familytask

# Start development server
npm run start:dev
# API available at http://localhost:3001
```

### 3. Dashboard (5 minutes)

```bash
cd dashboard

# Install dependencies
npm install

# Create .env.local
echo "API_URL=http://localhost:3001" > .env.local

# Start development server
npm run dev
# Dashboard available at http://localhost:3000
```

### 4. iOS App (15 minutes)

1. Open `ios-app/FamilyTask.xcodeproj` in Xcode
2. Select a simulator or connected device
3. Click Run (⌘R)
4. App will launch in simulator/device

**Note:** Update API URL in `AuthenticationService.swift` and `TaskService.swift` to point to your backend.

### 5. Android App (15 minutes)

1. Open `android-app` folder in Android Studio
2. Wait for Gradle sync to complete
3. Select an emulator or connected device
4. Click Run
5. App will launch

**Note:** Update API base URL in service files to point to your backend.

## 📋 Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] PostgreSQL installed and running
- [ ] Xcode installed (for iOS)
- [ ] Android Studio installed (for Android)
- [ ] Git installed

## 🔧 Common Issues

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Verify database exists: `psql -l | grep familytask`
- Check `.env` file has correct credentials

### Dashboard can't connect to API
- Verify backend is running on port 3001
- Check `API_URL` in `.env.local` matches backend URL
- Check CORS settings in backend

### iOS/Android app errors
- Update API URLs in service files
- Check network permissions in AndroidManifest.xml
- Verify backend is accessible from device/emulator

## 📚 Next Steps

1. **Configure Authentication:**
   - Set up JWT secret in backend `.env`
   - Implement user registration flow
   - Connect mobile apps to backend

2. **Set Up Database:**
   - Create TypeORM entities
   - Run migrations
   - Seed initial data

3. **Payment Integration:**
   - Set up Stripe account
   - Add Stripe keys to backend `.env`
   - Implement subscription logic

4. **Deploy:**
   - Follow `DEPLOYMENT.md` guide
   - Set up production databases
   - Configure environment variables
   - Deploy to hosting services

## 🆘 Need Help?

- Check individual README files in each directory
- Review `DEPLOYMENT.md` for deployment instructions
- See main `README.md` for project overview

## 🎯 Development Workflow

1. **Start Backend:**
   ```bash
   cd backend && npm run start:dev
   ```

2. **Start Dashboard:**
   ```bash
   cd dashboard && npm run dev
   ```

3. **Test Mobile Apps:**
   - Run iOS app in Xcode
   - Run Android app in Android Studio
   - Both should connect to local backend

4. **Make Changes:**
   - Backend: Changes auto-reload
   - Dashboard: Changes auto-reload
   - Mobile: Rebuild and run

Happy coding! 🎉

