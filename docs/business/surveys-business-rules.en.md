---
title: Surveys – Business Rules
module: surveys
language: en
translation-of: surveys-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Surveys (riqs-docs.selisecloud.com/surveys, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Survey"
updated: 2026-11-28
---

# Surveys – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Ask staff, patients or partner units a set of questions, collect their answers, and compare the results.
For certifications, an auditor and a committee check the answers before a final report is written.

- The questions are **not typed in here**. They come from a **survey template** built beforehand in the Configurator.
- In Surveys, you pick the template, decide who answers and by when, and follow the answers as they come in.
- People inside RiQS answer from Surveys or their Workflow-Navi. People outside RiQS (patients, partner units, external auditors) answer **through a link or QR code, without logging in**.
- At the end, RiQS shows an evaluation (points per question, number of answers, comparison with the benchmark), and a final report can be created and downloaded as PDF.

**Menu name:** Surveys.

### 1.1 Two kinds of survey

| Kind                      | What it is                                                                                                                       | Example                                                        |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **General Survey**        | A single questionnaire                                                                                                           | A yearly staff satisfaction survey                             |
| **Certification Package** | A main survey plus one or more sub-surveys. Once enough answers are in, it goes through an **audit** and a **committee** review. | A certification with one survey for staff and one for patients |

A certification package works like an exam: people answer, an examiner (the **auditor**) checks the work and can send parts back, and an exam board (the **committee**) gives the final verdict: **Certified** or **Denied**.

---

## 2. Key terms

| Term                         | Meaning                                                                                                                                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **General Survey**           | A single survey with its own template, participants and due date.                                                                      |
| **Certification Package**    | A main survey plus **at least one** sub-survey, with an optional audit and committee review.                                           |
| **Main survey / Sub-survey** | The parts of a package. The main survey goes to the unit's Power Users. Sub-surveys are shared with the people who should answer them. |
| **Survey template**          | The question list, built in the Configurator. Each answer option can carry points.                                                     |
| **Basic / Advanced points**  | Points per answer option (1 to 5, 1 by default), used to score each response.                                                          |
| **Minimum response**         | How many answers are needed before the survey counts as complete.                                                                      |
| **Minimum basic points**     | The score (as a percentage) a survey should reach.                                                                                     |
| **Participants**             | The people the survey is shared with: internal (RiQS users) or external (anyone with the link).                                        |
| **Auditor**                  | A **function role**. Reviews a package, adds remarks, and approves it or sends surveys back. Internal user or external email.          |
| **Committee**                | A **function role**. Makes the final decision: certify or decline. Internal or external.                                               |
| **Send back**                | The auditor returns one or more surveys for correction, with remarks.                                                                  |
| **Close survey**             | Stop collecting answers.                                                                                                               |
| **Active / Inactive**        | An inactive survey is hidden from the normal list and accepts no answers or actions.                                                   |
| **Evaluation**               | The results, with the Organization, Units and Individuals tabs.                                                                        |
| **Benchmark**                | The comparison of a person or unit with the others.                                                                                    |
| **Final report**             | The formal report built from a report template. Saved as draft, later as final.                                                        |
| **Admin View**               | Lets administrators see surveys across the whole organisation instead of one unit.                                                     |

---

## 3. Roles and permissions (Role permission)

| Role                          | What they typically do                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**        | Supports clients; sees surveys across organisations. **The only role that can reopen a closed survey**, and the only one that can delete in audit-safe mode. **Cannot be auditor or committee.** |
| **Group Administrator**       | Creates organisation-level surveys and packages, shares them with units, follows progress in Admin View.                                                                                         |
| **Administrator**             | Same as Group Administrator, for their own organisation.                                                                                                                                         |
| **Power User**                | Runs surveys for their unit: creates, shares, closes, sends to the auditor, writes the final report. **Receives the main survey of a package.**                                                  |
| **Management**                | Runs surveys at unit level like a Power User. Sees the surveys assigned to them on the dashboard. Answers surveys shared with them.                                                              |
| **Professional**              | Answers surveys shared with them (from the Cockpit) and sees their own result compared with the unit. **Does not open the Survey dashboard.**                                                    |
| **Auditor** (function role)   | Reviews the packages they are named on: remarks, approve or send back.                                                                                                                           |
| **Committee** (function role) | Reviews the packages they are named on: certify or decline, with a comment.                                                                                                                      |
| **External participant**      | Fills in a survey through a link or QR code, without an account.                                                                                                                                 |

> **"Unit level only"** in the tables below means: for unit-level surveys of the person's own unit, not for organisation-level surveys (those created in Admin View are managed by administrators).
> Auditor and Committee are **function roles given on top of a normal role**. A Group Admin, Admin, Power User or Management user can audit or decide **only if named** on that package.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed · "Unit" = unit level only · "Assigned" = only assigned surveys · "If named" = only if named as auditor/committee · – = not given

### 4.1 Templates, reports and attachments (single survey, package, report, attachment)

| Action                                           | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Create                                           | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Release a draft                                  | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Edit template or draft                           | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Edit a released document (creates a new version) | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Preview                                          | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete (standard)                                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete (audit version)                           | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Copy (creates a new document)                    | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Deactivate                                       | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |

### 4.2 Surveys and packages

| Action                       | RiQS Admin | Group Admin | Admin | Power User | Management | Professional | Auditor  | Committee |
| ---------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ | -------- | --------- |
| Compile a package            | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           | –        | –         |
| Assign a survey or package   | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           | –        | –         |
| Fill out                     | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           | –        | –         |
| Share                        | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           | –        | –         |
| Download QR code             | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           | –        | –         |
| See the Survey dashboard     | ✅         | ✅          | ✅    | ✅         | Assigned   | ❌           | ❌       | ❌        |
| See survey / package details | ✅         | ✅          | ✅    | ✅         | Assigned   | ❌           | Assigned | Assigned  |
| Delete (regular version)     | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           | ❌       | ❌        |
| Delete (audit-safe mode)     | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           | ❌       | ❌        |
| Close ongoing surveys        | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           | –        | –         |
| Activate / deactivate        | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           | ❌       | ❌        |

### 4.3 Audit and committee

| Action                                           | RiQS Admin | Group Admin | Admin    | Power User | Management | Professional | Auditor | Committee |
| ------------------------------------------------ | ---------- | ----------- | -------- | ---------- | ---------- | ------------ | ------- | --------- |
| Send to the auditor (incl. attached documents)   | ✅         | ✅          | ✅       | Unit       | Unit       | ❌           | –       | –         |
| Perform the audit review                         | ❌         | If named    | If named | If named   | If named   | ❌           | ✅      | ❌        |
| Add audit remarks                                | ❌         | If named    | If named | If named   | If named   | ❌           | ✅      | ❌        |
| Approve the package (audit)                      | ❌         | If named    | If named | If named   | If named   | ❌           | ✅      | ❌        |
| Re-share surveys after an audit return           | ❌         | ✅          | ✅       | ✅         | ❌         | ❌           | ❌      | ❌        |
| Edit the flagged questions after an audit return | ❌         | Assigned    | Assigned | Assigned   | Assigned   | Assigned     | ❌      | ❌        |
| Add committee remarks                            | ❌         | If named    | If named | If named   | If named   | ❌           | ❌      | ✅        |
| Certification decision                           | ❌         | If named    | If named | If named   | If named   | ❌           | ❌      | ✅        |

### 4.4 Results

| Action                                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ---------------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See score calculation per answer                     | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Reuse an earlier summary for packages                | ❌         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Configure anonymity                                  | ❌         | ✅          | ✅    | ✅         | ❌         | ❌           |
| See details of completed surveys                     | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| See **all** results in the Units tab (vs. benchmark) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| See **own** results in the Units tab (vs. benchmark) | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See **all** results in the Individuals tab           | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| See **own** results in the Individuals tab           | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See auditor–client communication per question        | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| See the auditor's remarks                            | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| See the certification body's remarks                 | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.5 Final report

| Action                        | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ----------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Create / edit                 | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Save as draft / save as final | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Preview / download            | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete (regular version)      | ✅         | ✅          | ✅    | Unit       | Unit       | ❌           |
| Delete (audit-safe mode)      | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.6 Other (not in the sheet; from the feature list and the app)

| Action                         | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Use Admin View                 | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Reopen a closed survey         | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Send to the committee          | ✅         | ✅          | ✅    | Unit       | Unit (§13) | ❌           |
| See the organisation benchmark | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |

---

## 5. Flow and statuses

### 5.1 General Survey

```
Ongoing → Closed → Final Report → Completed
```

1. A Power User or admin creates the survey from a template and assigns it to units.
2. They share it with participants (internal users and/or external people via link or QR code).
3. Participants fill it in.
4. The creator closes the survey (or it stops on its due date if set up so), marks it completed, and generates the final report.

### 5.2 Certification Package

```
Ongoing → Closed → Audit Review → Audit Completed → Committee Review → Final Report → Completed
```

1. An admin or Power User creates the package: main survey, sub-surveys, auditor and committee.
2. The main survey goes to the **Power Users of each assigned unit**. Sub-surveys are shared with participants.
3. When enough answers are in, the unit sends it **to the auditor**.
4. The auditor reviews. Either **sends back** some surveys with remarks (the package returns to Ongoing; participants correct only the flagged questions), or **approves**.
5. After approval, the unit sends it **to the committee**.
6. The committee **certifies** or **declines**, with a comment. Either way the package moves on to the final report, with the decision recorded.
7. The unit writes the final report (draft as often as needed), then saves it as final.

**Shortcuts:**

- **No audit set up:** the package can be marked complete directly after Ongoing / Closed.
- **Audit but no committee:** it can be marked complete after Audit Completed.

### 5.3 Statuses

| Status               | Meaning                       | What moves it on                                                |
| -------------------- | ----------------------------- | --------------------------------------------------------------- |
| **Ongoing**          | Answers are being collected   | Close, send to auditor, or mark as completed                    |
| **Closed**           | No more answers are collected | Send to auditor, or mark as completed. A RiQS Admin can reopen. |
| **Audit Review**     | The auditor is checking       | Approve → Audit Completed; Send back → Ongoing                  |
| **Audit Completed**  | The audit is approved         | Send to committee, or mark completed if no committee            |
| **Committee Review** | The committee is deciding     | Certify or decline                                              |
| **Final Report**     | The report is being written   | Saving the report as final                                      |
| **Completed**        | Finished. **Read-only.**      | —                                                               |

- The committee decision is shown separately as **Certified** or **Denied**, and can be filtered.
- Separately from the status, any survey can be **Active** or **Inactive**.

---

## 6. Creation rules

### 6.1 General Survey

| Item                                                         | Rule                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------ |
| Survey template                                              | Required                                               |
| Description                                                  | Optional                                               |
| Assigned to                                                  | Organisation and units                                 |
| Minimum response, minimum responses per user, minimum points | Optional                                               |
| Due date                                                     | Optional. Can be set so that responses close after it. |
| Allow anonymity                                              | Optional (§12)                                         |
| Report template                                              | **Required**                                           |

### 6.2 Certification Package

| Item                      | Rule                                                                      |
| ------------------------- | ------------------------------------------------------------------------- |
| Package name              | **At least 3 characters**                                                 |
| Main survey               | Template, minimum response, minimum basic points, due date                |
| Sub-surveys               | **At least one**                                                          |
| Audit process             | Optional (on by default). Internal auditor and/or external auditor email. |
| External committee review | Optional (on by default). Internal members and/or external emails.        |
| Assignment                | Organisation and units                                                    |
| Report template           | **Required**                                                              |

- After creating, the survey/package is **Ongoing**. For a package, the main survey is sent to the Power Users of each assigned unit **automatically**.
- **Power Users and Management manage surveys at unit level only.** Organisation-level surveys (created in Admin View) are managed by administrators.

---

## 7. Sharing and filling in

### 7.1 Sharing

- Only while the survey is **Ongoing and Active**.
- **Internal:** pick people or whole user groups (for example all Professionals of the unit). They get a "Fill Survey" task in their Cockpit.
- **External:** set the expected number of external participants; share the link or QR code.
- **People who have already answered cannot be removed.**
- **The main survey of a package cannot be shared with external people.** Sub-surveys and General Surveys can.
- Administrators can share a whole package with other units, or with external units by email, from Admin View. Each email address gets its own invitation.
- Everyone, including Professionals, can download the QR code.

### 7.2 Filling in

- Only while the survey is **Ongoing and Active**, and only by people it is shared with.
- **External users:** enter name and email (for external units also the unit name and ID) before starting.
- **Only the latest answer per email address is kept** for external answers.
- The external link works until the survey is closed or set to inactive. After that external users see "This survey is closed".
- If a due date is set with "responses close after due date", the survey stops accepting answers on that date.
- After submitting, the answer can be viewed again.

---

## 8. Audit and committee

### 8.1 Sending to the auditor

- The unit chooses the auditor (internal and/or external email).
- **What the auditor may see:** the entire package, the main survey only, or selected sub-surveys.
- **View permissions:** statistics and/or individual answers.
- Optional: attach documents (attachment templates from the Configurator).
- Status becomes **Audit Review**. Internal auditor: Cockpit task. External auditor: email.

### 8.2 The audit review

- **Only the auditor named on the package** can review, add audit remarks and approve.
- **Send back:** selected surveys return with remarks; the package goes back to **Ongoing**.
  - A Group Admin, Admin or Power User of the unit can **re-share** the sub-survey (to the same or new people). **Management cannot re-share.**
  - The people the survey was shared with (any role, including Professionals) **edit only the flagged questions**.
- **Approve:** the package moves to **Audit Completed**. **A comment is required.**

### 8.3 The committee decision

- **Only the named committee** can add committee remarks and certify or decline.
- The committee reads the results and the auditor's remarks.
- **Certify** or **Decline**, **always with a comment**.
- The decision (**Certified** / **Denied**) is saved, and the package moves to **Final Report**.

### 8.4 Who can never take these roles

- **A RiQS Administrator or a Professional cannot be auditor or committee** (§13 for the Professional question).

### 8.5 Remarks

- Users can edit or delete **only their own remarks**.
- An auditor can edit only the remark they are currently writing.

---

## 9. Final report and results

### 9.1 Final report

- Built from a **report template**. Can include evaluations, charts, benchmarks, auditor remarks and committee remarks.
- Saved as **draft** as often as needed, then saved as **final**. Then the report — and the survey — are **Completed**.
- All reports are listed with filters for type, status, creator and date. Preview and download as **PDF**.
- Professionals cannot preview or download final reports.

### 9.2 Results (evaluation)

| Tab              | Shows                               | Who                                                               |
| ---------------- | ----------------------------------- | ----------------------------------------------------------------- |
| **Organization** | Organisation-wide results           | Administrators only                                               |
| **Units**        | Results compared with the benchmark | All results: everyone except Professional. Own results: everyone. |
| **Individuals**  | Each person's answers and points    | All: everyone except Professional. Own: everyone.                 |

- Question-level averages, points, number of answers, charts and benchmark comparisons.
- Auditors and committee members see only the surveys and results they were given access to.

---

## 10. Closing, reopening, deactivating and deleting

| Action                        | Rule                                                                                                                  |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Close**                     | Stops collecting answers; status **Closed**. RiQS Admin, Group Admin, Admin; Power User and Management at unit level. |
| **Reopen**                    | **RiQS Administrator only** (§13).                                                                                    |
| **Activate / deactivate**     | An inactive survey is hidden and accepts no answers or actions. Same roles as closing.                                |
| **Delete**                    | Is a **soft delete**. Regular version: RiQS Admin, Group Admin, Admin; Power User and Management at unit level.       |
| **Delete in audit-safe mode** | **RiQS Administrator only** — for surveys, packages and final reports.                                                |

---

## 11. Notifications

- **External** auditors and committee members get **emails**.
- **Internal** users get **Cockpit tasks** (Fill Survey, audit, committee, final report) and a **red dot** in the module.
- The bell groups notifications into: Ongoing, Audit Review, Committee Review, Sent Back, Final Report.

---

## 12. Planned (not built yet)

These are in the requirements but not (or not fully) built yet:

- **Full organisation cockpit:** Admin View already lists surveys by organisation and unit. Still planned: building org-level surveys there before assigning, an organisation-level consolidated report, and year-over-year comparison.
- **Audit setup at the "send to auditor" step only**, instead of at package creation.
- **Coded links for external units**, so every sub-survey answer can be traced to the right external unit (including lists such as doctors).
- **Organisation vs. group benchmark** in the evaluation, and a user-list question filtered by designation.
- **Marked pending:** full anonymity behaviour, committee data masking, minimum responses per doctor, extra report elements (response rate, duration, past summary), and a progress bar with a threshold marker.

---

## 13. Open questions (for the Product Owner)

1. **Management and RiQS Administrator rights:** the Roles & Rights sheet lets Management create, share, close, delete, send to the auditor and write final reports (mostly at unit level), and lets the RiQS Admin create, share and write final reports. The feature list says neither can create, update or share surveys, and limits editing, deleting and downloading a final report to its creator. This document follows the sheet.
2. **Professionals as auditor or committee:** the sheet says they cannot; the feature list lets a Professional hold the internal Auditor or Committee role. Which is right?
3. **Professionals and the dashboard:** the sheet says they cannot open the Survey dashboard; the feature list lets them see and search surveys shared with them. This document follows the sheet.
4. **Send to committee:** the sheet does not list who may do it. This document uses the same roles as sending to the auditor.
5. **Committee decline:** the feature list marks it planned, but the app already offers Decline and the Denied decision. Is it officially released?
6. **Close Survey:** marked pending in the feature list but in the app. Released? Should closing remove open Cockpit tasks for people who have not answered?
7. **Reopen:** the feature list allows it only for the RiQS Admin; the sheet does not mention it, and "re-activate survey" is allowed for more roles. Who should reopen?
8. **Anonymity:** the switch exists, but the full behaviour (no name/email stored, "completed by" hidden, notice to participants) is pending. What does it do today?
9. **External package sharing:** in the app (Admin View) but marked planned in the feature list. Is it ready for clients?

---

## 14. Connected modules

| Module                  | Relation                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Configurator**        | Survey templates, report templates and attachment documents are built there (Survey tab).                                                  |
| **Cockpit**             | Fill Survey, audit, committee and final-report tasks for internal users.                                                                   |
| **Reports & downloads** | Final reports as PDF.                                                                                                                      |
| **Users**               | Participants, auditors and committee members come from the unit's users. Auditor and Committee are function roles on top of a normal role. |
