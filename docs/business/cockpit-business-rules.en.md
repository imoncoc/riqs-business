---
title: Cockpit (Workflow-Navi) – Business Rules
module: cockpit
language: en
translation-of: cockpit-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Cockpit (riqs-docs.selisecloud.com/cockpit, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Workflow Navi"
updated: 2026-11-28
---

# Cockpit (Workflow-Navi) – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

The Cockpit is each user's **"my work"** list: every task and document waiting for them, from every module, in one place.

Many RiQS modules can give work: a To-Do, a guide to follow, a training, a shift-plan checklist, a maintenance job, a document to approve, a form to sign.
Without the Cockpit, people would have to check every module every day.

- Whatever any module assigns shows up here, with its due date.
- Clicking a line takes the user straight to the page where the work is done.
- When the work is done, it leaves the list.

**Name:** in the menu it is called **Workflow-Navi**. Some documents, and this one, call it the **Cockpit**. Both names mean the same thing.

**The Cockpit has no content of its own.** It only collects work from other modules (§11).

---

## 2. Key terms

| Term                  | Meaning                                                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Task**              | One piece of work assigned to you, created by another module.                                                                                                                          |
| **Document**          | A document that needs your action: approve, confirm reading, or sign.                                                                                                                  |
| **Group**             | The kind of task: Guide, Training, To-do, Maintenance, Reporting module, Shift, Template, Survey. Reporting items also show their type (CIRS, Complaint, Idea, Feedback, Fault, Hint). |
| **Orderer**           | The person who gave you the task.                                                                                                                                                      |
| **Assigned to**       | The person or people who must do the task.                                                                                                                                             |
| **Due date**          | When the task must be done. Shown as Due today, Due tomorrow, "Due in X days", or "Overdue by X days".                                                                                 |
| **Read confirmation** | A document you are asked to read and confirm.                                                                                                                                          |
| **Personal view**     | Only your own tasks and documents.                                                                                                                                                     |
| **Unit view**         | Tasks and documents of the **other people** in the selected unit.                                                                                                                      |

### 2.1 Two parts

| Part          | Contains                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------ |
| **Tasks**     | Things you must do: To-Dos, guides, trainings, shifts, checklists, maintenance, reports, surveys |
| **Documents** | Documents to approve, read confirmations, forms to sign. Each type shows how many are waiting.   |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**  | Looks across organisations with the organisation and unit filter, and uses the unit view. **The only one** who can delete tasks and documents from the list. |
| **Group Administrator** | Works their own list; uses the unit view to follow up units.                                                                                                 |
| **Administrator**       | Works their own list; uses the unit view to follow up units.                                                                                                 |
| **Power User**          | Works their own list; checks the unit's open work in the unit view.                                                                                          |
| **Management**          | Works their own list; uses the unit view to follow up the unit.                                                                                              |
| **Professional**        | Own list only: opens each task and completes it. **No unit view.**                                                                                           |

> **Important:** everyone sees and does their own work. The unit view is for leads only (everyone except Professional). Deleting is for the RiQS Administrator only.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Roles & Rights sheet

| Action                                                                    | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Switch between personal and unit view (see all tasks of the unit's users) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| See own tasks                                                             | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Execute own tasks                                                         | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete tasks from the overview (regular & audit-safe mode)                | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Delete documents from the overview (regular & audit-safe mode)            | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.2 Other (not in the sheet; from the feature list and the app)

| Action                                        | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| --------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Open the Cockpit, see own tasks and documents | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Search, filter, use the date filter           | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Filter by organisation and unit               | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

---

## 5. Task lifecycle

```
Assigned → Open in the Cockpit → Done (leaves the list)
```

1. **Another module creates work.** For example: a To-Do is assigned, a guide is shared, a shift with a guide is planned for today, a document needs approval.
2. **It appears in the Cockpit.**
   - Shift and checklist tasks appear **on the day itself** (RiQS assigns them automatically each morning).
   - Everything else appears **as soon as it is assigned**.
3. **It is opened.** Clicking the line opens the right page: the To-Do, guide, training, maintenance, shift, survey or document.
4. **The work is done there.** Complete the To-Do, finish the guide, fill in the form, approve the document, and so on. **The work is not done in the Cockpit**, but in the real module.
5. **It leaves the list.** Once done, it disappears from both the personal and the unit view.

### 5.1 Core rule: done means gone

- An item stays in the Cockpit from the moment it exists **until it is done**.
- A document leaves the list once your action (approval, read confirmation, signature) is recorded.

---

## 6. When items appear and disappear

| Kind                                 | Appears             | Disappears                                                                                                       |
| ------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Shifts and checklists**            | On their day        | When completed, **or after 24 hours even if not**                                                                |
| **Checklist**                        | On its day          | When its **last** task is done, not its first                                                                    |
| **Approvals with several approvers** | As soon as assigned | Stays in **each approver's** list until the required number of approvals is reached                              |
| **Maintenance**                      | As soon as assigned | Shown as one task, "Maintenance: equipment name"; opens the maintenance overview                                 |
| **Reporting (CIRS, complaints, …)**  | As soon as assigned | Shows the report card's title. Its due date is the earliest open To-Do or guide assigned to you for that report. |
| **Surveys**                          | As soon as assigned | Cannot be opened from the Cockpit once the due date has passed: "cannot access as due date has passed"           |
| **Everything else**                  | As soon as assigned | When done                                                                                                        |

---

## 7. What the list shows

### 7.1 Default period

- Open tasks **due from today up to 30 days ahead**,
- **plus anything still open from earlier** (overdue).
- The date filter changes the period.

### 7.2 Due dates

- Overdue tasks are highlighted.
- Wording: Due today, Due tomorrow, "Due in X days", "Overdue by X days".

### 7.3 Search and filters

- **Search:** by title.
- **Filters:** group, orderer, assigned to, date range.
- Each active filter is shown separately and can be removed one by one, or all reset at once.
- **RiQS Administrator only:** filter by organisation and unit.

---

## 8. Personal and unit view

| View         | Shows                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------- |
| **Personal** | Only your own tasks and documents                                                                    |
| **Unit**     | Tasks and documents of the **other people** in the selected unit. Your own items are not shown here. |

- The unit view is available to: RiQS Admin, Group Admin, Admin, Power User, Management. **Not to Professional.**
- Members of several units pick which unit to see.
- The chosen view is **remembered on this device.**
- Two Power Users of the same unit see **the same items** in the unit view.

---

## 9. Deleting

- Only the **RiQS Administrator** can delete tasks or documents from the Cockpit, in both regular and audit-safe mode.
- Several items (or all) can be selected and deleted at once. Deleting asks for confirmation.
- Deleted items are removed from the overview.

---

## 10. Notifications (outside the Cockpit)

- Absence decisions show as a red dot and bell in the Shift Plan, not in the Cockpit.
- Some menu entries (for example Equipment, Surveys) show a counter of new items.
- **Monitor control tasks are not shown in the Cockpit.** People must open Monitor for those.

---

## 11. Which modules feed the Cockpit

| Module                                   | What comes in                                                  |
| ---------------------------------------- | -------------------------------------------------------------- |
| **Open Items**                           | To-Dos                                                         |
| **Process Guide**                        | Guides and guide templates                                     |
| **Training**                             | Trainings to complete                                          |
| **Shift Plan**                           | Today's shifts and checklists                                  |
| **Equipment**                            | Maintenance and validation, including approvals                |
| **Incident Reports**                     | Tasks from CIRS, complaints, ideas, feedback, faults and hints |
| **Surveys**                              | Surveys to fill in                                             |
| **RiQS-Pedia and Interactive documents** | Documents to approve, read or sign                             |

---

## 12. Open questions (for the Product Owner)

1. **Management and the unit view:** the feature list says No; the Roles & Rights sheet says Yes. This document follows the sheet. Please confirm.
2. **To-Dos from report cards** open the report, not the To-Do page. Intended?
3. **Group filter:** there is no "Form" entry in the group filter. Should one be added?
4. **Absence decisions:** should they also appear in the Cockpit, or only in the Shift Plan?
5. **Notification centre:** should there be one place for all notifications, or do they stay per module (Cockpit, Shift Plan bell, menu counters)?
