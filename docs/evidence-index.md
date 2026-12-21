# ToolMate Phase 2 Evidence Index

**Project:** ToolMate — Neighbourhood Tool-Sharing API  
**Course:** 603490 — Software Quality Management  
**Evidence location:** [`docs/evidence/`](evidence/)  
**Repository:** <https://github.com/Maleklmas/ToolMate-202311156>

This index identifies the evidence required to review the Phase 2 implementation and quality toolchain. Evidence status must reflect the image and external record actually present. Screenshots captured on a local machine are not part of the repository until their image files are committed.

## Evidence register

| ID | Evidence | Expected repository path | What it demonstrates | Review status / note |
|---|---|---|---|---|
| E01 | Docker services | `docs/evidence/E01-docker-services.png` | Four Compose services (`api`, `mongo`, `sonarqube`, `sonar-db`) are running and healthy. | Add the actual screenshot and confirm all four service states are visible. |
| E02 | API health | `docs/evidence/E02-api-health.png` | The local API health endpoint responds at `http://localhost:3000/health`. | Add the actual browser response screenshot. |
| E03 | SonarQube overview | `docs/evidence/E03-sonarqube-overview.png` | ToolMate project Quality Gate and quality ratings. | Last inspected dashboard: Quality Gate Passed; Security A; Reliability A; Maintainability A; Security Hotspots Reviewed 96.4%; Coverage 0.0%. The coverage value is a discrepancy requiring investigation; do not claim SonarQube demonstrates at least 80% coverage until the dashboard is updated and verified. |
| E03a | SonarQube Quality Gate detail | `docs/evidence/E03-sonarqube-quality-gate.png` | Detailed quality gate conditions and their actual statuses. | Add only if the overview does not show all required conditions. |
| E04 | Jest test results and coverage | `docs/evidence/E04-jest-coverage.png` | The output of `npm run test:ci`, including actual test totals and coverage. | Record values exactly as shown by the test output. Do not infer coverage from the threshold configured in Jest. |
| E05 | TC-08 authentication | `docs/evidence/E05-TC08-authentication.png` | TC-08 verifies that an unverified user is denied access to protected operations with HTTP 403. | Confirm the output explicitly shows TC-08 passing. |
| E06 | TC-07 PIN lockout | `docs/evidence/E06-TC07-pin-lockout.png` | TC-07 verifies the four-digit PIN validation and lockout after the third incorrect attempt, with HTTP 423 on lockout. | Confirm the output explicitly shows TC-07 passing. |
| E07 | GitHub Actions quality workflow | `docs/evidence/E07-github-actions-success.png` | A successful `quality` workflow on the repository. | Verified run: [quality #16](https://github.com/Maleklmas/ToolMate-202311156/actions/runs/50362014348), `main`, commit `a01283d`, December 18, 2026. Overall status Success. Dependency Audit and Commit Convention each displayed 0 seconds in this run; do not claim those checks executed successfully based only on this run. |
| E08 | Trivy container scan | `docs/evidence/E08-trivy-scan.png` | The Docker build-and-scan job and actual Trivy output. | The `docker-build-and-scan` job in quality #16 succeeded. The screenshot must show the actual Trivy output/findings; job success alone does not mean zero vulnerabilities. |
| E09 | Approved pull request | `docs/evidence/E09-approved-pull-request.png` | An independent reviewer approved the relevant pull request. | **Not satisfied by PR #13:** it is merged, but GitHub still displays the requested code-owner review from `vwte` as awaiting. Do not use PR #13 as proof of approval. Add evidence only after an actual approval is recorded. |
| E10-01 | CR01 issue and decision | `docs/evidence/E10-CR01.png` | The GitHub issue, owner, and recorded decision for CR01. | Verify the issue exists; record its real issue number, state, and decision. |
| E10-02 | CR02 issue and decision | `docs/evidence/E10-CR02.png` | The GitHub issue, owner, and recorded decision for CR02. | Verify the issue exists; record its real issue number, state, and decision. |
| E10-03 | CR03 issue and decision | `docs/evidence/E10-CR03.png` | The GitHub issue, owner, and recorded decision for CR03. | Verify the issue exists; record its real issue number, state, and decision. |
| E10-04 | CR04 issue and decision | `docs/evidence/E10-CR04.png` | The GitHub issue, owner, and recorded decision for CR04. | Verify the issue exists; record its real issue number, state, and decision. |
| E10-05 | CR05 issue and decision | `docs/evidence/E10-CR05.png` | The GitHub issue, owner, and recorded decision for CR05. | Verify the issue exists; record its real issue number, state, and decision. |

## Links to external evidence

- [GitHub Actions workflow runs](https://github.com/Maleklmas/ToolMate-202311156/actions)
- [Verified successful quality workflow #16](https://github.com/Maleklmas/ToolMate-202311156/actions/runs/50362014348)
- [Pull request #13](https://github.com/Maleklmas/ToolMate-202311156/pull/13) — merged, but requested code-owner review still awaiting at last inspection.
- [GitHub Issues](https://github.com/Maleklmas/ToolMate-202311156/issues) — the default open-issues view showed zero open issues at last inspection; check the closed view and verify each CR individually.

## Evidence acceptance rule

An evidence item is complete only when (1) the underlying activity or record exists, (2) the screenshot is present at the expected path, and (3) the screenshot visibly supports the claim in this index. A successful workflow, merged PR, or configured threshold must not be represented as proof of a different result.
