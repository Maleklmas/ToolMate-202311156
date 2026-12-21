# ToolMate Phase 2 Traceability Matrix

**Project:** ToolMate — Neighbourhood Tool-Sharing API  
**Scope:** Phase 2 individual implementation and quality-engineering evidence  
**Primary owner covered by this matrix:** Malek Sari  

This matrix links the assigned features and quality controls to implementation, tests, and evidence. It records known traceability and flags results that must be verified; it does not convert a configured threshold into a passing result.

## Feature and test traceability

| Requirement / feature | Expected behaviour / acceptance condition | Implementation reference | Verification | Evidence |
|---|---|---|---|---|
| F1 — Resident Verification (Malek Sari) | Access to protected feature operations is blocked while a resident is not Verified. The request is rejected with HTTP 403. | `src/middleware/auth.js`; protected routes in `src/app.js`; F1 feature implementation under `src/`. | `tests/f1-verification.test.js`; TC-08. | E05; related Docker/API evidence E01–E02. |
| F5 — PIN Handover (Malek Sari) | Handover uses the exact four-digit PIN. Three incorrect attempts trigger lockout; subsequent attempt is rejected with HTTP 423. | F5 handover implementation under `src/`; verify the final module path against the source tree. | `tests/f5-handover.test.js`; TC-07. | E06; related Docker/API evidence E01–E02. |
| Shared test-quality objective QO-05 / risk QR-04 | Automated test coverage target: at least 80% line coverage (and configured branch threshold, where applicable). | `jest.config.js`; `package.json` (`test:ci`); `sonar-project.properties`; `.github/workflows/quality.yml`. | `npm run test:ci`; SonarQube analysis. | E04 and E03. **Open discrepancy:** the last inspected SonarQube overview showed 0.0% coverage; investigate report import/configuration before claiming the SonarQube coverage target is met. |
| Shared quality-tooling objective | SonarQube quality gate and required A ratings are reported from actual analysis. | `sonar-project.properties`; quality workflow. | Open the ToolMate project in SonarQube and inspect Quality Gate, Security, Reliability, and Maintainability. | E03. Last inspected page showed Quality Gate Passed and A for Security, Reliability, and Maintainability. |
| Shared pipeline objective | CI runs build/test, SonarQube quality gate, and Docker build/scan. | `.github/workflows/quality.yml`. | Inspect the latest `quality` run and each job result. | E07–E08. Run #16 succeeded overall; Dependency Audit and Commit Convention displayed 0s in that run. |

## Assigned objectives and risks

| ID | Assignment / relationship | Required trace | Evidence / status |
|---|---|---|---|
| QO-02 | Shared objective (team responsibility). | Keep the actual objective wording from the approved assignment and link its metric to its tool configuration and evidence. | Preserve the approved wording from the assignment brief; do not invent a new definition here. |
| QO-03 | Malek Sari's assigned objective. | Link the exact objective statement and metric from the approved assignment to F1/F5 implementation and tests. | TC-08 (E05) and TC-07 (E06), where applicable. Confirm the full QO-03 wording against the assignment brief. |
| QR-03 | Risk assigned to Malek Sari; addressed by F1 verification control. | Unverified resident must not access protected functions. | TC-08 / E05. |
| QR-05 | Risk assigned to Malek Sari; addressed by F5 handover control. | Incorrect PIN attempts must not enable handover; lockout after third incorrect attempt. | TC-07 / E06. |
| QO-05 / QR-04 | Shared quality coverage/control assignment. | Verify configured test coverage and SonarQube analysis; do not treat the threshold setting alone as proof. | E04 and E03. SonarQube last showed 0.0% coverage; unresolved. |

## Team change-request traceability

| Change request | Related change | Owner | Test / objective link | Evidence |
|---|---|---|---|---|
| CR01 | Ownership reassignment. | Abdullah Ismail | Updated ownership record and resulting PR/traceability. | E10-01 — add verified issue number and decision. |
| CR02 | Add TC-08 for QR-03. | Malek Sari | TC-08; F1 unverified-user restriction (403). | E05 and E10-02. |
| CR03 | Add TC-09 for QO-04 search latency. | Abdullah Ismail | TC-09 and the approved QO-04 latency metric. | E10-03 — add test result evidence if required by the assignment. |
| CR04 | Add QO-06 and TC-10 for tool listing. | Wesam Al Naimat | QO-06 and TC-10. | E10-04. |
| CR05 | Add QO-07 and TC-11 for tool return. | Wesam Al Naimat | QO-07 and TC-11. | E10-05. |

## Evidence and limitations

- E01–E08 are the operational and quality-tool evidence items listed in the [Evidence Index](evidence-index.md). Their screenshots must exist in `docs/evidence/` before the repository can be described as containing the evidence pack.
- E09 is not satisfied by PR #13: the PR is merged, but its requested code-owner review is still shown as awaiting.
- E10 requires the five CR GitHub issues and their actual decisions. The default open-issues view showed zero open issues at last inspection; verify the closed issues as well.
- SonarQube's last inspected overview showed 0.0% coverage. Report the actual Jest coverage and SonarQube coverage separately until the import/configuration discrepancy is resolved.
