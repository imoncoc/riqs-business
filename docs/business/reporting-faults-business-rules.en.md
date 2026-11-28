---
title: Fault Management – Business Rules
module: reporting-faults
language: en
translation-of: reporting-faults-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Fault Management (riqs-docs.selisecloud.com/reporting/faults, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheets "Faults" and "Organisation & Unit"
updated: 2026-11-28
---

# Fault Management – Business Rules

This document holds only the business rules for the Faults tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

Fault Management is the unit's **fault log for devices and equipment**. When a device shows wrong values or stops working, staff report it, and the **Fault Officer** and the people responsible for the device get it fixed.

- A fault report points to a **device from the Equipment module**, so the officer immediately sees its details (serial number, location, maintenance dates).
- Faults are sorted into **malfunction groups** (for example "IT" or "Medical devices"), which the unit sets up in advance.
- The **people responsible for a device** in the Equipment module can also handle its faults, even without the officer role.
- **Fault reports are never anonymous.**

---

## 2. At a glance

| Item                 | Rule                                                    |
| -------------------- | ------------------------------------------------------- |
| **Board columns**    | New Fault → Fault Clearance → Completed                 |
| **Anonymous?**       | Never                                                   |
| **Handled by**       | Fault Officer and the people responsible for the device |
| **Can be set up at** | Organisation or unit                                    |
| **Delete**           | RiQS Administrator only                                 |

---

## 3. Key terms

| Term                           | Meaning                                                                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Fault (card)**               | A malfunction of a device or piece of equipment, shown as a numbered card.                                                                     |
| **Fault Officer**              | The person or people appointed to handle faults. A **function role** on top of a normal role.                                                  |
| **Malfunction group**          | A category of faults, set up per unit. Older documents call it a "fault group".                                                                |
| **Urgency**                    | Low, Medium, High or Critical.                                                                                                                 |
| **Contact person**             | Who to ask about the fault.                                                                                                                    |
| **Responsible for the device** | Users named as responsible for a device in the Equipment module. They can see, process and deactivate its faults and download the overview.    |
| **Send fault only to officer** | A switch on the fault. On: only the Fault Officers, the Power User, the RiQS Administrator and the writer see it.                              |
| **Reporting level**            | How faults are organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3). |
| **Active / inactive**          | An inactive fault is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                                |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                   |
| ----------------------------------- | ----------------------------------------------------------------------------------------- |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the faults of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.       |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are kept out.                    |

---

## 4. Roles

| Role                              | What they typically do here                                                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**            | Supports clients, appoints the officer when asked, can delete faults. **Does not report or process faults.**                                                          |
| **Group Administrator**           | Switches Faults on, chooses the level, appoints the organisation-level officer, sets up malfunction groups; processes and deactivates faults at Organizational level. |
| **Administrator**                 | Same as Group Administrator for the own organisation, except that at Organizational level the Administrator processes faults but cannot deactivate them.              |
| **Power User**                    | Appoints the unit's officer, sets up malfunction groups, can restrict a fault to officers.                                                                            |
| **Management / Professional**     | Report faults. Process or deactivate a fault only when responsible for its device.                                                                                    |
| **Person responsible for device** | Processes and deactivates the faults of their device and downloads the overview.                                                                                      |
| **Fault Officer**                 | Reviews, clears and closes faults; sets up malfunction groups.                                                                                                        |

Who can be appointed as Fault Officer: **Power User, Management, Professional**.

---

## 5. Flow

```
Reported → Fault Clearance (repair, To-Dos, guides, service partner) → Completed
```

| Column              | What it means                                  | What moves it on                                               |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------- |
| **New Fault**       | Reported, not yet handled.                     | The officer starts the repair and drags it to Fault Clearance. |
| **Fault Clearance** | Being fixed (To-Dos, guides, service partner). | Fixed: drag to Completed.                                      |
| **Completed**       | Closed.                                        | Can be dragged back to Fault Clearance.                        |

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- Faults cannot move to another board.

### 5.2 Actions and deactivating

- To-Dos and guides can be added **only while the fault is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- A person with the right can **deactivate** a fault at any time. **This also deactivates the To-Dos and guides attached to it.**
- **Inactive faults are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating

- **Every role except the RiQS Administrator can report a fault.** At **Unit without insight** Group Administrators and Administrators cannot either.
- **Title and description are required.** The form also asks for the urgency, the device (from Equipment), the malfunction group, a contact person and remarks.
- The details show the device's serial number, internal number, UDI number, location, exact location, and last and next maintenance and validation dates.

### 6.2 Who sees a fault

- **Always:** the writer, the officers, and the people responsible for the device.
- The unit setting **Report visibility for fault management** decides whether new faults are visible to the whole unit or restricted.
- **Send fault only to officer:** only the **Fault Officer and the Power User** can switch it on or off. When it is on, only the officers, the Power User, the RiQS Administrator and the writer see the fault.
- **Unit without insight:** Group Administrators and Administrators do not see the unit's faults.
- **Professionals** see inactive faults, and faults under a visibility restriction, only when they are responsible for the device.

### 6.3 People responsible for the device

- They can **see, process and deactivate** the faults of their device and **download the overview**, even without the officer role. Processing means editing; the card moves as usual.
- This applies to Power Users, Management and Professionals alike, and at every level.

### 6.4 Malfunction groups

- The unit sets up malfunction groups in advance. They can be chosen when reporting a fault.
- Administrators, Power Users and Fault Officers manage them at every level. **Management and Professionals can do so only when they are Fault Officers.**
- **Cloning** groups from another unit needs the organisation-level Fault Officer role, or an administrator.
- A group that is **already used in a fault report cannot be deleted**; switch it off instead.

### 6.5 Notifications

- Fault officers get **no email**, only the **New** badge; each tab shows how many new reports are waiting.

### 6.6 Search and download

- Search by word; filters such as status, date or urgency. An "inactive cards" view shows switched-off faults.
- **Download:** an Excel overview of the board. Who may download is in §7.3.

### 6.7 Deleting

- **Only the RiQS Administrator** can delete a fault report, at every level. Everyone else **deactivates** instead.

### 6.8 Setting up Faults for a unit

- **Activate Faults and choose the level:** RiQS Administrator, Group Administrator, Administrator.
- **Appoint or change the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator. At unit levels RiQS Administrator and Power User.
- At Organizational level the appointed officer sees the faults of all units of the organisations. At unit levels the officer sees the faults of the own unit.

---

## 7. Permissions

✅ = allowed · ❌ = not allowed. The Fault Officer column is the function role, added on top of the person's main role. "Responsible" means the person is responsible for the device in the Equipment module.

### 7.1 Who processes and who deactivates

"Processes" means editing the fault, creating a To-Do, attaching a guide and moving the card.

| Level                | Who processes                                                                          | Who deactivates                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Organizational       | Group Admin, Admin, Fault Officer; Power User, Management, Professional if responsible | Group Admin, Fault Officer; Power User, Management, Professional if responsible. **Not** the Admin. |
| Unit with insight    | Fault Officer; Power User, Management, Professional if responsible                     | Fault Officer; Power User, Management, Professional if responsible                                  |
| Unit without insight | Fault Officer; Power User, Management, Professional if responsible                     | Fault Officer; Power User, Management, Professional if responsible                                  |

The RiQS Administrator never processes faults.

### 7.2 Who sees which faults

| Level                | Sees faults of other units                                                                 | Sees all faults of the own unit                                                                |
| -------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Organizational       | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), Fault Officer | Everyone                                                                                       |
| Unit with insight    | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), Fault Officer | Everyone                                                                                       |
| Unit without insight | RiQS Admin only                                                                            | RiQS Admin, Fault Officer, Power User, Management, Professional. Group Admin and Admin do not. |

**With a visibility restriction** the unit sees only released, active faults; Professionals only if they are responsible for the device. **Inactive faults** are seen by everyone who sees the unit's faults, except Professionals who are not responsible for the device. Everyone sees the faults they reported themselves.

### 7.3 Everything else

| Action                                                 | RiQS Admin | Group Admin | Admin | Fault Officer | Power User     | Management     | Professional   |
| ------------------------------------------------------ | ---------- | ----------- | ----- | ------------- | -------------- | -------------- | -------------- |
| Report a fault (Organizational / Unit with insight)    | ❌         | ✅          | ✅    | ✅            | ✅             | ✅             | ✅             |
| Report a fault (Unit without insight)                  | ❌         | ❌          | ❌    | ✅            | ✅             | ✅             | ✅             |
| Switch "only to officer" on / off                      | ❌         | ❌          | ❌    | ✅            | ✅             | ❌             | ❌             |
| See a fault that is officer-only                       | ✅         | ❌          | ❌    | ✅            | ✅             | ❌             | ❌             |
| Download overview (Organizational / Unit with insight) | ✅         | ✅          | ✅    | ✅            | if responsible | if responsible | if responsible |
| Download overview (Unit without insight)               | ✅         | ❌          | ❌    | ✅            | if responsible | if responsible | if responsible |
| Delete (any level)                                     | ✅         | ❌          | ❌    | ❌            | ❌             | ❌             | ❌             |

---

## 8. Open questions (for the Product Owner)

1. **Rights sheet vs feature list:** the feature list lets the Administrator deactivate faults at Organizational level, and lets Group Administrators and Administrators see faults of all units at Unit without insight. The sheet does neither. This document follows the sheet, which still needs confirmation.
2. **Visibility label:** the unit's fault visibility choice reads "Management & CIRS officers", the same label as for CIRS. Should it say "Management & Fault officers"?
3. **Equipment Officers:** should an Equipment Officer of the unit or organisation also count as a Fault Officer? The rights sheets do not say so.
4. **Officer at Unit with insight:** the sheet lets the Fault Officer see the faults of all units, though the appointment text says "own unit". Which one is intended?
5. **Officer email:** officers get an email only for new CIRS and hint reports. Is it intended that Fault officers get only the New badge?

---

## 9. Connected modules

| Module                   | Relation                                                              |
| ------------------------ | --------------------------------------------------------------------- |
| **Equipment**            | The devices, the people responsible for them, and Equipment Officers. |
| **Organisation & units** | Malfunction groups and the fault visibility setting.                  |
| **Open Items**           | "Create To-Do" on a fault creates a To-Do there.                      |
| **Process Guide**        | "Attach guide" assigns a process guide from the fault.                |
