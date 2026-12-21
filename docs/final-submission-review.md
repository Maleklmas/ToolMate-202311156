# ToolMate Phase 2 — Final Submission Review

**Project:** ToolMate  
**Repository:** `Maleklmas/ToolMate-202311156`  
**Review date:** 2026-12-21

## 1. Source Code and Tests

- [ ] Confirm all assigned features are present.
- [ ] Confirm F1 resident verification implementation.
- [ ] Confirm F5 PIN handover implementation.
- [ ] Run the lint command.
- [ ] Run the complete Jest test suite.
- [ ] Confirm the configured coverage thresholds are met.
- [ ] Review the final test output.

## 2. Docker and API

- [ ] Confirm Docker Compose configuration is valid.
- [ ] Confirm all expected services are running.
- [ ] Confirm the API health endpoint responds successfully.
- [ ] Confirm the screenshots in E01 and E02 match the actual results.

## 3. SonarQube

- [ ] Confirm ToolMate project exists.
- [ ] Verify the project version.
- [ ] Verify the New Code definition.
- [ ] Verify the assigned Quality Gate.
- [ ] Verify the assigned Quality Profile.
- [ ] Verify the required rule settings.
- [ ] Investigate the 0.0% coverage discrepancy.
- [ ] Confirm the required coverage target is demonstrated.
- [ ] Verify the Security Hotspots Reviewed target.
- [ ] Confirm E03 screenshots match the live dashboard.

## 4. Test Evidence

- [ ] E04 — Jest test results and coverage.
- [ ] E05 — TC-08 authentication.
- [ ] E06 — TC-07 PIN lockout.

## 5. CI and Security

- [ ] Confirm the latest GitHub Actions workflow result.
- [ ] Inspect the executed jobs, including conditional jobs.
- [ ] Verify the Trivy scan output.
- [ ] Confirm E07 and E08 reflect the actual workflow execution.

## 6. Pull Requests and Change Control

- [ ] Verify a genuinely approved pull request for E09.
- [ ] Verify CR01 in GitHub Issues.
- [ ] Verify CR02 in GitHub Issues.
- [ ] Verify CR03 in GitHub Issues.
- [ ] Verify CR04 in GitHub Issues.
- [ ] Verify CR05 in GitHub Issues.
- [ ] Confirm each change request's actual decision.
- [ ] Confirm E10 evidence refers to the correct issues.

## 7. Documentation

- [ ] README name spelling is correct: Malek Sari.
- [ ] Documentation index links work.
- [ ] SonarQube configuration accurately reports live observations.
- [ ] Traceability information matches the actual tests.
- [ ] Evidence index links match the existing screenshot filenames.
- [ ] Change request register reflects actual GitHub records.
- [ ] No outdated statements claim that already captured screenshots are missing.

## 8. Repository Safety

- [ ] `.env` is not tracked.
- [ ] No passwords or access tokens are committed.
- [ ] No unnecessary generated files are staged.
- [ ] `git diff --check` passes.
- [ ] Review all staged files before committing.

## 9. Final CI Verification

After committing and pushing:

- [ ] Confirm the new commit appears on GitHub.
- [ ] Confirm the latest GitHub Actions workflow starts.
- [ ] Review the result of every job.
- [ ] Confirm the workflow result is successful.
- [ ] Record any failed or skipped conditional jobs accurately.

## 10. Outstanding Verification

The following items must not be presented as completed without evidence:

- SonarQube coverage target, currently displayed as 0.0%.
- Security Hotspots Reviewed target, currently displayed as 96.4%.
- Exact live Quality Gate conditions.
- Quality Profile assignment.
- Approved pull request evidence.
- CR01–CR05 GitHub issue and decision records.

The project is ready for final submission only after the
applicable required checks have been verified and the outstanding
requirements have been accurately reported.