---
title: Open Items (ToDos) – Business Rules
module: open-items
language: en
translation-of: open-items-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Open Items (riqs-docs.selisecloud.com/open-items, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Monitor-Training-Guide-To-Dos"
updated: 2026-11-28
---

# Open Items (ToDos) – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Give someone a clear job with a due date (a **To-Do**), see when it is done, and keep their response, cost and files as proof.

Not every job needs a checklist or a score. Often someone just needs to do one thing by one date: order new gloves, read a new policy, fill in a form, carry out a measure from a risk assessment.

- The assignee chooses **Done** (or **Alternatively Done** if they solved it another way), adds remarks, the actual cost and files, and submits.
- The orderer sees who has responded and who is still pending.

**Menu name:** ToDos. The module is called Open Items.

**Other modules create To-Dos too:** a risk measure in Risk Management, an assigned Training, a report in Incident Reports, or a control task in Monitor. They all land in this one list.

### 1.1 Which one to use

| Use               | When…                                                                               | Example                                       |
| ----------------- | ----------------------------------------------------------------------------------- | --------------------------------------------- |
| **Process Guide** | a job has several steps that people must work through                               | "Morning opening: 8 steps"                    |
| **Monitor**       | you want to check regularly how well something is done, with a score from 0 to 100% | "Fridge temperature checked: daily"           |
| **ToDos**         | one thing must be done by one date                                                  | "Replace the broken lamp in room 2 by Friday" |

Rule of thumb: many steps → Process Guide. A score → Monitor. A single job → Open Items.

---

## 2. Key terms

| Term                          | Meaning                                                                                                                                                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **To-Do (open item)**         | One job with a title, a due date and the people who must do it.                                                                                                                                                            |
| **Type of To-Do**             | **General** (a plain job), **Training** (complete a training), **Form** (fill in a form), **Template** (fill in a document template). To-Dos from other modules have the type **Risk-Management** or **Reporting module**. |
| **Assigned to (Responsible)** | The people who must do the To-Do.                                                                                                                                                                                          |
| **Assigned by (Orderer)**     | The person who created the To-Do.                                                                                                                                                                                          |
| **Person in Charge**          | Optional. Checks the To-Do and can confirm an Alternatively Done response as done.                                                                                                                                         |
| **Completion Requirement**    | **One User:** the first response closes it. **All assigned users:** everyone must respond ("Must be completed by all").                                                                                                    |
| **Done**                      | "Task completed as specified."                                                                                                                                                                                             |
| **Alternatively Done**        | "Task completed with deviations": the job is finished, but not exactly as asked.                                                                                                                                           |
| **Budget / Actual cost**      | Planned cost set by the orderer, and the real cost entered by the person who did it.                                                                                                                                       |
| **Active / Inactive**         | Whether the To-Do is still in the working list.                                                                                                                                                                            |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                               |
| ----------------------- | ------------------------------------------------------------------------------------ |
| **RiQS Administrator**  | Supports clients. Can see, change and delete To-Dos.                                 |
| **Group Administrator** | Creates and follows up To-Dos across the group.                                      |
| **Administrator**       | Creates and follows up To-Dos across the organisation.                               |
| **Power User**          | Creates To-Dos for the unit, follows up responses, deactivates and deletes old ones. |
| **Management**          | Creates To-Dos and follows them up. Deactivates and deletes **their own** To-Dos.    |
| **Professional**        | Sees and completes **only the To-Dos assigned to them**. Cannot create To-Dos.       |

> **Important:** Power User, Management and Professional can answer a To-Do **only if it is assigned to them.**

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed · text = allowed only under that condition

### 4.1 Roles & Rights sheet

| Action                                              | RiQS Admin | Group Admin | Admin | Power User  | Management  | Professional |
| --------------------------------------------------- | ---------- | ----------- | ----- | ----------- | ----------- | ------------ |
| Assign a To-Do (Risk Management, Training, general) | ✅         | ✅          | ✅    | ✅          | ✅          | ❌           |
| See To-Dos                                          | ✅         | ✅          | ✅    | ✅          | ✅          | Own only     |
| Delete in the regular version (own To-Dos only)     | ✅         | ✅          | ✅    | ✅          | ✅          | ❌           |
| Delete in audit-safe mode                           | ✅         | ❌          | ❌    | ❌          | ❌          | ❌           |
| Answer a To-Do                                      | ✅         | ✅          | ✅    | If assigned | If assigned | If assigned  |
| See answers                                         | ✅         | ✅          | ✅    | ✅          | ✅          | Own only     |
| Activate / deactivate                               | ✅         | ✅          | ✅    | ✅          | ✅          | ❌           |
| Create and export reports (own and all)             | ✅         | ✅          | ✅    | ✅          | ✅          | ❌           |

### 4.2 Other (not in the sheet; from the feature list and the app)

| Action                                    | RiQS Admin          | Group Admin         | Admin               | Power User                  | Management                  | Professional        |
| ----------------------------------------- | ------------------- | ------------------- | ------------------- | --------------------------- | --------------------------- | ------------------- |
| Open To-Do details                        | ✅                  | ✅                  | ✅                  | ✅                          | ✅                          | If assigned         |
| Make it recurring / add an email reminder | ✅                  | ✅                  | ✅                  | ✅                          | ✅                          | ❌                  |
| Edit a To-Do                              | ✅                  | ✅                  | ✅                  | ✅                          | ✅                          | ❌                  |
| Confirm an "Alternatively Done" response  | As Person in Charge | As Person in Charge | As Person in Charge | ✅ (or as Person in Charge) | ✅ (or as Person in Charge) | As Person in Charge |

---

## 5. To-Do lifecycle

```
Create → Assigned (Pending) → Response submitted (Done / Alternatively Done) → Completed → Inactive (48 h later)
```

1. **Create:** in two steps.
   - **Creation:** unit, type, title, what to do.
   - **Assignment:** who, by when.
2. **Notify:** the assignees see it in their ToDos list and in their Cockpit (Workflow-Navi).
3. **Do:** each person opens the To-Do, does the job, chooses Done or Alternatively Done, adds remarks, cost and files, and submits.
   - Form or Template: fill it in first.
   - Training: pass the training first.
4. **Check:** the orderer sees the responses and who is still pending. A Person in Charge can confirm an Alternatively Done response.
5. **Close:** when the completion requirement is met, the To-Do is completed. **48 hours later** it becomes Inactive automatically.

### 5.1 Statuses

| Status                                                  | Meaning                                                                    | What moves it on                                            |
| ------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Pending**                                             | Waiting for a response                                                     | A response is submitted                                     |
| **Library Form Submitted / Library Template Submitted** | The attached form or template was filled in, but Done is not confirmed yet | The person confirms Done                                    |
| **Done**                                                | Completed as specified                                                     | —                                                           |
| **Alternatively Done**                                  | Completed with deviations                                                  | The Person in Charge clicks "Mark as done"                  |
| **Overdue** (red)                                       | Due date passed, not completed                                             | Completing it, or deactivating it                           |
| **Active / Inactive**                                   | In the working list or not                                                 | Changed by hand, or automatically 48 hours after completion |

---

## 6. Creation rules

### 6.1 Step 1: Creation

| Item                       | Rule                                                     |
| -------------------------- | -------------------------------------------------------- |
| Unit                       | Required                                                 |
| Type                       | General, Training, Form or Template                      |
| Training / Form / Template | Depending on the type, pick a training, form or template |
| Title                      | Required                                                 |
| Category, sub-category     | Yes                                                      |
| What must be done          | Description                                              |
| Budget                     | Optional                                                 |
| Attachments                | Optional, from RiQS-Pedia                                |
| Remarks                    | Optional                                                 |

### 6.2 Step 2: Assignment

| Item                     | Rule                                                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------------- |
| Who                      | Default: all members of the unit's executing group. Or specific people or a user group.                   |
| Person in Charge         | Optional                                                                                                  |
| Must be completed by all | Optional. Without it, the first response closes the To-Do (§7.1).                                         |
| Date                     | A single due date, **or** a recurring To-Do (recurrence, repeat every, end date; weekends can be skipped) |
| E-mail if not completed  | Optional; choose who gets it                                                                              |

- Once created, the To-Do appears in the list and in the assignees' Cockpit.
- **Recurring To-Dos:** one separate To-Do is created per date. The list shows **all** To-Dos by default, not only the next 14 days.

---

## 7. Answering rules

### 7.1 One user vs. all

- **Without "Must be completed by all":** the first response closes the To-Do **for everyone**. The other assignees can no longer answer.
- **With it:** everyone must respond. The To-Do is completed when the last required person responds.

### 7.2 Conditions by type

| Type                | Before answering                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Training**        | The person **must pass** the training (reach the pass mark). It cannot be completed before that.                 |
| **Form / Template** | Filling in the document is step one. The person **must still confirm Done.** Until then it stays in the Cockpit. |
| **General**         | No condition                                                                                                     |

### 7.3 What a response contains

- Done or Alternatively Done (required)
- Remarks, actual cost, files (optional)

### 7.4 Confirming Alternatively Done

- The Person in Charge (and Power User, Management) can open an Alternatively Done response and accept it with **Mark as done**.
- **Planned, not built yet:** sending a response back for rework, with a reason (§12).

---

## 8. Overdue and emails

- A To-Do past its due date and not completed is shown in **red** (Overdue).
- With **E-mail if not completed** on: when the To-Do becomes overdue, the chosen people get **one** email listing who has not completed it.
- Assignees are notified in their **Cockpit**.

---

## 9. Editing, deactivating and deleting

### 9.1 Editing and activating/deactivating

- Allowed: RiQS Admin, Group Admin, Admin, Power User, Management.
- **To-Dos from Incident Reports cannot be edited in Open Items.**
- Inactive To-Dos leave the default list; the Inactive filter finds them.
- A completed To-Do becomes Inactive automatically **48 hours after the last completion**.

### 9.2 Deleting

- **Regular version:** RiQS Admin, Group Admin, Admin, Power User, Management, **own To-Dos only**.
- **Audit-safe mode:** **RiQS Administrator only.**
- Professionals cannot delete.
- For a recurring To-Do, choose: **only this one** (Selected To-Do), or **present and future To-Dos**.
- Deleted To-Dos are gone for good.

---

## 10. Search and reports

- **Search and filters (everyone):** type, category, sub-category, executing users, scheduling, module status (active/inactive), progress status. Columns can be sorted.
- **Professionals see only their own To-Dos**, and can only open To-Dos assigned to them.
- **Report download** (everyone except Professional): pick a date range; To-Do report as an Excel file.

---

## 11. Connected modules

| Module                                | Relation                                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Risk Management**                   | Measures for a risk are created as To-Dos; their status feeds "measures taken / pending". |
| **Training**                          | Assigning a training creates Training To-Dos for people who have not passed it yet.       |
| **Incident Reports**                  | Actions on a report can be given out as To-Dos.                                           |
| **Monitor**                           | A control task can be turned into a To-Do.                                                |
| **RiQS-Pedia, Interactive documents** | Files, forms and templates attached to To-Dos.                                            |
| **Cockpit (Workflow-Navi)**           | Shows each person's open To-Dos.                                                          |
| **Process Guide, Monitor**            | The other two ways to give people work (§1.1).                                            |

---

## 12. Open questions (for the Product Owner)

1. **Management deleting To-Dos:** the Roles & Rights sheet says Management may delete their own To-Dos; the feature list says they cannot. This document follows the sheet. Should the feature list be corrected?
2. **Group Administrator and recurring / email reminder:** the sheet lets the Group Administrator create To-Dos; the feature list marks recurring and email reminder "No*". What does the footnote mean? This document follows the sheet.
3. **Who completes To-Dos:** the sheet says RiQS Admin, Group Admin and Admin can answer, others if assigned; the feature list says RiQS Admin and Group Admin cannot ("No*"). This document follows the sheet.
4. **Professionals and responses:** on a shared To-Do, should a Professional see the other assignees' responses?
5. **Rejecting "Alternatively Done":** the requirement says the checker can cancel with a reason, sending the To-Do back for rework. Today Cancel only closes the panel. When will rework be built?
6. **Opening a report To-Do from the Cockpit** opens the report, not the To-Do. Intended?
7. **Menu name:** "ToDos" in some places, "To-Do's" in others. Which name everywhere?
