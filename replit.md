# StudyUp - AI-Powered Study Assistant

## Overview

StudyUp is a personalized study companion application that helps students optimize their learning through AI-driven features. The platform includes learning style assessments, personalized study plans, community Q&A, and AI-powered study assistance. Built as a full-stack web application, it features a React-based frontend with a gradient-rich mobile-first UI and an Express backend ready for database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- Vite as the build tool and development server for fast hot module replacement

**UI Component System**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library with Tailwind CSS styling
- Custom theme system with CSS variables for consistent design tokens
- Mobile-first responsive design with gradient backgrounds and smooth transitions

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Custom hooks for form validation using React Hook Form with Zod schemas
- Local component state with React hooks for UI interactions

**Page Structure**
The application follows a page-based routing structure:
- Authentication pages: SignIn and Register
- Quiz system: Multi-step learning style assessment with progress tracking
- Home pages: Homepage (quiz entry) and HomepageEstabraq (main dashboard)
- Notifications: Activity feed with subject-based filtering
- System Updates: Version change log display

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type-safe API development
- ESM module system for modern JavaScript features
- Custom middleware for request logging and error handling

**API Design Pattern**
- RESTful API endpoints prefixed with `/api`
- Routes registered through a centralized `registerRoutes` function
- Storage abstraction layer using the `IStorage` interface pattern

**Development Setup**
- Vite middleware integration for seamless frontend-backend development
- Hot module replacement in development mode
- Separate build processes for client and server code

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL via Neon serverless database
- Schema-first approach with TypeScript type inference
- Migration system using drizzle-kit with schema located in `shared/schema.ts`

**Current Schema**
- Users table with UUID primary keys, unique usernames, and password fields
- Zod validation schemas for type-safe data insertion
- Shared types between frontend and backend via the `@shared` alias

**Storage Abstraction**
- `IStorage` interface defines CRUD operations
- `MemStorage` implementation provides in-memory storage for development
- Designed for easy swapping to database-backed storage in production

### Authentication and Authorization

**Current Implementation**
- User registration and sign-in UI components built and styled
- User schema supports username/password authentication with bcrypt hashing
- Session-based authentication using Express sessions
- Session management with connect-pg-simple (PostgreSQL session store)
- Credential validation against file-stored user records (users.txt)

**Account Management**
- Delete Account functionality with password verification
  - Two-step confirmation process: password entry → final warning
  - Bcrypt password verification before deletion
  - Account removal from both in-memory Map and users.txt file
  - Session destruction and automatic redirect to sign-in after deletion
  - Error handling for incorrect password with user-friendly messaging

### Quiz System Architecture

**Data Model**
- `QuizQuestion` interface defines question structure with multiple choice options
- `QuizAnswer` interface tracks user responses by question ID
- Questions stored as static data, designed for future database migration

**User Flow**
- Progressive multi-step quiz with visual progress indicator
- Answer selection state management per question
- Completion routing to home dashboard
- Results intended for AI-based learning style analysis

## External Dependencies

### Database & ORM
- **Neon Serverless PostgreSQL**: Cloud-hosted serverless Postgres database
- **Drizzle ORM**: Type-safe SQL query builder and migration tool
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **Radix UI**: Comprehensive set of accessible, unstyled React components
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **class-variance-authority**: Component variant styling utility
- **Lucide React**: Icon library for consistent iconography

### State & Forms
- **TanStack Query**: Powerful data synchronization and caching library
- **React Hook Form**: Performant form validation library
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Validation resolver bridge for React Hook Form

### Development Tools
- **Vite**: Next-generation frontend build tool
- **TypeScript**: Static type checking for JavaScript
- **Replit Plugins**: Development environment enhancements (cartographer, dev banner, runtime error overlay)

### Additional Libraries
- **canvas-confetti**: Celebration animations (likely for quiz completion)
- **date-fns**: Modern date manipulation library
- **wouter**: Minimalist routing for React applications
- **nanoid**: Compact unique ID generator