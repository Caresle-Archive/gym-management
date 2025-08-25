# Gym Management

Simple gym management app for owners of gyms.

Manage subscriptions, clients, invoices, equipment, etc..

## Table of Contents

- [Features](#features)
- [Getting Started](#getting-started)
  - [Development](#dev-environment)

# Features

Here is a list of features that are currently available:

- Manage Equipment
- Manage Subscriptions
- Manage Memberships
- Manage Clients

## Getting Started

The project is based on Next.js using TypeScript, Tailwind CSS and HeroUI, using clean architecture
principles.

### Dev environment

For the dev environment you need to have the next:

- Node.js
- pnpm (or npm)
- Docker

1. Copy `.env.example` to `.env` and fill in the values.
2. Run `docker compose up -d` to start the database.
3. Run `pnpm install` to install dependencies.
4. Run `pnpm dev` to start the development server.
5. Open [http://localhost:3000](http://localhost:3000) to view the app.
