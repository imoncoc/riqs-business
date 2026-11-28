---
title: Complaint Management – Business Rules
module: reporting-complaints
language: en
translation-of: reporting-complaints-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Complaint Management (riqs-docs.selisecloud.com/reporting/complaints, last reviewed 2026-11-10)
  - Roles & Rights workbook, sheet "Complaint"
updated: 2026-11-28
---

# Complaint Management – Business Rules

This document holds only the business rules for the Complaints tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

Complaint Management is where complaints from **patients, customers, suppliers or partners** are recorded and followed up until they are answered and closed.

- The **Complaint Officer** reviews each complaint, decides what to do and closes it.
- A complaint can be reported **anonymously**. Separately, the complainant's contact details can be left out.
- The officer turns a complaint into real actions: a **To-Do** or a **process guide**.

---

## 2. At a glance

| Item                 | Rule                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------ |
| **Board columns**    | New Complaint → In Progress → Complete                                               |
| **Anonymous?**       | Optional (the writer chooses)                                                        |
| **Handled by**       | Complaint Officer                                                                    |
| **Can be set up at** | Organisation or unit                                                                 |
| **Delete**           | RiQS Administrator only in audit-safe mode; more roles in the regular version (§6.7) |

---

## 3. Key terms

| Term                                  | Meaning                                                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Complaint (card)**                  | One recorded complaint, shown as a card with a number, for example #12.                                                                            |
| **Complaint Officer**                 | The person or people appointed to handle complaints. A **function role** on top of a normal role.                                                  |
| **Affected party**                    | Who the complaint is about: customer or patient, supplier, business client, or other.                                                              |
| **Transmitted via**                   | How the complaint came in: email, in person, by phone, or other.                                                                                   |
| **Complainant**                       | The person who complained. Their contact details can be included or left out.                                                                      |
| **Complaint only visible to officer** | A switch on the complaint. On: only the officers, the Power User, the RiQS Administrator and the writer see it.                                    |
| **Responsible user**                  | The person named to write the response remarks.                                                                                                    |
| **Reporting level**                   | How complaints are organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3). |
| **Active / inactive**                 | An inactive complaint is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                                |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the complaints of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.           |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are mostly kept out.                 |

---

## 4. Roles

| Role                    | What they typically do here                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients, appoints the officer when asked, can delete complaints. **Does not write complaints.**                      |
| **Group Administrator** | Switches Complaints on, chooses the level, appoints the organisation-level officer, handles complaints at organisation level. |
| **Administrator**       | Same as Group Administrator for the own organisation.                                                                         |
| **Power User**          | Appoints the unit's officer, handles complaints at unit level, can switch "only visible to officer".                          |
| **Management**          | Writes complaints, reads the unit's complaints, downloads overviews. At Unit without insight also handles complaints.         |
| **Professional**        | Writes complaints and sees the unit's active complaints.                                                                      |
| **Complaint Officer**   | Reviews, handles, answers and closes complaints. Can switch "only visible to officer".                                        |

Who can be appointed as Complaint Officer: **Administrator, Power User, Management, Professional**.

---

## 5. Flow

```
Reported → In Progress (actions, response) → Complete
```

1. **Report:** anyone allowed (every role except the RiQS Administrator) fills in a short form. The card appears in **New Complaint**. By default the users of the unit can see it.
2. **Handle:** the officer drags the card to **In Progress** and acts:
   - **Create To-Do:** a task for a colleague.
   - **Attach guide:** a process guide someone must follow.
   - Responsible users write their **response remarks**.
3. **Close:** the officer drags the card to **Complete**. It can be reopened by dragging it back to In Progress.

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- Complaints **cannot be copied or moved to another board**.

### 5.2 Actions and deactivating

- To-Dos and guides can be added **only while the complaint is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- A person with the right can **deactivate** a complaint at any time (for example a duplicate). **This also deactivates the To-Dos and guides attached to it.**
- **Inactive complaints are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating

- **Every role except the RiQS Administrator can create a complaint.** At all three levels Group Administrators and Administrators can create too.
- **Title and description are required.** The form also asks for the affected party, how the complaint was transmitted, keywords and the complainant's contact details (or the choice to leave them out).
- When contact details are included, **first name, last name and email are required**; company and phone are optional.
- Files can be attached. Attachments open in a preview inside RIQS.

### 6.2 Anonymity

- The writer can switch on **send anonymously**. The name is then hidden on the card, in the details and in the Excel download ("Anonymous").
- This is separate from the complainant's contact details, which can be left out too.

### 6.3 Who sees a complaint

- **Always:** the writer, the officers, and anyone with a To-Do or guide on it.
- By default **the users of the unit see active complaints**.
- **Complaint only visible to officer:**
  - Only the **Complaint Officer and the Power User** can switch it on or off.
  - When it is on, only the officers, the Power User, the RiQS Administrator and the writer see the complaint.
- **Unit without insight:** Group Administrators and Administrators do not see the complaints of other units of the organisation.
- Inactive complaints are visible to everyone except Professionals.

### 6.4 Response remarks

- A **responsible user** can edit the response remarks **only while the complaint is In Progress**.

### 6.5 Notifications

- Complaint officers get **no email**. They see only the **New** badge, and each tab shows how many new reports are waiting.
- To-Dos created from a complaint follow the normal To-Do notifications.

### 6.6 Search and download

- Search by word; filters such as status, date or keyword. An "inactive cards" view shows switched-off complaints.
- **Download:** an Excel overview of the board, or one complaint. Professionals cannot download the overview.

### 6.7 Deleting

- **Audit-safe mode:** only the RiQS Administrator.
- **Regular version:** the RiQS Administrator and the Complaint Officer. At Organizational level also the Group Administrator and Administrator. At unit levels also the Power User.
- Everyone else **deactivates** instead.

### 6.8 Setting up Complaints for a unit

- **Activate Complaints and choose the level:** RiQS Administrator, Group Administrator, Administrator.
- **Appoint the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator. At Unit with insight also the Power User. At Unit without insight the RiQS Administrator and the Power User.
- **Change the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator and the officer. At Unit with insight RiQS Administrator, Group Administrator and Administrator. At Unit without insight RiQS Administrator and Power User.

---

## 7. Permissions

✅ = allowed · ❌ = not allowed. The Complaint Officer column is the function role, added on top of the person's main role.

### 7.1 Who processes and who deactivates

"Processes" means editing the complaint, creating a To-Do, attaching a guide and moving the card.

| Level                | Who processes                                                | Who deactivates                       |
| -------------------- | ------------------------------------------------------------ | ------------------------------------- |
| Organizational       | Group Admin, Admin, Complaint Officer, Power User (own unit) | Group Admin, Admin, Complaint Officer |
| Unit with insight    | Complaint Officer, Power User                                | Group Admin, Admin, Complaint Officer |
| Unit without insight | Complaint Officer, Power User, Management                    | Complaint Officer, Power User         |

The RiQS Administrator never processes complaints.

### 7.2 Who sees which complaints

| Level                | Sees complaints of other units                                                                 | Sees active complaints of the own unit |
| -------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------- |
| Organizational       | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), Complaint Officer | Everyone                               |
| Unit with insight    | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), Complaint Officer | Everyone                               |
| Unit without insight | RiQS Admin only                                                                                | Everyone                               |

### 7.3 Everything else

| Action                                         | RiQS Admin | Group Admin | Admin | Complaint Officer | Power User | Management | Professional |
| ---------------------------------------------- | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | ------------ |
| Create a complaint                             | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |
| Choose anonymous when creating                 | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |
| Switch "only visible to officer" on / off      | ❌         | ❌          | ❌    | ✅                | ✅         | ❌         | ❌           |
| See a complaint that is officer-only           | ✅         | ❌          | ❌    | ✅                | ✅         | ❌         | ❌           |
| Download an overview (Org / Unit with insight) | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Download an overview (Unit without insight)    | ✅         | ❌          | ❌    | ✅                | ✅         | ✅         | ❌           |

---

## 8. Open questions (for the Product Owner)

1. **Rights sheet vs feature list:** they disagree in places (for example who processes at Unit with insight, and who deactivates). This document follows the sheet, which was confirmed for most rows.
2. **Officer at "Unit with insight":** the sheet lets the Complaint Officer see the complaints of all units of the organisation, also at Unit with insight. Is that intended for a unit-level officer?
3. **Officer email:** complaint officers get only the New badge, no email. Is that intended?

---

## 9. Connected modules

| Module            | Relation                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| **Open Items**    | "Create To-Do" on a complaint creates a To-Do there.                        |
| **Process Guide** | "Attach guide" assigns a process guide from the complaint.                  |
| **Cockpit**       | To-Dos from complaints appear in Workflow-Navi under the complaint's title. |
