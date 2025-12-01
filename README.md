# STEAM AI Trading - User Registration API

## US-001: User Registration Implementation

### Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment**
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your credentials
nano .env
```

3. **Setup Database**
```bash
# Make sure PostgreSQL is running
# Create database
createdb steam_trading

# Run migration
npm run db:migrate
```

4. **Start Server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

### API Endpoints

#### Register User
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "username": "trader123"
}
```

#### Verify Email
```bash
GET /api/v1/auth/verify-email?token=YOUR_TOKEN
```

#### Health Check
```bash
GET /health
```

### Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

### Project Structure

```
steam-ai-trading-backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── validators/      # Input validation
│   ├── services/        # Business logic
│   ├── middleware/      # Custom middleware
│   ├── db/             # Database connection
│   └── app.js          # Main application
├── scripts/            # Database scripts
├── tests/             # Test files
├── .env               # Environment variables
├── .env.example       # Environment template
└── package.json       # Dependencies

```

### Environment Variables

See `.env.example` for all required environment variables.

Key variables:
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` - Database config
- `JWT_SECRET` - Secret for JWT tokens
- `SENDGRID_API_KEY` - SendGrid API key for emails
- `PORT` - Server port (default: 3000)

### Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%*?&#)

### Security Features

- bcrypt password hashing (cost factor 12)
- JWT token-based authentication
- Rate limiting (100 requests per 15 minutes)
- Helmet.js security headers
- CORS protection
- Email verification required
- SQL injection prevention

### Next Steps

After implementing US-001:
1. US-002: Email Verification (partially done)
2. US-003: User Login
3. US-004: Steam Account Linking

### Support

For issues or questions, contact the development team.
