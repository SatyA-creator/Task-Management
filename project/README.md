# TaskFlow - Task Management & Team Collaboration Platform

A modern, full-stack task management application built with Next.js 14, TypeScript, and PostgreSQL. This enterprise-level application demonstrates advanced web development skills with authentication, real-time collaboration, and comprehensive task management features.

## 🚀 Features

### Authentication & Security
- JWT-based authentication with secure token handling
- Password hashing using bcrypt
- Role-based access control (Admin, Team Lead, Member)
- Protected routes with automatic redirection
- Token expiration and refresh handling

### Task Management
- Complete CRUD operations for tasks
- Task prioritization (Low, Medium, High)
- Status tracking (To Do, In Progress, Done)
- Due date management with overdue detection
- Task assignment to team members
- Category/label organization

### Collaboration Features
- Real-time commenting system
- Task assignment and reassignment
- Activity tracking and audit logs
- Team member management
- File attachment support (planned)

### Dashboard & Analytics
- Interactive dashboard with key metrics
- Task distribution charts (priority/status)
- Completion rate tracking
- Recent activity feed
- Quick task creation

### User Experience
- Responsive design (mobile, tablet, desktop)
- Dark/light theme support (planned)
- Loading states and skeleton screens
- Error boundaries and graceful error handling
- Toast notifications for user feedback
- Accessible design with ARIA labels

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI component library
- **Lucide React** - Icon library
- **TanStack Query** - Server state management
- **React Hook Form** - Form handling and validation
- **Recharts** - Chart and data visualization

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **SQLite** - Lightweight database for development
- **PostgreSQL** - Production database (Supabase recommended)
- **Prisma** - Type-safe database ORM
- **JWT** - JSON Web Token for authentication
- **bcrypt** - Password hashing

### Development Tools
- **TypeScript** - Static type checking
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks (planned)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── tasks/         # Task management endpoints
│   │   ├── users/         # User management endpoints
│   │   └── dashboard/     # Dashboard data endpoints
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── dashboard/         # Dashboard page
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard-specific components
│   ├── layout/            # Layout components
│   ├── providers/         # Context providers
│   └── ui/                # shadcn/ui components
├── lib/                   # Utility functions and configurations
│   ├── api.ts             # API client setup
│   ├── auth.ts            # Authentication utilities
│   ├── db.ts              # Prisma database connection
│   └── utils.ts           # General utilities
├── prisma/                # Prisma ORM files
│   ├── schema.prisma      # Database schema
│   └── migrations/        # Database migrations
├── types/                 # TypeScript type definitions
├── hooks/                 # Custom React hooks
└── middleware/            # API middleware functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   The app is configured for SQLite by default for easy development. Update `.env.local`:
   ```env
   # Database URL for Prisma - Using SQLite for local development
   DATABASE_URL="file:./prisma/dev.db"
   
   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Create and populate database
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### 🧪 Test Credentials

The app comes with pre-created test users for easy testing:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| **Admin** | `admin@example.com` | `admin123` | Full system access |
| **Team Lead** | `lead@example.com` | `lead123` | Team management access |
| **Member** | `member1@example.com` | `member123` | Basic member access |
| **Test User** | `test@example.com` | `password123` | General testing |

You can also register new users through the registration page or API.

## 🎯 Usage

### First Time Setup

1. **Register a new account** at `/register`
2. **Login** with your credentials
3. **Create your first task** from the dashboard
4. **Explore the features** - task management, team collaboration, and analytics

## 📚 API Documentation

### Interactive Documentation
- **Swagger UI**: Visit `/api-docs` when running the development server for interactive API documentation
- **Postman Collection**: Import `docs/TaskFlow-API.postman_collection.json` for complete API testing
- **OpenAPI Specification**: Available at `docs/openapi.yaml` and `public/docs/openapi.json`

### Quick Start with Postman
1. Import the Postman collection from `docs/TaskFlow-API.postman_collection.json`
2. Set the base URL variable to `http://localhost:3001` (or your deployment URL)
3. Run the "Register User" request to create an account
4. Run the "Login User" request to get an authentication token
5. The token will be automatically set for subsequent requests

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "Member"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt-token-here",
  "user": {
    "_id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Member"
  }
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

#### GET /api/auth/me
Get current user information (requires authentication).

### Task Endpoints

#### GET /api/tasks
Get all tasks with optional filtering.

**Query Parameters:**
- `status` - Filter by task status
- `priority` - Filter by priority level
- `assignedTo` - Filter by assigned user
- `search` - Search in title/description

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the project",
  "priority": "High",
  "dueDate": "2024-01-15T00:00:00.000Z",
  "assignedTo": "user-id-here",
  "category": "Documentation"
}
```

#### PUT /api/tasks/:id
Update an existing task.

#### DELETE /api/tasks/:id
Delete a task.

#### POST /api/tasks/:id/comments
Add a comment to a task.

### Dashboard Endpoints

#### GET /api/dashboard/stats
Get dashboard statistics and metrics.

#### GET /api/activities
Get recent activity feed.

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- Unit tests for utility functions
- API endpoint testing
- Component rendering tests
- Authentication flow tests

## 🚀 Deployment

### Environment Setup
1. Set up production environment variables
2. Configure PostgreSQL production instance (Supabase recommended)
3. Set up proper JWT secrets
4. Configure CORS settings

### Build Process
```bash
# Create production build
npm run build

# Start production server
npm start
```

### Deployment Platforms
- **Vercel** - Recommended for Next.js applications
- **Netlify** - Alternative static hosting
- **AWS/Google Cloud** - For scalable cloud deployment
- **Docker** - Containerized deployment

## 🔐 Security Considerations

- JWT tokens are stored in localStorage (consider httpOnly cookies for production)
- Passwords are hashed using bcrypt with salt rounds
- Input validation on all API endpoints
- Rate limiting implemented (ready for production enhancement)
- CORS configured for security
- Environment variables for sensitive data

## 🎯 Future Enhancements

### Phase 1
- [ ] Real-time updates with WebSockets
- [ ] File upload and attachment system
- [ ] Advanced search and filtering
- [ ] Task templates and recurring tasks

### Phase 2
- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Time tracking features

### Phase 3
- [ ] Advanced analytics and reporting
- [ ] Custom workflows
- [ ] API webhooks
- [ ] Third-party integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@taskflow.com
- Documentation: [docs.taskflow.com](https://docs.taskflow.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [PostgreSQL](https://www.postgresql.org/) - Database
- [Prisma](https://www.prisma.io/) - Database ORM
- [Supabase](https://supabase.com/) - Database hosting
- [Vercel](https://vercel.com/) - Deployment platform

---

Built with ❤️ by [Your Name] - Demonstrating enterprise-level full-stack development skills.