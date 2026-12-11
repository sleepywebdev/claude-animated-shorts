# Production Ledger Template

## Purpose
This is the shared source of truth for production progress and user approvals. Chat updates summarise this record; they do not replace it.

Create one copy per production project, for example `production/PRODUCTION_LEDGER.md`. Keep it current as work progresses. The repository's documentation defines the format; a project may automate or mirror it in tooling later, but must not create conflicting status records.

## Status vocabulary
Use exactly one work status per stage/shot:
- Not started
- In progress
- Blocked
- Ready for review
- Changes requested
- Complete

Record user approval separately:
- Not requested
- Pending
- Approved
- Changes requested
- Rejected / not approved
- Not applicable

**Complete is not Approved.** Complete means the technical work and required evidence exist. Approved means the user explicitly accepted the evidence/result.

## Project header

| Field | Value |
|---|---|
| Project ID | |
| Project title | |
| Active take/branch | |
| Manifest schema version | |
| Current revision / commit | |
| Last updated (date/time and timezone) | |
| Lead agent | |

## Stage and shot ledger

Use one row per stage and, where useful, one row per individually reviewable shot/asset.

| Stage / item ID | Work status | Owner | Current revision | Evidence link(s) | QA result / known defects | Approval status | User decision + date | Requested changes / next action |
|---|---|---|---|---|---|---|---|---|
| Brief and reference lock | Not started | | | | | Not requested | | |
| Scene/shot plan | Not started | | | | | Not requested | | |
| Greybox / layout | Not started | | | | | Not requested | | |
| Primary and detailed assets | Not started | | | | | Not requested | | |
| Materials / look | Not started | | | | | Not requested | | |
| Environment / scene reference | Not started | | | | | Not requested | | |
| Interaction / visual changes | Not started | | | | | Not requested | | |
| Character construction / animation | Not started | | | | | Not requested | | |
| Camera choreography | Not started | | | | | Not requested | | |
| Rendering / audio | Not started | | | | | Not requested | | |
| QA / final output | Not started | | | | | Not requested | | |

## Decision log

| Decision ID | Date/time | Item/revision | Question or proposed change | Options and recommendation | User decision (quote or concise faithful record) | Consequences / affected work |
|---|---|---|---|---|---|---|

## Evidence requirements
For every item marked **Ready for review** or **Complete**, attach or link the evidence required by that item's approval gate. Record:
- evidence type (reference board, storyboard, model preview, still, contact sheet, playblast, runtime render, final video, test report);
- exact file/link and revision;
- what it demonstrates and what it does not demonstrate;
- known defects and limitations;
- test command/result where relevant.

A code diff, successful typecheck or generated concept image is not a substitute for a required runtime render or playblast.

## Update rules
1. Update the ledger when work status changes, evidence is added, a blocker appears, a user decision is received or a revision changes.
2. Record the current revision/commit so evidence can be tied to the exact work reviewed.
3. Never infer approval from silence, a technical pass, a request for further work or approval of a different item.
4. If the user requests changes, set work status and approval status to **Changes requested**, record the exact request and return the item for review.
5. If an approved item changes materially, retain the previous approved revision and request approval of the new revision.
6. Link dependencies so a change to an earlier scene/shot/asset identifies later items requiring revalidation.
7. Chat progress reports should state the most important changes since the previous update and point to this ledger.
