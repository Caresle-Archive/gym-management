# Gym Management System

A comprehensive full-stack application for managing gym operations, built with modern web technologies and following clean architecture principles.

## 📋 Overview

The Gym Management System is a modular application designed to help gym owners efficiently manage their facilities. The project is structured as a monorepo with three main services:

### 🏗️ Project Structure

```
apps/
├── gym-app/          # Main Next.js application (Frontend + API)
├── socket-server/    # Real-time WebSocket server
└── cron-handler/     # Scheduled task automation service
```

### 🎯 Core Services

#### **1. Gym App** (`/apps/gym-app`)

The main web application built with Next.js 15, TypeScript, and Tailwind CSS.

**Key Features:**

- 👥 Client & membership management
- 💳 Subscription & invoice handling
- 🏋️ Equipment tracking & maintenance logs
- 🔒 Role-based access control (RBAC)
- 🌐 Multi-language support (i18n)
- 📊 Dashboard with analytics
- 🎨 Customizable invoice templates
- 📧 Email notifications (Mailpit integration)
- 🔐 JWT authentication with 2FA support

**Tech Stack:**

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS + HeroUI components
- **State Management:** Zustand
- **Database:** PostgreSQL
- **Authentication:** JWT with cookie-based sessions
- **Animations:** Framer Motion
- **Internationalization:** next-intl

#### **2. Socket Server** (`/apps/socket-server`)

Real-time WebSocket server for live updates and notifications.

**Features:**

- 🔴 Live subscription status updates
- 📢 Real-time notifications
- 🔒 Resource locking (prevent concurrent edits)
- 📊 Dashboard live data sync

**Tech Stack:**

- **Framework:** Socket.IO
- **Runtime:** Node.js

#### **3. Cron Handler** (`/apps/cron-handler`)

Automated task scheduler for background operations.

**Features:**

- ⏰ Automatic subscription expiration
- 🔄 Auto-renewal processing
- 📅 Scheduled maintenance reminders
- 🧹 Database cleanup tasks

**Tech Stack:**

- **Scheduler:** node-cron
- **Database:** PostgreSQL

## 🏛️ Architecture

The project follows **Clean Architecture** principles with clear separation of concerns:

```
gym-app/src/
├── app/                    # Next.js App Router (routes + pages)
├── application/            # Application layer (services, facades)
│   ├── client/            # Client-side API consumers
│   ├── serve/             # Server-side service instances
│   └── services/          # Business logic services
├── domain/                 # Domain layer (entities, interfaces)
│   ├── entities/          # Business entities/models
│   ├── repositories/      # Repository interfaces
│   └── validators/        # Zod schemas
├── infrastructure/         # Infrastructure layer (external services)
│   ├── repository/        # Repository implementations (PostgreSQL, API)
│   ├── queries/           # SQL queries
│   └── migrations/        # Database migrations
├── components/            # React components
├── hooks/                 # Custom React hooks
├── helpers/               # Utility functions
└── lib/                   # Third-party integrations
```

## 🔑 Key Features

### Authentication & Authorization

- JWT-based authentication with HTTP-only cookies
- Role-based access control (RBAC) with granular permissions
- Two-factor authentication (2FA) support with Google Authenticator
- Secure session management

### Database

- PostgreSQL with migrations
- Automated triggers for action logging
- Stored procedures for complex operations
- View-based data access patterns

### Real-time Features

- Live subscription updates via WebSockets
- Resource locking to prevent concurrent edits
- Real-time notifications

### Automation

- Automatic subscription expiration handling
- Auto-renewal processing
- Scheduled maintenance tasks

## 🛠️ Development

### Database Migrations

Migrations are located in `apps/gym-app/src/infrastructure/migrations/` and run automatically on database initialization.

### Testing Emails

The project uses Mailpit for local email testing. Access the web interface at http://localhost:8025 to view sent emails.

### Code Quality

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- Clean Architecture for maintainability

## 📦 Tech Stack Summary

| Category       | Technologies                                           |
| -------------- | ------------------------------------------------------ |
| **Frontend**   | Next.js 15, React 19, TypeScript, Tailwind CSS, HeroUI |
| **Backend**    | Next.js API Routes, PostgreSQL, JWT                    |
| **Real-time**  | Socket.IO                                              |
| **Automation** | node-cron                                              |
| **Database**   | PostgreSQL with migrations                             |
| **Email**      | Nodemailer + Mailpit                                   |
| **State**      | Zustand                                                |
| **Validation** | Zod                                                    |
| **i18n**       | next-intl                                              |
| **Animation**  | Framer Motion                                          |

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created by [Caresle](https://github.com/Caresle)
