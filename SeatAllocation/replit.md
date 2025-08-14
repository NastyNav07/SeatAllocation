# OCC Seating Allocation Dashboard

## Overview

This is a full-stack web application that creates a pixel-perfect replica of a KPI dashboard interface specifically designed for OCC (Operations Control Center) Seating Allocation management. The application features a three-panel layout with a navigation sidebar, main dashboard table for seating metrics, and an AI chatbot panel branded as "Agent Q" for seating-related queries.

The application provides real-time monitoring and management of seating allocation metrics including seat utilization, occupancy rates, department allocations, and cost variance tracking. It enables facility managers and operations teams to monitor and optimize workspace allocation efficiently.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: TailwindCSS with custom CSS variables for precise design matching
- **UI Components**: Shadcn/UI component library for consistent, accessible interface elements
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture  
- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Data Storage**: In-memory storage implementation (MemStorage class) with PostgreSQL schema definitions
- **API Design**: RESTful endpoints for seating metrics and chat message management
- **Development Server**: Integrated Vite middleware for seamless full-stack development

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Drizzle ORM for production-ready data persistence
- **Development Storage**: In-memory storage for rapid development and testing
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts` with Zod validation
- **Migrations**: Drizzle Kit for database schema migrations and updates

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage (prepared for future auth implementation)
- **Security**: Basic Express middleware for request parsing and error handling

### Key Design Patterns
- **Component Architecture**: Modular React components with clear separation of concerns
- **Data Flow**: Unidirectional data flow using React Query for server state and React hooks for local state
- **Type Safety**: End-to-end TypeScript with shared type definitions between frontend and backend
- **Responsive Design**: Mobile-first approach with TailwindCSS responsive utilities
- **Error Handling**: Centralized error handling with toast notifications and graceful fallbacks

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React Query for state management, React Hook Form for form handling
- **Database**: Neon Database serverless PostgreSQL with Drizzle ORM
- **UI Framework**: Radix UI primitives with Shadcn/UI for accessible component library
- **Development Tools**: Vite for build tooling, TypeScript for type safety

### Third-Party Services
- **Font Provider**: Google Fonts for Inter font family and additional typography options
- **Image Services**: Unsplash for placeholder avatar images in target audience components
- **Development**: Replit integration for cloud development environment

### Build and Deployment
- **Bundling**: Vite for frontend, esbuild for backend bundling
- **Package Management**: npm with lockfile for dependency consistency
- **Environment**: Node.js with ES modules for modern JavaScript features
- **CSS Processing**: PostCSS with TailwindCSS and Autoprefixer

### Monitoring and Development
- **Error Tracking**: Runtime error overlay for development debugging
- **Code Quality**: TypeScript strict mode for compile-time error detection
- **Hot Reload**: Vite HMR for instant development feedback
- **Path Resolution**: Custom path aliases for clean import statements