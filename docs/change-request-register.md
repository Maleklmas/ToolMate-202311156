# ToolMate Phase 2 — Change Request Register

**Project:** ToolMate  
**Repository:** `Maleklmas/ToolMate-202311156`  
**Review date:** 2026-12-21

## 1. Purpose

This register summarizes the five Phase 2 change requests and
their relationship to feature ownership, acceptance criteria,
and testing.

The register is intended to provide traceability between the
agreed change, its implementation, and its GitHub record.

## 2. Change Request Register

| ID | Change Description | Responsible Member | Implementation Reference | Status |
|---|---|---|---|---|
| CR01 | Reassign feature ownership according to the approved team allocation. | Abdullah | README ownership allocation | GitHub issue and decision NOT VERIFIED |
| CR02 | Add TC-08 for QR-03 resident verification. | Malek Sari | `tests/f1-verification.test.js` | GitHub issue and decision NOT VERIFIED |
| CR03 | Add TC-09 for QO-04 search performance. | Abdullah | `tests/f3-search.test.js` | GitHub issue and decision NOT VERIFIED |
| CR04 | Add QO-06 and TC-10 for listing validation. | Wesam | `tests/f2-listing.test.js` | GitHub issue and decision NOT VERIFIED |
| CR05 | Add QO-07 and TC-11 for return inspection. | Wesam | `tests/f6-return.test.js` | GitHub issue and decision NOT VERIFIED |

## 3. Required GitHub Records

Each change request should have a corresponding GitHub Issue
created from the change request template.

For each request, verify:

1. The issue exists.
2. The description matches the approved change.
3. The responsible owner is correct.
4. The implementation or documentation change is linked.
5. The decision and resolution are recorded.
6. The issue status reflects its actual state.

Do not invent issue numbers or mark a change request approved
without a corresponding GitHub record.

## 4. Verification Procedure

Inspect both the Open and Closed views of the repository Issues page:

https://github.com/Maleklmas/ToolMate-202311156/issues

An empty Open Issues page does not establish that no change
requests exist. Closed issues must also be checked.

## 5. Evidence

The GitHub issue and decision screenshots are referenced in:

`docs/evidence/index.md`

Evidence identifiers:

- E10-01 — CR01
- E10-02 — CR02
- E10-03 — CR03
- E10-04 — CR04
- E10-05 — CR05

The final status of each request must match the actual GitHub
issue and its recorded decision.

## 6. Status Summary

The implementation references are documented, but the existence
and decisions of the corresponding GitHub issues require direct
verification.

Until those records are checked, the GitHub issue and decision
status for CR01–CR05 remains NOT VERIFIED.