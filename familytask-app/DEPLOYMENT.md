# Deployment Guide

This guide covers deploying all components of the FamilyTask application.

## Project Structure

```
familytask-app/
├── landing-page/      # Marketing website (HTML/CSS/JS)
├── dashboard/         # Admin dashboard (Next.js)
├── ios-app/          # iOS app (Swift/SwiftUI)
├── android-app/       # Android app (Kotlin/Compose)
└── backend/          # Backend API (NestJS)
```

## Prerequisites

- Node.js 18+ (for backend and dashboard)
- PostgreSQL 14+ (for backend database)
- Xcode 14+ (for iOS development)
- Android Studio (for Android development)
- Apple Developer Account (for iOS deployment)
- Google Play Developer Account (for Android deployment)

## 1. Landing Page Deployment

### Option A: Static Hosting (Recommended)

**Vercel:**
```bash
cd landing-page
npm install -g vercel
vercel
```

**Netlify:**
```bash
cd landing-page
npm install -g netlify-cli
netlify deploy --prod
```

**GitHub Pages:**
- Push to GitHub repository
- Enable GitHub Pages in repository settings
- Set source to `landing-page` directory

### Option B: Traditional Web Server

Upload files to any web server (Apache, Nginx, etc.)

## 2. Dashboard Deployment

### Development
```bash
cd dashboard
npm install
npm run dev
```

### Production Build
```bash
cd dashboard
npm install
npm run build
npm start
```

### Deploy to Vercel
```bash
cd dashboard
vercel
```

### Deploy to AWS Amplify
- Connect GitHub repository
- Set build command: `npm run build`
- Set output directory: `.next`

## 3. Backend Deployment

### Local Development
```bash
cd backend
npm install
# Set up .env file
npm run start:dev
```

### Production Deployment

**Option A: AWS (EC2/ECS)**
1. Build the application:
```bash
npm run build
```

2. Set up PostgreSQL database (RDS)

3. Configure environment variables

4. Deploy using Docker or directly on EC2

**Option B: Heroku**
```bash
cd backend
heroku create familytask-api
heroku addons:create heroku-postgresql
git push heroku main
```

**Option C: DigitalOcean App Platform**
- Connect GitHub repository
- Configure build settings
- Set environment variables
- Deploy

### Environment Variables
Create `.env` file with:
```
DB_HOST=your-db-host
DB_PORT=5432
DB_USERNAME=your-username
DB_PASSWORD=your-password
DB_NAME=familytask
JWT_SECRET=your-secret-key
PORT=3001
FRONTEND_URL=https://your-frontend-url.com
```

## 4. iOS App Deployment

### Development Setup
1. Open `ios-app/FamilyTask.xcodeproj` in Xcode
2. Select your development team
3. Build and run on simulator or device

### App Store Deployment
1. **Prepare for Release:**
   - Update version number in Xcode
   - Configure App Store Connect
   - Prepare screenshots and metadata

2. **Archive:**
   - Product → Archive in Xcode
   - Validate and upload to App Store Connect

3. **Submit for Review:**
   - Complete App Store listing
   - Submit for review
   - Wait for approval

### TestFlight Beta
1. Upload build to App Store Connect
2. Add internal/external testers
3. Distribute via TestFlight

## 5. Android App Deployment

### Development Setup
1. Open project in Android Studio
2. Sync Gradle files
3. Run on emulator or device

### Google Play Deployment
1. **Prepare Release Build:**
   ```bash
   cd android-app
   ./gradlew assembleRelease
   ```

2. **Generate Signed Bundle:**
   - Build → Generate Signed Bundle / APK
   - Create keystore if needed
   - Generate AAB (Android App Bundle)

3. **Upload to Play Console:**
   - Create app in Google Play Console
   - Upload AAB file
   - Complete store listing
   - Submit for review

### Internal Testing
1. Upload APK/AAB to Play Console
2. Create internal testing track
3. Add testers
4. Distribute test version

## 6. Database Setup

### PostgreSQL Setup
```bash
# Create database
createdb familytask

# Run migrations (when implemented)
cd backend
npm run migration:run
```

### AWS RDS Setup
1. Create PostgreSQL RDS instance
2. Configure security groups
3. Update backend `.env` with RDS endpoint
4. Run migrations

## 7. CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm install && npm run build
      - run: # Deploy to your hosting service
```

## 8. Monitoring & Analytics

### Backend Monitoring
- Set up error tracking (Sentry)
- Configure logging (Winston, Pino)
- Set up health checks

### Mobile App Analytics
- Firebase Analytics (iOS & Android)
- App Store Connect Analytics
- Google Play Console Analytics

## 9. Security Checklist

- [ ] Use HTTPS for all endpoints
- [ ] Secure JWT secrets
- [ ] Enable CORS properly
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Set up database backups
- [ ] Configure firewall rules
- [ ] Enable SSL/TLS certificates
- [ ] Regular security updates

## 10. Post-Deployment

1. **Testing:**
   - Test all API endpoints
   - Test mobile apps on real devices
   - Test dashboard functionality
   - Test subscription flows

2. **Monitoring:**
   - Set up uptime monitoring
   - Configure alerts
   - Monitor error rates
   - Track performance metrics

3. **Documentation:**
   - Update API documentation
   - Create user guides
   - Document deployment process

## Support

For deployment issues, refer to:
- Backend: `backend/README.md`
- Dashboard: `dashboard/README.md`
- iOS: `ios-app/README.md`
- Android: `android-app/README.md`

