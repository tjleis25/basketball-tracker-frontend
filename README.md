# Basketball Development Tracker — Frontend

## Overview

A React and TypeScript application designed to help basketball
players track skill development, monitor performance, and measure
progress over time.

The application is under active development, with an initial focus
on player management and a roadmap toward shooting analytics,
training sessions, and interactive performance dashboards.

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Fetch API
- npm

## Architecture

The frontend communicates with a Kotlin and Spring Boot REST API
through a dedicated API service layer.

```text
React User Interface
         ↕
React State Management
         ↕
API Service Layer
         ↕
Spring Boot REST API
         ↕
PostgreSQL
```

### Architectural Highlights

- Type-safe data models
- Dedicated API service layer
- React Hooks for state management
- Controlled form inputs
- Asynchronous API communication
- Immutable state updates
- Separation of API requests from UI logic
- Loading and error state management

## Implemented Features

- Player management dashboard
- Create new players
- Retrieve existing players
- Edit player information
- Delete players with confirmation
- Persistent data through backend integration
- Loading and error feedback
- Pending request state management
- Required field validation
- Dynamic UI updates following successful API requests

## Project Structure

```text
src/
├── assets/
├── services/
│   └── playerServices.ts
├── types/
│   └── Player.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Backend Integration

**Backend Repository:** [Basketball Development Tracker — Backend](https://github.com/tjleis25/basketball-tracker-backend)

The frontend communicates with a separate backend application
built using Kotlin, Spring Boot, and PostgreSQL.

The current local API endpoint is:

```text
http://localhost:8080/api/players
```

The backend must be running for player management functionality
to operate.

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm
- Git
- Running Basketball Development Tracker backend

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npm run dev
```

The application is available at:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Validation and Testing

The initial implementation has been manually validated against
the Spring Boot backend, including:

- Player creation, retrieval, editing, and deletion
- Data persistence after page refresh
- API error handling
- Player deletion confirmation
- Successful production build

Automated frontend testing is planned as part of ongoing
development.

## Development Roadmap

- [x] Initialize React and TypeScript application
- [x] Integrate Spring Boot REST API
- [x] Implement player management dashboard
- [x] Implement player CRUD operations
- [x] Implement loading and error states
- [x] Extract dedicated API service layer
- [x] Define TypeScript data models
- [ ] Extract reusable React components
- [ ] Introduce custom hooks
- [ ] Configure environment-specific API URLs
- [ ] Implement automated frontend tests
- [ ] Implement shooting session tracking
- [ ] Develop interactive performance dashboards
- [ ] Visualize historical shooting statistics
- [ ] Implement responsive UI design
- [ ] Integrate authentication and authorization
- [ ] Configure CI/CD pipelines
- [ ] Deploy application to production
- [ ] Develop a companion React Native mobile application

## Project Status

Actively under development. The current implementation
establishes the foundational frontend architecture and
player management experience for a larger basketball
performance tracking platform.
