# ToolMate

Neighbourhood tool-sharing API for lending and borrowing household tools between verified residents.

**Course:** 603490 — Software Quality Management
**Project:** SQA Project, Group 4

## Features and Ownership

| Feature | Endpoints | Owner |
|---|---|---|
| F1 — Resident Verification | `POST /api/users/register`, `POST /api/users/:id/verify` | Malik Sari |
| F2 — Tool Listing | `POST /api/tools`, `PUT /api/tools/:id`, `DELETE /api/tools/:id` | Wesam Al Naimat |
| F3 — Tool Search | `GET /api/tools?q=&category=`, `GET /api/tools/:id` | Abdullah Ismail |
| F4 — Booking | `POST /api/bookings`, `GET /api/bookings/:id`, `POST /api/bookings/:id/approve`, `POST /api/bookings/:id/reject` | Abdullah Ismail |
| F5 — PIN Handover | `POST /api/bookings/:id/handover` | Malik Sari |
| F6 — Tool Return | `POST /api/bookings/:id/return` | Wesam Al Naimat |

## Prerequisites

- Node.js and npm.
- MongoDB running locally or accessible through a connection URL.

## Installation

Clone the repository and install dependencies:

```bash
npm ci
```

## Running the API

The API requires a MongoDB connection configured through the `MONGO_URL` environment variable.

**Windows PowerShell:**

```powershell
$env:MONGO_URL="mongodb://localhost:27017"
npm start
```

**Linux / macOS (Bash):**

```bash
MONGO_URL=mongodb://localhost:27017 npm start
```

## Testing and Code Quality

Run ESLint:

```bash
npm run lint
```

Run the complete Jest test suite with coverage:

```bash
npm run test:ci
```

The project uses **Jest** for automated testing and **Supertest** for HTTP endpoint testing.

The configured minimum line coverage threshold is **80%**.

## Phase 2 — Individual Quality Engineering

Phase 2 is an individual implementation task. Each team member maintains a separate GitHub repository based on the verified Phase 1 source baseline.

### Source Baseline

The Phase 1 source baseline used for this implementation is commit:

`b4083c7`

This commit belongs to the reference repository. Its source was imported into the individual repository while preserving the individual repository's Git history.

### Quality Toolchain Requirements

The individual Phase 2 implementation addresses the following quality engineering requirements:

- **Containerization:** Dockerfile and Docker Compose.
- **Continuous Integration:** GitHub Actions workflows for automated build and test execution.
- **Static Analysis:** SonarQube configuration and quality gate.
- **Code Ownership:** CODEOWNERS and repository review rules.
- **Collaboration:** Pull request and issue templates.
- **Dependency Security:** Dependency review and vulnerability monitoring.
- **Container Security:** Trivy image scanning.
- **Automated Testing:** Jest test execution and coverage reporting.

### Commit Convention

Commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.