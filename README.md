# TVET Registration API

A RESTful API for Technical and Vocational Education Training (TVET) registration system built with Express.js, SQL Server, and Knex.js.

## Technology Stack

- **Framework**: Express.js
- **Database**: SQL Server
- **ORM**: Knex.js
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Documentation**: Swagger/OpenAPI
- **Security**: Helmet, CORS, Rate Limiting
- **File Upload**: Cloudinary
- **Email**: Nodemailer

## Prerequisites

- Node.js (v16 or higher)
- SQL Server
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd neet-backend-express
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
# Database Configuration
DB_SERVER=localhost
DB_NAME=tvet_db
DB_USER=sa
DB_PASSWORD=your_password
DB_PORT=1433

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000
NODE_ENV=development
```

5. Run database migrations:
```bash
npm run migrate:latest
```

6. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Documentation

Once the server is running, you can access the API documentation at:
- **Swagger UI**: http://localhost:3000/api-docs
- **Credentials**: jobseeker / hustle#

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/status` - Update user status

### Applications
- `POST /api/applications` - Create new application
- `GET /api/applications` - Get all applications (Admin only)
- `GET /api/applications/:id` - Get application by ID (Admin only)
- `PATCH /api/applications/:id/status` - Update application status (Admin only)

## Database Schema

### Users Table
- `id` - Primary key
- `email` - Unique email address
- `password` - Hashed password
- `firstName` - User's first name
- `lastName` - User's last name
- `phone` - Phone number (optional)
- `avatar` - Profile picture URL (optional)
- `role` - User role (ADMIN, NORMAL)
- `isActive` - Account status

### Applications Table
- `id` - Primary key
- `registrationType` - Type of registration (KWIGA_IMYUGA, GUSHAKIRWA_AKAZI)
- `status` - Application status (PENDING, ACCEPTED, REJECTED, CANCELLED)
- Personal information fields
- Location fields (province, district, sector, cell, village)
- Education and skills fields

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run migrate:latest` - Run latest migrations
- `npm run migrate:rollback` - Rollback last migration
- `npm run migrate:make <name>` - Create new migration
- `npm test` - Run tests

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation with Joi
- SQL injection protection via Knex.js

## Error Handling

The API uses consistent error response format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional validation errors
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
