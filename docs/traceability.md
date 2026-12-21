# ToolMate Phase 2 — Test Traceability and Evidence

**Repository:** `Maleklmas/ToolMate-202311156`  
**Student:** Malek Sari (`202311156`), Group 4  
**Assigned work:** F1 Resident Verification, F5 PIN Handover, Test & Defect Lead  
**Working branch recorded previously:** `docs/phase2-finalization`  
**Phase 1 baseline:** `b4083c7`  
**Last documentation review:** 2026-12-21  
**Historical local test execution:** 2026-12-18

---

## 1. Functional and Risk Traceability

| Objective / Risk | Acceptance Criteria | Test and Implementation | Evidence |
|---|---|---|---|
| QR-03 / F1 — Resident Verification | Authenticated but unverified residents receive HTTP 403 for protected F2–F6 operations. | TC-08, `tests/f1-verification.test.js`; `src/middleware/auth.js` (`requireVerified`); `src/app.js`. | Local test result recorded as PASS on 2026-12-18. TC-08 covers F2, F4, F5, and F6. Related commits: `ca37557` and `b0bd179`. See E05. |
| QO-03 / QR-05 / F5 — PIN Handover | Exact four-digit PIN is required. The third incorrect attempt locks the operation, and subsequent attempts return HTTP 423. | TC-07, `tests/f5-handover.test.js`; `src/features/handover.js`. | Local test result recorded as PASS on 2026-12-18. Atomic handling change recorded in `b1fe85a`. See E06. |
| QO-01 / QR-01 — Booking | Booking boundary and conflict rules work as specified. | TC-01–TC-05, `tests/f4-booking.test.js`. | Local test results recorded as PASS on 2026-12-18. |
| QO-02 / QR-02 — Public Search Privacy | Public search responses do not disclose a resident's house number. | TC-06, `tests/f3-search.test.js`. | Local test result recorded as PASS on 2026-12-18. |
| QO-04 — Search Performance | P95 search latency is no more than 500 ms for 200 listings. | TC-09, `tests/f3-search.test.js`. | Local test result recorded as PASS on 2026-12-18. Preserve the actual test output as evidence for the measured result. |
| QO-06 — Listing Validation | An invalid tool listing is rejected with HTTP 400. | TC-10, `tests/f2-listing.test.js`. | Local test result recorded as PASS on 2026-12-18. |
| QO-07 — Return Inspection | A valid return is recorded; a damaged return requires a note. | TC-11, `tests/f6-return.test.js`. | Local test result recorded as PASS on 2026-12-18. |

Public F3 `GET` search intentionally remains unprotected.
This is a design decision for public tool discovery; private resident
information must remain excluded from the response.

The PASS results in this section are the historical local results
recorded on 2026-12-18. They should not be described as a new test
execution unless the tests are run again.

---

## 2. Cross-Project Quality Traceability

| Objective / Risk | Target / Mechanism | Current Evidence and Status |
|---|---|---|
| QO-05 / QR-04 — Code Quality | Jest line coverage >=80%; branch coverage >=70%; SonarQube coverage >=80%; duplicated lines <=3%; required ratings A. | Historical Jest local results are recorded in Section 3. SonarQube was inspected on 2026-12-21 and showed Quality Gate PASSED, Reliability A, Security A, Maintainability A, hotspots reviewed 96.4%, coverage 0.0%, and duplications 0.0%. The SonarQube coverage target and 100% hotspot-review target are NOT VERIFIED. See E03 and `docs/sonarqube-config.md`. |
| QO-08 / QR-07 — Containerization and Availability | Docker Compose stack, API health endpoint, service health checks, persistent volumes, and Trivy image scanning. | Docker Compose services and API health were captured in E01 and E02. These screenshots are evidence of the locally inspected stack and API health response. |
| QR-06 — Dependency Security | Dependabot and `npm audit --audit-level=high` in the PR workflow. | Replacement recorded in `d8c296e`. Local audit on 2026-12-18 found 18 moderate vulnerabilities and no high or critical vulnerabilities. No dependency change was made as a result of that audit. |
| QR-08 / QR-09 — Repository Controls | CODEOWNERS, pull request templates, change request templates, commit convention, ignored `.env`, and Actions secret references. | Repository files were verified locally. Ruleset enforcement and GitHub secret scanning are NOT VERIFIED unless confirmed in the GitHub UI. |

### Important Quality Interpretation

Jest coverage and SonarQube coverage are separate measurements.

The historical local Jest coverage results do not prove that SonarQube
successfully imported `coverage/lcov.info`.

A passing SonarQube Quality Gate does not independently prove that
the configured coverage and hotspot thresholds are achieved.

---

## 3. Current Recorded Local Verification Results

The following commands were recorded as executed on 2026-12-18:

```powershell
npm.cmd run lint
npm.cmd run test:ci
git diff --check