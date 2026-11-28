---
title: Employee Feedback – Business Rules
module: reporting-employee-feedback
language: en
translation-of: reporting-employee-feedback-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Employee Feedback (riqs-docs.selisecloud.com/reporting/employee-feedback, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Feedback"
updated: 2026-11-28
---

# Employee Feedback – Business Rules

This document holds only the business rules for the Employee Feedback tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

Employee Feedback is a **confidential channel** for personal concerns, wishes or problems at work, for example "my workload is too high" or "there is a conflict in our team". These are not incidents and not ideas.

- The **Feedback Officer** follows each feedback up.
- Besides the writer, only the officers and a few administrative roles can read it. **Management and Professionals never see other people's feedback.**
- The writer can limit a feedback to the officers only.
- Older screens and documents may call this board "Another message" or "Employee Management".

---

## 2. At a glance

| Item                 | Rule                                    |
| -------------------- | --------------------------------------- |
| **Board columns**    | Assignment → In Progress → Completed    |
| **Anonymous?**       | Optional (the writer chooses)           |
| **Handled by**       | Feedback Officer                        |
| **Can be set up at** | Organisation or unit                    |
| **Delete**           | RiQS Administrator only, at every level |

---

## 3. Key terms

| Term                                 | Meaning                                                                                                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feedback (card)**                  | A personal concern, wish or problem raised by a staff member, shown as a numbered card.                                                                                         |
| **Feedback Officer**                 | The person or people appointed to handle feedback. A **function role** on top of a normal role.                                                                                 |
| **Implementation proposal**          | The writer's own suggestion for how to solve it.                                                                                                                                |
| **Responsible for response**         | The person named to answer the feedback.                                                                                                                                        |
| **Feedback only visible to officer** | A switch on the feedback. On: only the officers, the RiQS Administrator and the writer. Off: also the Power User and the administrators who may see the unit's feedback (§7.2). |
| **Reporting level**                  | How feedback is organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3).                                 |
| **Active / inactive**                | An inactive feedback is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                                                              |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------- |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the feedback of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.         |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are kept out.                      |

---

## 4. Roles

| Role                    | What they typically do here                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**  | Supports clients, appoints the officer when asked, can delete feedback. **Does not write or process feedback.**                      |
| **Group Administrator** | Switches Employee Feedback on, chooses the level, appoints the organisation-level officer, processes feedback at organisation level. |
| **Administrator**       | Same as Group Administrator for the own organisation.                                                                                |
| **Power User**          | Appoints the unit's officer; reads and processes feedback at unit levels.                                                            |
| **Management**          | Raises feedback; downloads the overview at Unit with insight.                                                                        |
| **Professional**        | Raises feedback and sees only their own.                                                                                             |
| **Feedback Officer**    | Reviews, responds to and closes feedback.                                                                                            |

Who can be appointed as Feedback Officer: **Power User, Management, Professional**. (Unlike the other report types, the Administrator is not on this list.)

---

## 5. Flow

```
Assignment → In Progress (handled, response) → Completed
```

| Column          | What it means                                                           | What moves it on                                    |
| --------------- | ----------------------------------------------------------------------- | --------------------------------------------------- |
| **Assignment**  | New feedback, waiting to be assigned. The content can still be updated. | The officer assigns it and drags it to In Progress. |
| **In Progress** | Being handled. The responsible person can write response remarks.       | Resolved: drag to Completed.                        |
| **Completed**   | Closed.                                                                 | Can be dragged back to In Progress.                 |

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- Feedback cannot move to another board.

### 5.2 Actions and deactivating

- To-Dos and guides can be added **only while the feedback is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- A person with the right can **deactivate** feedback at any time. **This also deactivates the To-Dos and guides attached to it.**
- **Inactive feedback is read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating

- **Every role except the RiQS Administrator can write feedback.** At **Unit without insight** Group Administrators and Administrators cannot either.
- **Title and short description are required.** The form also asks for an implementation proposal, keywords and attachments.
- The writer gets a **confirmation email**.

### 6.2 Anonymity and who may read it

- The writer can switch on **send anonymously**. The name is then hidden.
- **Feedback only visible to officer:** the writer can set this switch **when creating** the feedback, and every role that can write feedback may do so. Whether the officer may change it later is open (§8).
- **Planned:** the switch will move into the creation form, directly below "Send anonymously", off by default, so the writer decides who may read it (for example when reporting bullying). Today it is still on the feedback details.

### 6.3 Who sees feedback

- **Feedback is never shown to all staff.** Management and Professionals see only their own.
- Everyone who writes feedback sees **their own** feedback.
- The officers, the RiQS Administrator, the Power User (unit levels) and the Group Administrator and Administrator (Organizational level and Unit with insight) see the unit's feedback, **unless it is officer-only**.
- **Ideas requalified** by the Ideas Officer arrive on this board and are **officer-only**. Their writer gets an email.

### 6.4 Editing rules

- The **content** of a feedback can only be updated while it is in **Assignment**.
- A **responsible person** can edit response remarks **only while it is In Progress**.

### 6.5 Notifications

- The writer gets a confirmation email. Feedback officers get **no email**, only the **New** badge; each tab shows how many new reports are waiting.

### 6.6 Search and download

- Search by word; filters such as status or date. An "inactive cards" view shows switched-off feedback.
- **Download:** an Excel overview of the board. Who may download is in §7.3.

### 6.7 Deleting

- **Only the RiQS Administrator** can delete feedback, at every level and in every mode. Everyone else **deactivates** instead.

### 6.8 Setting up Employee Feedback for a unit

- **Activate it and choose the level:** RiQS Administrator, Group Administrator, Administrator.
- **Appoint or change the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator. At unit levels RiQS Administrator and Power User.
- The appointed officer sees the feedback of all units of the organisations at Organizational level, and of the own unit at unit levels.

---

## 7. Permissions

✅ = allowed · ❌ = not allowed. The Feedback Officer column is the function role, added on top of the person's main role.

### 7.1 Who processes and who deactivates

"Processes" means editing, creating a To-Do, attaching a guide and moving the card. Deactivating follows the same people.

| Level                | Who processes and deactivates        |
| -------------------- | ------------------------------------ |
| Organizational       | Group Admin, Admin, Feedback Officer |
| Unit with insight    | Feedback Officer, Power User         |
| Unit without insight | Feedback Officer, Power User         |

The RiQS Administrator never processes feedback.

### 7.2 Who sees which feedback

| Level                | Sees feedback of other units                                              | Sees all feedback of the own unit                           | Sees inactive feedback                                       |
| -------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| Organizational       | RiQS Admin, Group Admin, Admin, Feedback Officer                          | RiQS Admin, Group Admin, Admin, Feedback Officer            | RiQS Admin, Group Admin, Admin, Feedback Officer             |
| Unit with insight    | RiQS Admin, Group Admin, Admin. The officer does **not** see other units. | Group Admin, Admin, Feedback Officer, Power User            | RiQS Admin, Group Admin, Admin, Feedback Officer, Power User |
| Unit without insight | RiQS Admin only                                                           | Feedback Officer, Power User. Group Admin and Admin do not. | RiQS Admin, Feedback Officer, Power User                     |

Everyone sees the feedback they wrote themselves.

### 7.3 Everything else

| Action                                              | RiQS Admin | Group Admin | Admin | Feedback Officer | Power User | Management | Professional |
| --------------------------------------------------- | ---------- | ----------- | ----- | ---------------- | ---------- | ---------- | ------------ |
| Write feedback (Organizational / Unit with insight) | ❌         | ✅          | ✅    | ✅               | ✅         | ✅         | ✅           |
| Write feedback (Unit without insight)               | ❌         | ❌          | ❌    | ✅               | ✅         | ✅         | ✅           |
| Set "only visible to officer" when writing          | ❌         | ✅          | ✅    | ✅               | ✅         | ✅         | ✅           |
| See feedback that is officer-only                   | ✅         | ❌          | ❌    | ✅               | ❌         | ❌         | ❌           |
| Download overview (Organizational)                  | ✅         | ✅          | ✅    | ✅               | ❌         | ❌         | ❌           |
| Download overview (Unit with insight)               | ✅         | ✅          | ✅    | ✅               | ✅         | ✅         | ❌           |
| Download overview (Unit without insight)            | ✅         | ❌          | ❌    | ✅               | ✅         | ❌         | ❌           |
| Delete (any level)                                  | ✅         | ❌          | ❌    | ❌               | ❌         | ❌         | ❌           |

---

## 8. Open questions (for the Product Owner)

1. **Processing at Unit with insight:** the feature list also lets Management process; the sheet does not. This document follows the sheet.
2. **Planned switch in the creation form:** when it moves there, should the officer still be able to change it later?
3. **Officer email:** officers get an email only for new CIRS and hint reports. Is it intended that Feedback officers get only the New badge?
4. **Sheet inconsistency:** at Unit without insight the sheet shows Group Administrator and Administrator may set the officer-only switch while writing, yet cannot write feedback there. This document keeps both as the sheet gives them.

---

## 9. Connected modules

| Module            | Relation                                                      |
| ----------------- | ------------------------------------------------------------- |
| **Ideas**         | Ideas can be requalified as feedback and arrive officer-only. |
| **Open Items**    | "Create To-Do" on feedback creates a To-Do there.             |
| **Process Guide** | "Attach guide" assigns a process guide from the feedback.     |
| **Cockpit**       | To-Dos and guides appear in the assignee's Workflow-Navi.     |
