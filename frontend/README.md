# ERP Frontend - Next.js Application

The frontend application for the ERP User & Role Management system built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Authentication UI**: Login form with form validation
- **Role-Based Dashboard**: Different views for Admin, Manager, and Employee roles
- **User Management Interface**: Table view with CRUD operations
- **Profile Management**: User profile view and edit functionality
- **Responsive Design**: Mobile-friendly interface
- **State Management**: Zustand for client-side state management

## Project Structure

```
frontend/
├── app/                    # Next.js 13 App Router
│   ├── dashboard/         # Dashboard pages
│   ├── login/            # Login page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── layout/           # Layout components
│   ├── ui/               # UI components
│   └── users/            # User management components
├── lib/                   # Utilities and services
│   ├── api.ts            # API service
│   ├── auth.ts           # Authentication service
│   └── types.ts          # TypeScript types
├── store/                 # Zustand stores
│   ├── auth.ts           # Authentication state
│   ├── users.ts          # User management state
│   └── ui.ts             # UI state
└── middleware.ts          # Next.js middleware
```

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment file:
   ```bash
   cp .env.local.example .env.local
   ```

3. Update the API URL in `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

### Development

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## Key Components

### Authentication
- `components/auth/login-form.tsx` - Login form with validation
- `lib/auth.ts` - Authentication service
- `store/auth.ts` - Authentication state management

### User Management
- `components/users/user-table.tsx` - User list with role-based filtering
- `components/users/user-form.tsx` - User creation/editing form
- `store/users.ts` - User management state

### Layout
- `components/layout/header.tsx` - Top navigation bar
- `components/layout/sidebar.tsx` - Side navigation menu
- `app/dashboard/layout.tsx` - Dashboard layout wrapper

## Role-Based Features

### Admin Dashboard
- View all users
- Create new users
- Edit any user
- Delete users
- Access to user management page

### Manager Dashboard
- View employees only
- Edit employee profiles
- Cannot access admin users
- Limited user management

### Employee Dashboard
- View own profile only
- Edit own profile
- No access to other users

## API Integration

The frontend communicates with the Django backend through:
- JWT token authentication
- RESTful API endpoints
- Automatic token refresh
- Error handling and validation

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Theme support (if needed)
- **Component Library**: Custom UI components

## State Management

- **Zustand**: Lightweight state management
- **Persistent Storage**: Authentication state persisted in localStorage
- **Type Safety**: Full TypeScript support

## Environment Variables

- `NEXT_PUBLIC_API_URL`: Backend API base URL

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint
