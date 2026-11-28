---
title: Idea Management – Business Rules
module: reporting-ideas
language: en
translation-of: reporting-ideas-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Idea Management (riqs-docs.selisecloud.com/reporting/ideas, last reviewed 2026-11-10)
  - Roles & Rights workbook, sheet "Ideas"
updated: 2026-11-28
---

# Idea Management – Business Rules

This document holds only the business rules for the Ideas tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

Idea Management is where staff post **suggestions to improve how work is done**, and where the **Ideas Officer** decides what happens to them.

- Anyone can post an idea, optionally **anonymously**.
- The Ideas Officer reviews the idea, assesses it, records a **decision** (implemented or not implemented) and closes it.
- Ideas are **visible to the whole unit** by default, so colleagues can see what has been suggested.
- An idea can be **requalified** as employee feedback when it is really a personal concern.

---

## 2. At a glance

| Item                 | Rule                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| **Board columns**    | New Idea → In Process → Implemented                                                                     |
| **Anonymous?**       | Optional (the writer chooses)                                                                           |
| **Handled by**       | Ideas Officer                                                                                           |
| **Can be set up at** | Organisation or unit                                                                                    |
| **Delete**           | RiQS Administrator in audit-safe mode; more roles at Organizational level in the regular version (§6.7) |

---

## 3. Key terms

| Term                  | Meaning                                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Idea (card)**       | One posted suggestion, shown as a card with a number, for example #12.                                                                        |
| **Ideas Officer**     | The person or people appointed to handle ideas. A **function role** on top of a normal role.                                                  |
| **Benefit**           | What the idea would improve.                                                                                                                  |
| **Target group**      | Who the idea is for.                                                                                                                          |
| **Decision**          | The officer's result for an idea: **implemented** or **not implemented**.                                                                     |
| **Requalify**         | Moving an idea to the **Employee Feedback** board with the Feedback switch. It cannot be undone.                                              |
| **Reporting level**   | How ideas are organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3). |
| **Active / inactive** | An inactive idea is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                                |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the ideas of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.      |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are mostly kept out.            |

---

## 4. Roles

| Role                    | What they typically do here                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients, appoints the officer when asked, can delete ideas. **Does not write, process or deactivate ideas.** |
| **Group Administrator** | Switches Ideas on, chooses the level, appoints the organisation-level officer, processes ideas.                       |
| **Administrator**       | Same as Group Administrator for the own organisation.                                                                 |
| **Power User**          | Appoints the unit's officer and, at unit levels, processes ideas and can requalify them.                              |
| **Management**          | Posts ideas, reads the unit's ideas, downloads overviews.                                                             |
| **Professional**        | Posts ideas and reads the unit's active ideas.                                                                        |
| **Ideas Officer**       | Reviews, assesses and decides on ideas, assigns To-Dos and guides, requalifies and closes.                            |

Who can be appointed as Ideas Officer: **Administrator, Power User, Management, Professional**.

---

## 5. Flow

```
Posted → In Process (assessed, implemented) → Implemented (with decision)
```

| Column          | What it means                                   | What moves it on                                    |
| --------------- | ----------------------------------------------- | --------------------------------------------------- |
| **New Idea**    | Posted, not yet reviewed.                       | The officer takes it up and drags it to In Process. |
| **In Process**  | Being assessed or implemented (To-Dos, guides). | Finished: drag to Implemented.                      |
| **Implemented** | Closed, with the officer's decision.            | Can be dragged back to In Process.                  |

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- **Only ideas can move to another board:** the officer can requalify an idea as employee feedback (§6.4).

### 5.2 Actions and deactivating

- To-Dos and guides can be added **only while the idea is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- A person with the right can **deactivate** an idea at any time. **This also deactivates the To-Dos and guides attached to it.**
- **Inactive ideas are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating

- **Every role except the RiQS Administrator can post an idea.** At all three levels Group Administrators and Administrators can post too.
- **Title and description are required.** The form also asks for the benefit, target group, feasibility and resource requirements, keywords and attachments.
- Attachments open in a preview inside RIQS.

### 6.2 Anonymity

- The writer can switch on **send anonymously**. The name is then hidden on the card, in the details and in the Excel download ("Anonymous").

### 6.3 Who sees an idea

- **Always:** the writer, the officers, and anyone with a To-Do or guide on it.
- Ideas are **visible to the whole unit** by default.
- **Unit without insight:** Group Administrators and Administrators do not see the unit's ideas.
- Inactive ideas are visible to everyone who can see the idea except Professionals. At Unit without insight, Group Administrators and Administrators do not see them either.

### 6.4 Requalify as employee feedback

- The officer can **requalify** an idea as employee feedback with the Feedback switch on the card.
- The card moves to the **Employee Feedback** board, in the matching column. It becomes **officer-only** there.
- **The person who posted it gets an email.**
- **This is the only move between boards, and the app offers no way to move it back.**

### 6.5 Deactivating

- Only the **Ideas Officer** can deactivate ideas. At **Organizational level** the Group Administrator and Administrator can too.
- **The RiQS Administrator cannot process or deactivate ideas.**

### 6.6 Notifications, search and download

- Ideas officers get **no email**, only the **New** badge. Each tab shows how many new reports are waiting.
- Search by word; filters such as status, date or keyword. An "inactive cards" view shows switched-off ideas.
- **Download:** an Excel overview of the board, or one idea. Professionals cannot download the overview.

### 6.7 Deleting

- **Audit-safe mode:** only the RiQS Administrator.
- **Regular version, Organizational level:** RiQS Administrator, Group Administrator, Administrator and Ideas Officer.
- **Regular version, unit levels:** RiQS Administrator only.
- Everyone else **deactivates** instead.

### 6.8 Setting up Ideas for a unit

- **Activate Ideas and choose the level:** RiQS Administrator, Group Administrator, Administrator. At **Unit without insight** the Power User can do it too.
- **Appoint the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator. At unit levels RiQS Administrator and Power User.
- **Change the officer:** the same people; at Organizational level the officer can also change the appointment.
- The appointed officer then sees the ideas of all units and organisations that the level gives them (§7.2).

---

## 7. Permissions

✅ = allowed · ❌ = not allowed. The Ideas Officer column is the function role, added on top of the person's main role.

### 7.1 Who processes, who deactivates and who requalifies

"Processes" means editing the idea, creating a To-Do, attaching a guide and moving the card.

| Level                | Who processes                                                                                           | Who deactivates                   | Who requalifies                   |
| -------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------- | --------------------------------- |
| Organizational       | Group Admin (all group organisations), Admin (own organisation), Ideas Officer. **Not** the Power User. | Group Admin, Admin, Ideas Officer | Group Admin, Admin, Ideas Officer |
| Unit with insight    | Group Admin, Admin, Ideas Officer, Power User (own unit only)                                           | Ideas Officer                     | Ideas Officer, Power User         |
| Unit without insight | Group Admin, Admin, Ideas Officer, Power User (own unit only)                                           | Ideas Officer                     | Ideas Officer, Power User         |

The RiQS Administrator never processes, deactivates or requalifies ideas.

### 7.2 Who sees which ideas

| Level                | Sees ideas of other units                                                                  | Sees active ideas of the own unit     | Sees inactive ideas                         |
| -------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------- | ------------------------------------------- |
| Organizational       | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), Ideas Officer | Everyone                              | Everyone except Professional                |
| Unit with insight    | RiQS Admin, Group Admin, Admin. The officer does **not** see other units.                  | Everyone                              | Everyone except Professional                |
| Unit without insight | RiQS Admin only                                                                            | Everyone except Group Admin and Admin | Officer, Power User, Management, RiQS Admin |

### 7.3 Everything else

| Action                                         | RiQS Admin | Group Admin | Admin | Ideas Officer | Power User | Management | Professional |
| ---------------------------------------------- | ---------- | ----------- | ----- | ------------- | ---------- | ---------- | ------------ |
| Post an idea                                   | ❌         | ✅          | ✅    | ✅            | ✅         | ✅         | ✅           |
| Choose anonymous when posting                  | ❌         | ✅          | ✅    | ✅            | ✅         | ✅         | ✅           |
| Download an overview (Org / Unit with insight) | ✅         | ✅          | ✅    | ✅            | ✅         | ✅         | ❌           |
| Download an overview (Unit without insight)    | ✅         | ❌          | ❌    | ✅            | ✅         | ✅         | ❌           |
| Delete, audit-safe mode                        | ✅         | ❌          | ❌    | ❌            | ❌         | ❌         | ❌           |
| Delete, regular version (Organizational)       | ✅         | ✅          | ✅    | ✅            | ❌         | ❌         | ❌           |
| Delete, regular version (unit levels)          | ✅         | ❌          | ❌    | ❌            | ❌         | ❌         | ❌           |

---

## 8. Open questions (for the Product Owner)

1. **Deleting outside audit-safe mode:** the sheet also allows Group Administrator, Administrator and officer at Organizational level; the feature list allows only the RiQS Administrator. This document follows the sheet, but this row is not yet confirmed.
2. **Other rights rows** (switching on at Unit without insight, creating, processing at unit level, deactivating, inactive ideas) differ between the sheet and the feature list. The Product Owner confirmed the sheet is right, and this document follows it.
3. **Officer email:** officers get an email only for new CIRS and hint reports. Is it intended that ideas officers get only the New badge?

---

## 9. Connected modules

| Module                | Relation                                                  |
| --------------------- | --------------------------------------------------------- |
| **Employee Feedback** | Where requalified ideas go (officer-only).                |
| **Open Items**        | "Create To-Do" on an idea creates a To-Do there.          |
| **Process Guide**     | "Attach guide" assigns a process guide from the idea.     |
| **Cockpit**           | To-Dos and guides appear in the assignee's Workflow-Navi. |
