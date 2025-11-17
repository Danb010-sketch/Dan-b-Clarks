# FamilyTask Backend API

Custom backend API built with NestJS, TypeScript, and PostgreSQL.

## Features

- User authentication and authorization (JWT)
- Task management
- Family management
- School deployment support
- Subscription management
- RESTful API design

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type safety
- **PostgreSQL** - Relational database
- **TypeORM** - ORM for database operations
- **JWT** - Authentication
- **Passport** - Authentication middleware
- **bcrypt** - Password hashing

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Set up PostgreSQL database:
```bash
# Create database
createdb familytask
```

4. Run migrations (when implemented):
```bash
npm run migration:run
```

5. Start development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/profile` - Get user profile (protected)

### Tasks
- `GET /tasks` - Get user tasks (protected)
- `POST /tasks` - Create task (protected)
- `PUT /tasks/:id` - Update task (protected)
- `DELETE /tasks/:id` - Delete task (protected)

### Families
- `GET /families` - Get family data (protected)
- `POST /families/members` - Add family member (protected)

### Schools
- `GET /schools` - Get schools (protected)
- `GET /schools/:id/analytics` - Get school analytics (protected)

### Subscriptions
- `GET /subscriptions` - Get user subscription (protected)
- `POST /subscriptions` - Create subscription (protected)

## Subscription Plans

- **Basic**: $5.50/month
- **Premium**: $12.50/month
- **Family Plus**: $22.50/month
- Duration options: 1, 3, 6, 12 months, or 10 years

## Database Schema

TODO: Add database schema documentation when entities are created.

## Deployment

1. Build the application:
```bash
npm run build
```

2. Set production environment variables

3. Run migrations

4. Start production server:
```bash
npm run start:prod
```

## License

Proprietary - All Rights Reserved

