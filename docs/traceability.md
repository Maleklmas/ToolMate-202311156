# ToolMate Phase 2 — Test Traceability Matrix

**Repository:** `Maleklmas/ToolMate-202311156`
**Student ID:** `202311156`
**Owner:** Malik Sari
**Branch:** `phase2/malik-f1-f5`
**Phase 1 Baseline:** `b4083c7`
**Last Updated:** 2026-12-17

## 1. Functional and Risk Traceability

| Objective / Risk                                 | Metric / Acceptance Criteria                                                                   | Test ID     | Test File                       | Enforcement                                                  | Evidence                            |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ----------- | ------------------------------- | ------------------------------------------------------------ | ----------------------------------- |
| QO-01 / QR-01 — Booking boundaries and conflicts | Valid booking periods are accepted; invalid periods and conflicting bookings are rejected.     | TC-01–TC-05 | `tests/f4-booking.test.js`      | Jest / Supertest                                             | Local test run; CI evidence pending |
| QO-02 / QR-02 — Public search privacy            | Public search responses must not expose residents' house numbers.                              | TC-06       | `tests/f3-search.test.js`       | Jest / Supertest                                             | Local test run; CI evidence pending |
| QO-03 / QR-05 — PIN handover security            | Handover is locked after three incorrect PIN attempts; a correct PIN must not bypass the lock. | TC-07       | `tests/f5-handover.test.js`     | Atomic database updates; Jest / Supertest                    | Local test run; CI evidence pending |
| QO-04 — Search performance                       | P95 search latency must not exceed 500 ms with 200 listings.                                   | TC-09       | `tests/f3-search.test.js`       | Jest performance test                                        | Local test run; CI evidence pending |
| QR-03 — Resident verification                    | Unverified residents receive HTTP 403 when accessing protected operations.                     | TC-08       | `tests/f1-verification.test.js` | Authentication and verification middleware; Jest / Supertest | Local test run; CI evidence pending |
| QO-06 — Listing validation                       | Invalid tool listings are rejected with HTTP 400.                                              | TC-10       | `tests/f2-listing.test.js`      | Jest / Supertest                                             | Local test run; CI evidence pending |
| QO-07 — Return inspection                        | Valid returns are recorded; damaged returns require an inspection note.                        | TC-11       | `tests/f6-return.test.js`       | Jest / Supertest                                             | Local test run; CI evidence pending |

**TC-08 scope:** The test checks representative protected operations in F2 Listing, F4 Booking, F5 Handover and F6 Return. Public F3 GET search remains accessible without resident verification, consistent with its public-search requirement.

## 2. Cross-Project Quality Objectives and Risks

| Objective / Risk                   | Metric / Target                                                                                         | Enforcement Tool                     | Evidence                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------- |
| QO-05 / QR-04 — Code quality       | Line coverage ≥ 80%; code duplication ≤ 3%; Maintainability A; Reliability A; complexity ≤ 10.          | Jest, SonarQube, ESLint              | Local coverage and lint results available; SonarQube evidence pending |
| QR-06 — Dependency security        | No new high or critical dependency vulnerabilities.                                                     | GitHub Dependency Review, Dependabot | Pending                                                               |
| QO-08 / QR-07 — Container security | Container health checks pass; zero fixable critical vulnerabilities.                                    | Docker Compose, Trivy                | Pending                                                               |
| QR-08 — Repository protection      | Direct pushes to protected branches are prevented; pull requests require at least one approving review. | GitHub branch protection, CODEOWNERS | Pending                                                               |
| QR-09 — Secret protection          | No secrets committed to the repository.                                                                 | GitHub secret scanning, `.gitignore` | Pending                                                               |
| QR-10 — Injection security         | No unresolved injection vulnerabilities.                                                                | Input validation, SonarQube          | Pending                                                               |

## 3. Latest Local Test Execution Results

The following results were obtained after the F1 TC-08 expansion and F5 implementation.

| Metric             |  Result |
| ------------------ | ------: |
| Test suites passed |   7 / 7 |
| Tests passed       | 37 / 37 |
| Statement coverage |  97.02% |
| Branch coverage    |  93.97% |
| Function coverage  |  98.48% |
| Line coverage      |  97.45% |
| ESLint             |  Passed |
| `git diff --check` |  Passed |

**Commands executed:**

```bash
npm run lint
npm run test:ci
```

**Execution date:** 2026-12-17

These are local execution results. They must not be presented as GitHub Actions or SonarQube results.

## 4. Evidence Register

Evidence should be linked here after the corresponding workflow, scan, or review has actually been completed.

| Evidence Item                          | Status            |
| -------------------------------------- | ----------------- |
| Local Jest test execution and coverage | Available locally |
| Local ESLint execution                 | Passed            |
| GitHub Actions build-and-test          | Pending           |
| SonarQube analysis and quality gate    | Pending           |
| Docker image build                     | Pending           |
| Trivy container scan                   | Pending           |
| Dependency review                      | Pending           |
| Pull request and approving review      | Pending           |
| Repository protection verification     | Pending           |

## 5. Change Control

| Change Request | Description                                                        | Status                                         |
| -------------- | ------------------------------------------------------------------ | ---------------------------------------------- |
| CR-01          | Reassign feature ownership according to implementation difficulty. | Applied in the Phase 2 feature split           |
| CR-02          | Add TC-08 for QR-03 resident verification middleware.              | Implemented in `tests/f1-verification.test.js` |
| CR-03          | Add TC-09 for QO-04 search performance.                            | Test present in `tests/f3-search.test.js`      |
| CR-04          | Add QO-06 and TC-10 for F2 Listing.                                | Test present in `tests/f2-listing.test.js`     |
| CR-05          | Add QO-07 and TC-11 for F6 Return.                                 | Test present in `tests/f6-return.test.js`      |

## 6. Maintenance Notes

- Update this matrix whenever a requirement, risk, test, or enforcement mechanism changes.
- Keep test IDs consistent with the approved SQA plan and Phase 2 change requests.
- Replace pending evidence entries with actual links to CI runs, quality reports, scans, pull requests, and reviews.
- Do not mark a quality objective as achieved solely because its configuration exists; verify the corresponding execution result.
- Keep the matrix specific to the individual Phase 2 implementation in this repository.
