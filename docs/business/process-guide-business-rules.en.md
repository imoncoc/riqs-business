---
title: Process Guide – Business Rules
module: process-guide
language: en
translation-of: process-guide-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Process Guide (riqs-docs.selisecloud.com/process-guide, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Monitor-Training-Guide-To-Dos"
updated: 2026-11-28
---

# Process Guide – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Send a step-by-step checklist (a **guide**) to the right people, let them work through it step by step, and keep proof of who did what and when.

Many jobs in a practice follow fixed steps: opening the practice in the morning, preparing a treatment room, onboarding a new colleague.
A guide writes these steps down once. Process Guide sends it to the people who must do the work, and records each step as it is completed.

- Each step can carry help: an instruction, a file, or a RiQS-Pedia form that must be filled in.
- The manager sees progress in real time, and the signed copy is kept forever.

**Menu name:** Guide.
**The guide itself** (steps and files) is built in the Configurator. Process Guide is where it is sent to people, done, and followed up.

### 1.1 Which one to use

| Use            | When…                                                                               | Example                                       |
| -------------- | ----------------------------------------------------------------------------------- | --------------------------------------------- |
| **Guide**      | a job has several steps that people must work through in order                      | "Morning opening: 8 steps"                    |
| **Monitor**    | you want to check regularly how well something is done, with a score from 0 to 100% | "Fridge temperature checked: daily"           |
| **Open Items** | one thing must be done by one date                                                  | "Replace the broken lamp in room 2 by Friday" |

Rule of thumb: many steps → Process Guide. A score → Monitor. A single job → Open Items.

---

## 2. Key terms

| Term                          | Meaning                                                                                                                                |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Guide**                     | A checklist made of steps. Built in the Configurator, then assigned here. The app sometimes calls it a Checklist.                      |
| **Step (task)**               | One line of the guide. It can have a description, a budget, extra information and attachments.                                         |
| **Assign**                    | Sending a guide to a unit and its people, with a due date or a repeat schedule. **Each assignment creates its own copy of the guide.** |
| **Individual guide**          | Every assigned person works through their own copy. The guide is finished when each person has finished.                               |
| **Collaborative guide**       | All assigned people share one copy. Any of them can complete a step for everyone.                                                      |
| **Cross-unit guide**          | A separate part for each unit. Each unit works on its own part and can only read the others. **Always collaborative.**                 |
| **Standard guide (template)** | Not sent to anyone. Users start it themselves with "Use Template" whenever needed, which makes a personal copy.                        |
| **Case details**              | Optional fields Case ID 1, Case ID 2 and ID Date that link a guide to a specific case.                                                 |
| **Draft**                     | A step with remarks or attachments saved but not completed yet.                                                                        |

### 2.1 Guide origin (Guide Type)

| Type           | Comes from                         |
| -------------- | ---------------------------------- |
| **General**    | Assigned directly in Process Guide |
| **Equipment**  | Maintenance                        |
| **Shift plan** | Shift Plan                         |
| **Reporting**  | Incident Reports                   |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**  | Supports clients. Can assign, deactivate and delete guides in any unit.                                                                    |
| **Group Administrator** | Assigns guides across the organisations of the group, also several units at once.                                                          |
| **Administrator**       | Assigns guides across the units of the organisation; creates standard guides.                                                              |
| **Power User**          | Runs the unit's guides: assigns them, creates standard guides, follows progress, deactivates and deletes.                                  |
| **Management**          | Assigns guides, creates standard guides, follows progress, deactivates and deletes.                                                        |
| **Professional**        | Opens the guides assigned to them and completes the steps. Starts standard guides with "Use Template". **Cannot assign or delete guides.** |

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed · text = allowed only under that condition

### 4.1 Roles & Rights sheet

| Action                                                 | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Edit a guide                                           | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Assign a guide                                         | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Activate / deactivate                                  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Work on guides assigned to the user                    | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Download report                                        | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete in the regular version                          | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete in audit-safe mode (not yet assigned to anyone) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete in audit-safe mode (once assigned)              | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.2 Other (not in the sheet; from the feature list and the app)

| Action                                        | RiQS Admin  | Group Admin | Admin       | Power User  | Management  | Professional             |
| --------------------------------------------- | ----------- | ----------- | ----------- | ----------- | ----------- | ------------------------ |
| See the Process Guide list                    | ✅          | ✅          | ✅          | ✅          | ✅          | Own assigned guides only |
| Create a standard guide                       | ✅          | ✅          | ✅          | ✅          | ✅          | ❌                       |
| Use a standard guide                          | ✅          | ✅          | ✅          | ✅          | ✅          | ✅                       |
| Complete steps                                | If assigned | If assigned | If assigned | If assigned | If assigned | If assigned              |
| Build or edit the guide itself (Configurator) | ✅          | ✅          | ✅          | ✅          | ✅          | ❌                       |

---

## 5. Guide lifecycle

```
Build (Configurator) → Assign → Work through the steps → 100% complete → Inactive
```

1. **Build:** a Power User or admin builds the guide in the Configurator: title, topic, steps, files, and which units may use it.
2. **Assign:** in Guide, the guide is assigned to one or more units and to all or selected people, with a due date or a repeat. Individual or collaborative is chosen.
3. **Notify:** the guide appears in the assignees' Process Guide list and their Cockpit (Workflow-Navi).
4. **Work:** each assignee opens the guide and goes step by step. For each step: add remarks, attach files, fill in attached forms, then **save as draft** or **save & complete**.
5. **Follow up:** the manager sees progress in percent, who completed what and who is still pending, and can download a report.
6. **Close:** when all steps are complete the guide reaches 100%. It is then set to Inactive, by hand or automatically for some kinds (§8).

### 5.1 Statuses

| Status                   | Meaning                                        | What moves it on                             |
| ------------------------ | ---------------------------------------------- | -------------------------------------------- |
| **Pending / 0%**         | Assigned, nothing done yet                     | Someone completes a step                     |
| **In Progress (1–99%)**  | Some steps done                                | More steps completed                         |
| **Completed (100%)**     | All required steps done by the required people | —                                            |
| **Overdue** (row in red) | Due date passed and the guide is not 100%      | Completing it, or deactivating it            |
| **Active / Inactive**    | Whether the guide is still in the working list | Changed by hand or in bulk, or automatically |

---

## 6. Assignment rules

| Item                        | Rule                                                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Topic and guide             | Only guides released for your unit can be picked                                                                                |
| Unit                        | One or more. Admins can select all units at once.                                                                               |
| Mode                        | **Individual** (each person their own copy) or **Collaborative** (one shared copy)                                              |
| Must be completed by all    | Individual guides only, optional                                                                                                |
| Who                         | Default: all employees of the unit. Or specific people.                                                                         |
| Date                        | A single due date, **or** a repeat (interval, start, end; weekends can be skipped). For a repeat, **the end date is required.** |
| Case details                | Optional. If added, Case ID 2 and ID Date become required.                                                                      |
| Category details            | Optional                                                                                                                        |
| Mail if task is not checked | Optional; choose who gets it                                                                                                    |

- After assigning, the guide appears in the list with **0%** and its mode.
- **Recurring guides:** one guide is created per date of the series.
- The list shows **all** guides by default. There is no "next 14 days" filter any more.

### 6.1 Standard guides (templates)

- **Create:** RiQS Admin, Group Admin, Admin, Power User, Management. Needs topic, guide and unit. No due date or assignees.
- **Use:** everyone, including Professional. "Use Template" creates **a personal copy**. Case details are asked for if needed.
- A completed copy is listed under the template's **Responses**, as proof.
- **Standard guides are never overdue.**

---

## 7. Completion rules

### 7.1 Who can work on it

- The assignees. If the guide was sent to the whole unit: anyone in that unit.
- Opening the guide automatically opens the first step not done yet.

### 7.2 On each step

- Remarks, photos or files can be added.
- If the step has a budget, the **actual cost** can be entered.
- **Save as draft:** keeps the work without completing the step. **A draft needs content**: at least a remark or an attachment.
- **Save & complete:** finishes the step. A completed step shows who did it and when.

### 7.3 Forms come first

- If a step has a RiQS-Pedia form attached, the step **cannot be completed until the form is complete**.

### 7.4 Individual vs. collaborative

| Mode                                      | Rule                                                                                                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Individual + must be completed by all** | Done only when every assignee has finished. Progress = share of people who finished (two people, one done = 50%).                                                |
| **Collaborative**                         | One person's draft is visible to the others. A completed step shows who did it and when.                                                                         |
| **Cross-unit**                            | Always collaborative. Each unit answers its own part; other units' parts are read-only. When sent to several units, assignees can be notified via Workflow-Navi. |

### 7.5 Shift-plan guides

- A guide created from a shift can **only be worked on its due date**. After that day it is **locked**.

### 7.6 Case details

- Can be changed until the guide reaches 100%.

---

## 8. Overdue, emails and automatic inactive

### 8.1 Overdue

- Due date before today **and** guide not 100% → Overdue. The whole row is shown in red.
- Standard guides are never overdue.

### 8.2 Emails

- With "Mail if task is not checked" on, the chosen people get an email when the guide is overdue.

### 8.3 Automatic inactive

| Guide                       | Becomes inactive                                                         |
| --------------------------- | ------------------------------------------------------------------------ |
| **From a shift**            | After its day                                                            |
| **Use Template copy**       | **24 hours after** reaching 100%, or after its end date if never started |
| **Normally assigned guide** | By hand _(see open questions, §12)_                                      |

---

## 9. Deactivating and deleting

- **Inactive:** one or more guides can be selected and deactivated. Inactive guides are found with the status filter.
- **Deleting — who can:**
  - **Regular version:** every role except Professional.
  - **Audit-safe mode, not yet assigned:** every role except Professional.
  - **Audit-safe mode, once assigned:** **RiQS Administrator only.**
  - **Professionals cannot delete anything.**
- **Deleting a recurring guide** asks: only the selected guide, or present and future guides.
- **Deleting a standard guide also deletes all copies made from it.**
- Deleted guides are gone for good.

---

## 10. Follow-up and reports

- **Search and filters:** topic, category, guide type, assigned user, completed by, due date range, case details, progress and module status. Columns can be sorted.
- **Details:** who is assigned, who completed it, who is still pending.
- **Report download:**
  - **Xls:** the list
  - **Docx:** a photo documentation report
- **Professionals see and download only the guides assigned to them.**

---

## 11. Connected modules

| Module                                | Relation                                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Configurator**                      | Guides and steps are built and released for units.                                            |
| **RiQS-Pedia, Interactive documents** | Files, forms and templates attached to steps. Form answers are stored as filled-in documents. |
| **Cockpit (Workflow-Navi)**           | Shows the guides a person must work on, until they have finished.                             |
| **Shift Plan**                        | A shift or daily task can carry a guide; it creates a guide for the person on that shift.     |
| **Equipment**                         | Maintenance can come with a guide.                                                            |
| **Incident Reports**                  | A guide can be assigned from a report.                                                        |
| **Monitor, Open Items**               | The other two ways to give people work (§1.1).                                                |

---

## 12. Open questions (for the Product Owner)

1. **Management deleting and deactivating:** the Roles & Rights sheet lets Management delete guides (also used templates) and use bulk Delete / Inactive; the feature list says they cannot. This document follows the sheet.
2. **Who may download reports:** the sheet says every role; the feature list says Professionals cannot download guide reports and Management cannot download a single guide. This document follows the sheet.
3. **RiQS Administrator completing guides:** the sheet lets every role work on guides assigned to them; the feature list says the RiQS Administrator cannot complete guides. This document follows the sheet.
4. **Automatic inactive after 48 hours:** the feature list says every completed guide becomes inactive 48 hours after completion. The system does this only for shift guides (after their day) and Use Template copies (24 hours after completion). Should normally assigned guides also become inactive automatically, and after 24 or 48 hours?
5. **"Not Completed" button:** the feature list describes an orange "Not Completed" button for saving a step without completing it. The app uses "Save as draft" instead. Is the feature list out of date?
6. **Use Template copies:** should an in-progress copy appear in the user's Guide list straight away? Today it does not, and the template's Responses stay empty until a copy is completed.
7. **Overdue email:** the feature list says assignees get an overdue reminder. The assign panel sends it to the people picked under "Mail if task is not checked". Who should receive it by default?
