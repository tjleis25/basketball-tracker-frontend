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
- Prettier

## Architecture

The frontend follows a component-based architecture with a
dedicated custom hook for player management and an API service
layer for communication with a Kotlin and Spring Boot REST API.

```text
                      App.tsx
                         |
          +--------------+--------------+
          |                             |
     UI Components                 usePlayers Hook
          |                             |
    CreatePlayerForm              API Service Layer
    PlayerList                          ↕
      └── PlayerCard              Spring Boot REST API
                                        ↕
                                    PostgreSQL
```

### Component Responsibilities

| Component / Module   | Responsibility                                                                  |
| -------------------- | ------------------------------------------------------------------------------- |
| App.tsx              | Component composition and prop distribution                                     |
| CreatePlayerForm.tsx | Player creation form and submission UI                                          |
| PlayerList.tsx       | Player collection rendering and dashboard feedback                              |
| PlayerCard.tsx       | Individual player display, editing, and deletion UI                             |
| usePlayers.ts        | Player state management, CRUD operations, lifecycle effects, and error handling |
| playerServices.ts    | HTTP requests and backend communication                                         |
| Player.ts            | Type-safe player data model                                                     |

### Architectural Highlights

- Reusable React components
- Strongly typed component interfaces
- Type-safe data models
- Custom hooks for stateful logic
- Encapsulation of player management operations
- Dedicated API service layer
- Controlled form inputs
- Asynchronous API communication
- Immutable state updates
- Separation of UI rendering, state management, and API communication
- Loading and error state management
- Consistent code formatting with Prettier

## Implemented Features

- Player management dashboard
- Create new players
- Retrieve existing players
- Edit player information
- Cancel editing without saving changes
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
├── components/
│   ├── CreatePlayerForm.tsx
│   ├── PlayerCard.tsx
│   └── PlayerList.tsx
├── hooks/
│   └── usePlayers.ts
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

The frontend uses environment-specific API configuration
through Vite environment variables.

The default local API base URL is:

```text
http://localhost:8080/api
```

Player management requests are sent to:

```text
http://localhost:8080/api/players
```

The backend must be running for player management functionality
to operate.

## Getting Started

- [x] Configure environment-specific API URLs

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

The backend CORS configuration must allow the preview server's
origin for API requests to succeed.

## Validation and Testing

The application has been manually validated against the Spring
Boot backend, including:

- Player creation, retrieval, editing, and deletion
- Data persistence after page refresh
- API error handling
- Player deletion confirmation
- Browser regression testing following component extraction
- Browser regression testing following custom hook extraction
- Successful TypeScript compilation and production builds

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
- [x] Extract reusable React components
- [x] Introduce custom hooks
- [x] Introduce Prettier for code formatting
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
establishes a modular frontend architecture with reusable
components, encapsulated player management logic, and a
dedicated API service layer.

This foundation supports the continued development of a larger
basketball performance tracking platform.
