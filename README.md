# ToolMate

Neighbourhood tool-sharing API for lending and borrowing household tools between verified residents.

**Course:** 603490 — Software Quality Management  
**Project:** SQA Project, Group 4

## Features and ownership

| Feature | Main endpoints | Owner |
|---|---|---|
| F1 — Resident Verification | `POST /api/users/register`, `POST /api/users/:id/verify` | **Malek Sari** |
| F2 — Tool Listing | `POST /api/tools`, `PUT /api/tools/:id`, `DELETE /api/tools/:id` | Wesam Al Naimat |
| F3 — Tool Search | `GET /api/tools?q=&category=`, `GET /api/tools/:id` | Abdullah Ismail |
| F4 — Booking | `POST /api/bookings`, `GET /api/bookings/:id`, `POST /api/bookings/:id/approve`, `POST /api/bookings/:id/reject` | Abdullah Ismail |
| F5 — PIN Handover | `POST /api/bookings/:id/handover` | **Malek Sari** |
| F6 — Tool Return | `POST /api/bookings/:id/return` | Wesam Al Naimat |

## Prerequisites

- Node.js 22 or later and npm.
- Docker Desktop (recommended for running the complete local stack), or a MongoDB instance reachable by the API.

## Installation

Clone the repository and install dependencies:

```bash
npm ci
```

## Running the API locally

The API uses MongoDB. Set `MONGO_URL` before starting the server.

Windows PowerShell:

```powershell
$env:MONGO_URL="mongodb://localhost:27017"
npm start
```

Linux / macOS:

```bash
MONGO_URL=mongodb://localhost:27017 npm start
```

When running the application through Docker Compose, use the repository's `docker-compose.yml` and the safe local values described by `.env.example`. Do not commit the actual `.env` file.

## Testing and code quality

Run ESLint:

```bash
npm run lint
```

Run the Jest test suite with coverage:

```bash
npm run test:ci
```

The project uses Jest and Supertest for automated and HTTP-level tests. Coverage thresholds are configured in `jest.config.js`; the generated test report and the SonarQube-imported coverage value must be checked separately.

## Phase 2 — Individual Quality Engineering

Phase 2 is an individual implementation task. Each team member maintains a separate GitHub repository based on the verified Phase 1 source baseline.

The Phase 1 source baseline used for this implementation is commit `b4083c7` from the reference repository. Its source was imported into this individual repository while preserving the individual repository's Git history.

The Phase 2 quality toolchain includes:

- Dockerfile and Docker Compose containerization.
- GitHub Actions for automated build and test execution.
- SonarQube configuration and quality-gate analysis.
- CODEOWNERS, pull-request templates, and issue templates.
- Dependency security checks and vulnerability monitoring.
- Trivy container-image scanning.
- Jest test execution and coverage reporting.

Commit messages follow the Conventional Commits specification.

## Phase 2 documentation and evidence

The Phase 2 documentation is maintained under [`docs/`](docs/):

- [Documentation index](docs/phase2-docs-index.md)
- [Evidence index](docs/evidence-index.md)
- [Traceability matrix](docs/traceability-matrix.md)
- [Change request register](docs/change-request-register.md)
- [Final submission review](docs/final-submission-review.md)
- [Evidence screenshots folder](docs/evidence/)

Evidence entries describe what each screenshot must demonstrate. A result is considered evidenced only when the genuine screenshot or external record is present and supports the stated claim. In particular, a successful workflow does not imply that every conditional job ran, a merged pull request does not prove reviewer approval, and a configured coverage threshold does not prove that the measured coverage reached it.
