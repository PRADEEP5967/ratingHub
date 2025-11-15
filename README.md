# Store Rating Application

A full-stack web application for managing store ratings with role-based access control for Admins, Owners, and Users.

## 🏗️ Architecture Overview

### Backend
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based authentication with role-based access control
- **Validation**: Zod schema validation for all endpoints
- **API Documentation**: RESTful API design

### Frontend
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with Shadcn UI components
- **State Management**: Zustand for global state
- **Animations**: Framer Motion for smooth UI transitions
- **Forms**: React Hook Form with Zod validation

### Database
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Relationships**: Users, Stores, Ratings with proper foreign key constraints

## 🚀 Features

### Authentication & Authorization
- ✅ User registration and login
- ✅ JWT token-based authentication
- ✅ Role-based access control (Admin, Owner, User)
- ✅ Password update functionality
- ✅ Protected routes based on user roles

### Admin Dashboard
- 📊 Dashboard with statistics overview
- 👥 User management (CRUD operations)
- 🏪 Store management (CRUD operations)
- 🔍 Search and pagination for all entities
- 📈 System-wide analytics

### Owner Dashboard
- 🏪 Store management (create, view, delete)
- ⭐ View ratings for owned stores
- 👤 View users who rated stores
- 📊 View average ratings for stores
- 📈 Performance analytics

### User Dashboard
- 🏪 Browse and search stores
- ⭐ Rate stores
- 📋 View personal ratings
- 🔍 Search functionality
- 📝 Update profile information

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Express.js | Web framework |
| TypeScript | Type safety |
| Prisma | Database ORM |
| PostgreSQL | Database |
| JWT | Authentication |
| Zod | Validation |
| Bcrypt | Password hashing |

### Frontend
| Technology | Purpose |
|------------|---------|
| Next.js | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Shadcn UI | UI components |
| Framer Motion | Animations |
| Zustand | State management |
| React Hook Form | Form handling |
| Axios | HTTP client |

### Database
| Component | Purpose |
|-----------|---------|
| PostgreSQL | Primary database |
| Prisma | Database schema management |
| UUID | Primary key generation |

## 📁 Project Structure

```
Full Stack Assignment/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Authentication & validation
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   └── prisma/          # Database schema & client
│   ├── prisma/              # Prisma schema & migrations
│   └── tests/               # API tests
├── frontend/
│   ├── src/
│   │   ├── api/             # API clients
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Next.js pages
│   │   ├── store/           # Zustand stores
│   │   └── styles/          # Global styles
│   └── public/              # Static assets
└── README.md
```

## 🔄 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/update-password` - Update password
- `GET /api/auth/me` - Get current user info

### Admin Routes
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - List users
- `POST /api/admin/users` - Create user
- `GET /api/admin/users/:id` - Get user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/stores` - List stores
- `POST /api/admin/stores` - Create store
- `GET /api/admin/stores/:id` - Get store
- `DELETE /api/admin/stores/:id` - Delete store

### User Routes
- `GET /api/user/stores` - List stores
- `GET /api/user/stores/:id` - Get store
- `GET /api/user/stores/:storeId/ratings` - Get store ratings
- `GET /api/user/ratings` - Get user ratings
- `POST /api/user/ratings` - Submit rating
- `PUT /api/user/ratings/:storeId` - Update rating

### Owner Routes
- `GET /api/owner/stores` - List owned stores
- `POST /api/owner/stores` - Create store
- `DELETE /api/owner/stores/:id` - Delete store
- `GET /api/owner/raters` - View raters
- `GET /api/owner/average-rating` - View average ratings

## 🎨 UI/UX Features

### Modern Design Elements
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Gradient Text**: Colorful gradient headings
- **Animated Backgrounds**: Floating blob animations
- **Smooth Transitions**: Framer Motion animations
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Automatic dark/light theme switching

### Role-Based Themes
- **Admin**: Blue/Purple gradient theme
- **Owner**: Green/Teal gradient theme
- **User**: Indigo/Pink gradient theme

## 🔐 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation with Zod
- Protected routes
- CORS configuration
- Rate limiting (implemented in middleware)

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop browsers
- Tablet devices
- Mobile phones

## 🚀 Deployment

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🧪 Testing

### Backend Testing
- Unit tests for controllers
- Integration tests for routes
- API endpoint validation

### Frontend Testing
- Component tests
- End-to-end tests
- User flow validation

## 📈 Performance Optimizations

- Database indexing for faster queries
- Pagination for large datasets
- Caching strategies
- Code splitting
- Image optimization
- Bundle optimization

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js for the amazing React framework
- Prisma for the excellent ORM
- Tailwind CSS for the utility-first CSS framework
- Shadcn UI for beautiful components
- All the open-source libraries that made this project possible