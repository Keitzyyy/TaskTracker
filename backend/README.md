# Task Manager API

A simple and powerful Task Manager API built with Express.js, MongoDB, and JWT authentication.

## Features

- **User Authentication**: Register, login, and JWT-based authentication
- **Task Management**: Full CRUD operations for tasks
- **Task Status**: Support for pending, in-progress, and completed statuses
- **Task Priority**: Low, medium, and high priority levels
- **Due Dates**: Optional due dates with overdue detection
- **Search & Filtering**: Search tasks by keyword and filter by status/priority
- **Task Statistics**: Overview of task counts and overdue tasks
- **User Isolation**: Each user can only access their own tasks

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Mongoose schema validation
- **Logging**: Morgan HTTP request logger
- **CORS**: Cross-Origin Resource Sharing support

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User model with password hashing
│   └── Task.js              # Task model with validation
├── routes/
│   ├── auth.js              # Authentication routes
│   └── tasks.js             # Task management routes
├── .env                     # Environment variables
├── package.json             # Dependencies and scripts
├── server.js                # Main server file
└── README.md                # This file
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3001
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Tasks

- `POST /api/tasks` - Create a new task (protected)
- `GET /api/tasks` - Get all tasks with optional filtering (protected)
- `GET /api/tasks/:id` - Get a specific task (protected)
- `PUT /api/tasks/:id` - Update a task (protected)
- `DELETE /api/tasks/:id` - Delete a task (protected)
- `GET /api/tasks/stats/overview` - Get task statistics (protected)

### Health Check

- `GET /api/health` - API health status

## API Usage Examples

### User Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Task
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Complete project",
    "description": "Finish the task manager API",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }'
```

### Get Tasks with Filtering
```bash
# Get all tasks
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:3001/api/tasks

# Filter by status
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  "http://localhost:3001/api/tasks?status=pending"

# Search by keyword
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  "http://localhost:3001/api/tasks?search=project"

# Filter by priority
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  "http://localhost:3001/api/tasks?priority=high"
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `3001` |
| `JWT_SECRET` | Secret key for JWT signing | Required |
| `NODE_ENV` | Environment (development/production) | `development` |
| `MONGODB_URI` | MongoDB connection string | Required |

## Database Models

### User Model
- `username`: String (3-30 chars, required)
- `email`: String (unique, required, validated)
- `password`: String (min 6 chars, hashed)
- `timestamps`: Created/updated timestamps

### Task Model
- `title`: String (max 100 chars, required)
- `description`: String (max 500 chars, required)
- `status`: Enum (pending, in-progress, completed)
- `priority`: Enum (low, medium, high)
- `dueDate`: Date (optional, future validation)
- `user`: ObjectId reference to User
- `timestamps`: Created/updated timestamps
- `isOverdue`: Virtual field for overdue detection

## Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **User Isolation**: Users can only access their own data
- **Input Validation**: Mongoose schema validation
- **CORS Protection**: Configurable cross-origin requests

## Development

### Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (placeholder)

### Auto-restart
The development server automatically restarts when files change using nodemon.

## Production Considerations

1. **Environment Variables**: Use strong, unique JWT secrets
2. **Database**: Use production MongoDB instance
3. **HTTPS**: Enable HTTPS in production
4. **Rate Limiting**: Implement API rate limiting
5. **Logging**: Use production logging solutions
6. **Monitoring**: Add health checks and monitoring
7. **Security Headers**: Implement security headers middleware

## Error Handling

The API includes comprehensive error handling:
- Validation errors with descriptive messages
- Authentication errors for protected routes
- Database connection errors
- Global error handler for unexpected errors
- Proper HTTP status codes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
