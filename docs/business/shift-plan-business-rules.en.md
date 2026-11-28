---
title: Shift Plan (Day Planner) – Business Rules
module: shift-plan
language: en
translation-of: shift-plan-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Shift Plan (riqs-docs.selisecloud.com/shift-planner, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Day Planner"
updated: 2026-11-28
---

# Shift Plan (Day Planner) – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Plan who works when in the unit, record absences, schedule daily checklists, and see at a glance where the plan has gaps or clashes.

Every unit needs to know who is on duty, who is away, and which routine jobs must be done each day. The Shift Plan is the unit's shared planning board for all of this.

- Shifts are set up once (for example "Early shift", "Late shift"), then placed on the calendar and given people.
- A shift can carry a guide, documents and forms, so the people on it know exactly what to do.
- On the day itself, RiQS **automatically** puts each person's shift tasks and checklists into their Cockpit.
- Because shifts and absences live in one place, RiQS warns when someone is planned while absent, inactive, or already on another shift.

**Menu name:** Day Planner.

### 1.1 Three parts

| Part          | Contains                                                                       |
| ------------- | ------------------------------------------------------------------------------ |
| **Shifts**    | Shift definitions, planned shifts, and the shift schedule grid (people × days) |
| **Absence**   | Absence types, absence requests and approvals                                  |
| **Checklist** | Short lists of everyday tasks, and their schedule                              |

---

## 2. Key terms

| Term                                 | Meaning                                                                                                                                                                                       |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Shift (definition)**               | A reusable shift, set up once. It has a name, an abbreviation, a colour, and optionally default time slots, a guide, documents and forms.                                                     |
| **Regular shift**                    | A planned shift based on a shift definition. One day or repeating (daily, weekly, monthly, yearly).                                                                                           |
| **Special shift**                    | A one-off task with its own title, date, colour and optional time span, for example an equipment maintenance or validation.                                                                   |
| **Time span**                        | Start and end time of a shift. A shift can have several.                                                                                                                                      |
| **Absence type**                     | A category of absence, such as "Holiday". It has a name, abbreviation, colour and a scope: **Unit** or **Organization**.                                                                      |
| **Standard absence**                 | An absence of an Organization-scope type. It is created in **every** unit the person belongs to.                                                                                              |
| **Checklist**                        | A reusable list of everyday tasks (with descriptions, colour, optional guide), scheduled for a date and people. Sometimes called "quick task" or "everyday task" in the app.                  |
| **Individual / collaborative guide** | How a guide on a shift or checklist is completed: each person their own copy (individual), or the team one copy together (collaborative). Individual guides can require everyone to complete. |
| **Conflict**                         | A planning problem RiQS has detected, for example a shift with nobody assigned.                                                                                                               |
| **Change log**                       | The history of changes made to a shift after its date has passed.                                                                                                                             |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients. Can see and plan across **all organisations**. Does not create own absences or work on checklists.                                 |
| **Group Administrator** | Plans and oversees the units of the group's organisations. Can set up organisation-wide absence types.                                               |
| **Administrator**       | Plans across all units of the organisation. Approves absences.                                                                                       |
| **Power User**          | Runs the unit's planning: sets up shifts and checklists, plans the month, approves absences, resolves conflicts.                                     |
| **Management**          | Plans shifts and checklists for the unit, enters absences for others, approves or rejects the unit's absences. **Cannot approve their own absence.** |
| **Professional**        | Sees the plan and its conflicts, completes their shift tasks and checklists, requests their own absences. **Cannot plan or approve.**                |

### 3.1 Who sees how much

| Scope                              | Who                            |
| ---------------------------------- | ------------------------------ |
| **All organisations, all units**   | RiQS Administrator only        |
| **Own organisation(s), all units** | RiQS Admin, Group Admin, Admin |
| **Own unit**                       | Everyone                       |

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Shifts

| Action                                       | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| -------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See the own unit's shifts (with attachments) | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Create a shift                               | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Edit a shift                                 | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Copy a shift                                 | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Deactivate a shift                           | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download report                              | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete in the regular version                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete in audit-safe mode                    | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.2 Absences

| Action                                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ---------------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See absences of all users of the own unit            | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Create and edit absences for other users of the unit | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Copy absence details                                 | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Create own absence in own or primary unit            | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Approve or reject absences of the own unit           | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Approve own absence                                  | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Receive notifications on absence conflicts           | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Download report                                      | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete in the regular version                        | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete in audit-safe mode                            | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Activate / deactivate                                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.3 Shift schedule grid

| Action                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See the grid of all organisations    | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Assign shifts in all organisations   | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| See the grid of own organisation(s)  | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Assign shifts in own organisation(s) | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| See the grid of the own unit         | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Assign shifts in the own unit        | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.4 Checklists

| Action                        | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ----------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See checklists                | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Create and assign             | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Copy                          | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Work on assigned checklists   | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Download report               | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete in the regular version | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete in audit-safe mode     | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Activate / deactivate         | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.5 Other (not in the sheet; from the feature list and the app)

| Action                                             | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| -------------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Complete own shift tasks                           | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Resolve conflicts (change the shift or its people) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Set up Unit absence types                          | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Set up Organization absence types                  | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |

---

## 5. Flow

1. **Set up once:** a planner creates the shift definitions, absence types and checklists.
2. **Plan:** shifts are placed on the calendar: people, dates, times, repeat. Checklists the same way.
3. **Check:** while planning, RiQS checks whether the chosen people are already on an overlapping shift in the same unit, and warns. It also flags conflicts (§8).
4. **Do:** each morning, RiQS assigns that day's shift and checklist tasks to the people on duty. They appear in each person's Cockpit. People open the shift, work through the guide, fill in forms, and complete it.
5. **Follow up:** the calendar shows progress: done, partially done, or not done. Completed items show who completed them and when.

> **There is no separate "publish" step.** A plan is visible to the unit as soon as it is saved.

---

## 6. Shift rules

### 6.1 Creating a shift (definition)

| Item                                           | Rule                  |
| ---------------------------------------------- | --------------------- |
| Title                                          | Required              |
| Abbreviation                                   | Required              |
| Colour                                         | Optional              |
| Default time spans                             | Optional, one or more |
| Guide, documents, forms, interactive documents | Optional              |

- The order of shifts can be changed by dragging. The calendar uses this order.

### 6.2 Planning a regular shift

- **Choosing people is optional.** A shift can be saved without people, but it then shows as a **conflict**.
- The shift's default time spans are filled in.
- **Repeat:** daily, weekly, monthly or yearly, how often, and an end date.
- **Overlap warning:** if someone is already on an overlapping regular shift in the same unit, a warning is shown. It is **a warning only**; saving is still allowed.
  - Only **other regular shifts in the same unit** are checked.
  - **Working in two units on the same day is allowed.**

### 6.3 Special shifts

- Own title, date, colour, optional time, guide, documents or forms.
- **Equipment jobs:** choose maintenance or validation and pick the equipment. Only equipment with a maintenance/validation due today or later is offered. Pick the executing person or group.
- A special shift's time is **for information only** and never causes a conflict.

### 6.4 Repeat limits

| Type            | Maximum ahead |
| --------------- | ------------- |
| Daily, weekly   | 3 years       |
| Monthly, yearly | 10 years      |

### 6.5 Changing, copying and deleting

- For a repeating shift, choose: **this shift only**, or **all recurring shifts**.
- A shift can be copied to other dates. All shifts of one day can be copied at once.
- Changes to **shifts whose date has passed** are written to the **change log** (who, when, what). The log is kept only for past shifts.
- Deleted past shifts can be found again with the "deleted shift" filter.
- **Audit-safe mode:** only the RiQS Administrator can delete.

### 6.6 Shift schedule grid

- Each row is a person, each column a day.
- Cells show the shift abbreviation and colour, absences, and the number of special shifts.
- Filter by name or user status (active, inactive, all). Rows can be hidden and shown again.
- A shift can be dragged to another cell; it is assigned after confirmation.
- Downloaded as a PDF, containing exactly the people currently shown.

---

## 7. Absence rules

### 7.1 Absence types

| Scope            | Who can create                                         | Special                                                                                                          |
| ---------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| **Unit**         | RiQS Admin, Group Admin, Admin, Power User, Management | —                                                                                                                |
| **Organization** | RiQS Admin, Group Admin, Admin                         | Always a **fixed colour**. Absences of this type are created in **every unit** of the person (standard absence). |

### 7.2 Creating absences

- **Own absence** (in own or primary unit): Group Admin, Admin, Power User, Management, Professional. **Not RiQS Admin.**
- **Absences for others:** RiQS Admin, Group Admin, Admin, Power User, Management.
- Needed: affected user, type, start and end (full day, or with times for a partial day). Remarks and files are optional.

### 7.3 Absence statuses

```
Pending → Approved   or   Pending → Denied
```

- **Every new absence always starts as Pending**, no matter who created it.
- The responsible approver is notified (bell in the Shift Plan).
- **Denying requires a reason.**
- Other statuses: **Cancelled**, **Inactive**.
- The requester sees the outcome as a **red dot** next to the Shift Plan, with a message inside.

### 7.4 Who can approve

| Action                             | Who                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------- |
| Approve / deny the unit's absences | RiQS Admin, Group Admin, Admin, Power User, Management                          |
| Approve **own** absence            | RiQS Admin, Group Admin, Admin, Power User. **Not Management or Professional.** |

---

## 8. Conflicts

### 8.1 When a conflict arises

A shift or checklist is marked as a conflict when:

- an assigned person is **absent** at that time (approved or pending absence),
- an assigned person is **inactive**, or
- **nobody is assigned.**

### 8.2 Special rules

- A **partial-day absence** only counts if it overlaps the shift time.
- **Conflicts on past dates** are inactive and hidden by default.
- Special-shift times never cause conflicts.

### 8.3 Who can do what

- **See conflicts and get absence-conflict notifications:** everyone.
- **Resolve** (add people, change the shift, add remarks): RiQS Admin, Group Admin, Admin, Power User, Management.
- Once the cause is gone (for example a person is added), the conflict disappears.

---

## 9. Checklist rules

- **Create:** title, description, colour, optional guide, and a list of tasks.
- **Schedule:** checklist, date and people. Optional: "must be completed by all users", repeat.
- **A checklist cannot be scheduled on a past date.**
- **Who can work on it:** the assignees, **all roles except the RiQS Administrator**.
- **Deleting a checklist** removes only the definition. Already scheduled checklists stay on the calendar (§12).

---

## 10. Daily tasks and the Cockpit

- **Daily tasks are assigned automatically.** Once a day, RiQS assigns that day's shifts and checklists to the people on them. No manual assignment is needed.
- Cockpit items for shifts and checklists disappear **as soon as they are completed**, or **after 24 hours if not**.
- **A checklist stays in the Cockpit until its last task is done.**
- Completed items leave the Cockpit. A completed form can be opened later to read the answers.

---

## 11. Connected modules

| Module                                | Relation                                                               |
| ------------------------------------- | ---------------------------------------------------------------------- |
| **Cockpit**                           | Shows each person's shift tasks, checklists and absence decisions.     |
| **Process Guide**                     | Guides attached to shifts and checklists are completed from the plan.  |
| **Interactive documents, RiQS-Pedia** | Forms and documents attached to shifts and checklists.                 |
| **Equipment**                         | Special shifts for maintenance and validation are linked to equipment. |
| **Users**                             | Active/inactive status and roles decide who can be planned.            |
| **Configurator**                      | Where the guides used in shifts are built.                             |

---

## 12. Open questions (for the Product Owner)

1. **Management rights on absences:** the feature list says Management cannot copy, edit, delete or approve absences, and Professionals cannot copy them; the Roles & Rights sheet says they can. This document follows the sheet. Please confirm.
2. **Auto-approval:** should absences entered by a Power User or Administrator be approved straight away? Today every absence starts as Pending.
3. **Absence decisions in the Cockpit:** the feature list says outcomes show only in the Shift Plan (red dot), but the system also creates a Cockpit entry. Which is intended?
4. **Deleting a checklist** leaves its scheduled entries in the plan and Cockpit. Intended?
5. **Special-shift overlaps:** should two special shifts of the same person on the same day be flagged? Today only regular shifts count.
6. **"Publishing" a plan:** there is no draft or publish step today. Is one wanted?
