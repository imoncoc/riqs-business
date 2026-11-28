---
title: Monitor – Business Rules
module: monitor
language: en
translation-of: monitor-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Monitoring (riqs-docs.selisecloud.com/monitor, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Monitor-Training-Guide-To-Dos"
updated: 2026-11-28
---

# Monitor – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

A practice has things that must be checked again and again: the fridge temperature, the emergency kit, the cleaning of a room, the sterilisation log.
Monitor turns these into **control tasks** that appear on the unit's calendar on the right days.
On the day, a responsible person records how well the task was fulfilled (for example 80%), who did the work, and any remarks.

Management sees at a glance what has been checked, what has not, and the fulfilment level of the whole unit.

### 1.1 Which one to use

| Use               | When…                                                                               | Example                                       |
| ----------------- | ----------------------------------------------------------------------------------- | --------------------------------------------- |
| **Process Guide** | a job has several steps that people must work through                               | "Morning opening: 8 steps"                    |
| **Monitor**       | you want to check regularly how well something is done, with a score from 0 to 100% | "Fridge temperature checked: daily"           |
| **Open Items**    | one thing must be done by one date                                                  | "Replace the broken lamp in room 2 by Friday" |

Rule of thumb: many steps → Process Guide. A score → Monitor. A single job → Open Items.
If a check shows a problem, a To-Do can be created from it (§8).

---

## 2. Key terms

| Term                              | Meaning                                                                                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Control task list (Task list)** | A set of control tasks for one topic, built in the Configurator (Monitor tab).                                                                              |
| **Control task**                  | One check in the list, with a text, an optional keyword and a scale. The default scale is 0–100% in steps of 20%, labelled from "Incomplete" to "Complete". |
| **Schedule (assign)**             | Putting selected control tasks on a unit's calendar, once (due date) or repeating.                                                                          |
| **Answer (control)**              | Recording the result on the day: fulfilment level, executing user(s), remarks.                                                                              |
| **Controlled / Uncontrolled**     | A task that has been answered / has not been answered yet.                                                                                                  |
| **Fulfilment level**              | The score given when answering. The overview shows the average.                                                                                             |
| **Executing user**                | The person who actually did the work being checked.                                                                                                         |
| **Distinct list**                 | One row per schedule (the whole series).                                                                                                                    |

### 2.1 Statuses

| Status                | Meaning                                    |
| --------------------- | ------------------------------------------ |
| **Due · date**        | Scheduled, not answered yet (uncontrolled) |
| **Completed · date**  | Answered (controlled)                      |
| **Active / Inactive** | Whether the schedule is still running      |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                                                                    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients. Can schedule, answer and delete in any unit.                                                                                            |
| **Group Administrator** | Oversees control tasks across the organisations of the group.                                                                                             |
| **Administrator**       | Oversees control tasks across the units of the organisation.                                                                                              |
| **Power User**          | Sets up the unit's control plan, answers the daily checks, follows the fulfilment level, deletes old schedules.                                           |
| **Management**          | Schedules and updates control tasks for the unit, answers them, switches schedules active/inactive, looks at the overview and reports. **Cannot delete.** |
| **Professional**        | **No access to Monitor.** Takes part through To-Dos created from a control task.                                                                          |

> **Important:** Management and Power User can do almost the same things. The only difference: **Management cannot delete.**

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Scheduling and administration

| Action                           | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| -------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Schedule control tasks           | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| See control tasks                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Update a schedule                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Activate / deactivate a schedule | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.2 Deleting

| Action                                                 | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Delete in the regular version                          | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Delete in audit-safe mode (not yet assigned to anyone) | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Delete in audit-safe mode (once assigned)              | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.3 Answering, To-Dos and reports

| Action                             | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ---------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Answer a control task              | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Edit an answer                     | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Create a To-Do from a control task | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Create reports and overviews       | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.4 Other (not in the sheet; from the feature list and the app)

| Action                                  | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| --------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See the Monitor overview                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Build control task lists (Configurator) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

---

## 5. Flow

```
Build list (Configurator) → Schedule → Due on the day → Answer (controlled) → Review / report
                                          └─ not answered → moved to next day (optional) + email
```

1. **Build:** a control task list is built in the Configurator (Monitor tab).
2. **Schedule:** pick the unit, category, sub-category, topic and list(s); set a due date or a repeat; choose the email rules; then pick which control tasks to include.
3. **Due:** RiQS creates one task per date. It appears in that day's overview.
4. **Answer:** on the day, a responsible person saves the fulfilment level, executing user(s) and remarks. The task is now controlled.
5. **Not answered:** if the rule is on, the task moves to the next day and the chosen people get an email (§7).
6. **Review:** the overview shows progress and key figures. Lists can be filtered and downloaded (§9).

---

## 6. Scheduling rules

### 6.1 What is needed

| Item              | Rule                                                                              |
| ----------------- | --------------------------------------------------------------------------------- |
| Unit              | Required. A Power User can only schedule for their own units.                     |
| Category          | Required. From the unit's own categories.                                         |
| Sub-category      | Required _(a request to make it optional is open, §12)_                           |
| Topic             | One or more                                                                       |
| Control task list | One or more; only lists of that unit and topic                                    |
| Control tasks     | One or more (or all) from the list                                                |
| Date              | A single due date, **or** a repeat                                                |
| Controller        | **None.** No "controller" is picked when scheduling. Whoever answers is recorded. |

### 6.2 Repeating

| Type    | Maximum length |
| ------- | -------------- |
| Daily   | 3 years        |
| Weekly  | 3 years        |
| Monthly | 10 years       |
| Yearly  | 10 years       |

- You set how often (for example every 2 weeks), which week days, and the start and end date.
- **Weekends can be skipped.**
- One separate task is created for each date.

### 6.3 Other rules

- Changing the unit in the schedule form clears category, lists, email rules and selection.
- Updating a schedule takes effect **from today**. No second schedule is created.
- When updating, **unit, topic and list are fixed.** Category, email rules, dates and which control tasks are included can change.
- To pause a schedule, set it to **Inactive**. Today this is done one row at a time.

---

## 7. Answering, emails and moving to the next day

### 7.1 Answering

- A task can be answered **only on its scheduled date**, and its answer can be edited only on that date. Other days show: _"Task can be answered on the scheduled date only"_.
- **The executing user is required.** If nobody specific was assigned, all users of the unit can be picked.
- The fulfilment level comes from the list's scale (default 0–100% in steps of 20%).
- Remarks are optional.
- Leaving with unsaved changes asks for confirmation.

### 7.2 Email notifications (chosen when scheduling)

| Rule                                           | When                                                | Who gets it                                                                   |
| ---------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Mail if task is not checked**                | Not answered on its day                             | The people chosen for this rule                                               |
| **E-mail if fulfilment is below a percentage** | The given fulfilment level is below that percentage | The people chosen for this rule                                               |
| **Move unchecked task to next day**            | Not answered on its day                             | The task moves to the next day. The chosen people get **one email per move**. |

### 7.3 What Monitor does not do

- Control tasks are **not shown in the Cockpit.** People must open Monitor.

---

## 8. To-Dos from control tasks

- When a check shows a problem, a To-Do can be created from that control task.
- The To-Do is pre-filled with the task details. Pick the people and due date, then save.
- The To-Do is created in **Open Items** and sent to the chosen people.
- Who can: RiQS Admin, Group Admin, Admin, Power User, Management. A Professional cannot create one, but can be given one.

---

## 9. Review and reports

### 9.1 Overview figures

- Progress: controlled tasks vs. total
- Number of assigned tasks
- Fulfilment level of all tasks
- Number of controlled tasks, and their fulfilment level
- Number of uncontrolled tasks

### 9.2 Views and filters

- **Views:** all, controlled only, uncontrolled only.
- **Filters:** date range, minimum/maximum fulfilment, topic, category, users, interval.
- **Lists:** distinct control tasks (one row per series), or all control tasks.

### 9.3 Downloading a report

- Downloaded as an Excel file.
- From the overview: the reporting list. From the list tab: the task list.

---

## 10. Deleting

- **Management and Professionals cannot delete control tasks.**
- In the regular version: RiQS Admin, Group Admin, Admin and Power User can delete.
- **In audit-safe mode:**
  - Tasks not yet assigned to anyone: RiQS Admin, Group Admin, Admin and Power User can delete.
  - Once assigned: **only the RiQS Administrator.**
- Deleting a repeating task asks which ones:
  - **Only this one** (Selected monitoring tasks), or
  - **Present and future tasks**.
- Several rows can be deleted at once in the list of all tasks.
- Changes apply from today.

---

## 11. Unit scope

- Monitor always works on the **unit selected at the top**.
- A Power User only sees and schedules for the units they belong to.
- An Administrator oversees all units of the organisation; a Group Administrator all organisations of the group.
- The RiQS Administrator can work in any unit.
- Categories and sub-categories belong to the unit.

---

## 12. Open questions (for the Product Owner)

1. **Management and the list of control tasks:** the Roles & Rights sheet lets Management see and edit control tasks; the feature list says Management cannot see the list. This document follows the sheet. Should the feature list be corrected?
2. **Professional and To-Dos from control tasks:** the feature list says a Professional can complete "the To-Do linked to a control task". Does completing that To-Do also answer the control task, or are they separate?
3. **Controller:** the feature list still describes picking a Controller when scheduling. The app no longer has this field. Is the feature list out of date?
4. **Sub-category required:** a request to make it optional is open. Will it change?
5. **Reminder before a series ends:** requested but not built. Is it planned?
6. **Activating/deactivating several schedules at once:** today one row at a time. This is planned.

---

## 13. Connected modules

| Module                        | Relation                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| **Configurator**              | Control task lists and their scales are built on the Monitor tab.                     |
| **Open Items**                | A To-Do can be created from a control task, for example when a check shows a problem. |
| **Organisation & units**      | The categories and sub-categories used when scheduling belong to the unit.            |
| **Process Guide, Open Items** | The other two ways to give people work (see §1.1).                                    |
| **Cockpit**                   | Control tasks are not shown here.                                                     |
