---
title: CIRS (Critical Incident Reporting) – Business Rules
module: reporting-cirs
language: en
translation-of: reporting-cirs-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – CIRS (riqs-docs.selisecloud.com/reporting/cirs, last reviewed 2026-11-10)
  - Roles & Rights workbook, sheet "CIRS"
updated: 2026-11-28
---

# CIRS (Critical Incident Reporting) – Business Rules

This document holds only the business rules for the CIRS tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

CIRS is where staff report **critical incidents and near misses** (for example, a wrong medicine that was almost given) so the organisation can learn from them.

- Every CIRS report is **anonymous**. Nobody, not even the officer, sees who wrote it.
- The **CIRS Officer** reviews each report and **approves** it before the rest of the unit can see it.
- The officer turns a report into real actions: a **To-Do**, a **process guide**, or a linked **risk**.
- Approved reports can be shared with **CIRRNET** (an external network) or sent to an **external reporting office**.

---

## 2. At a glance

| Item                     | Rule                                                          |
| ------------------------ | ------------------------------------------------------------- |
| **Board columns**        | To Be Approved → New CIRS → In Progress → Completed           |
| **Anonymous?**           | **Always** (no switch)                                        |
| **Handled by**           | CIRS Officer                                                  |
| **Can be set up at**     | Organisation or unit                                          |
| **Visibility (setting)** | All, or Management & CIRS officers                            |
| **Delete**               | RiQS Administrator only (regular version and audit-safe mode) |

---

## 3. Key terms

| Term                           | Meaning                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **CIRS report (card)**         | One reported incident, shown as a card with a number, for example #12.                                                                      |
| **Near miss**                  | An error caught before it caused harm.                                                                                                      |
| **CIRS Officer**               | The person or people appointed to handle CIRS. A **function role** on top of a normal role.                                                 |
| **To Be Approved**             | The first column. The officer checks a report here before the unit can see it.                                                              |
| **Visibility of CIRS reports** | A unit setting: **All** (every staff member sees approved reports) or **Management & CIRS officers** (only they do).                        |
| **Reporting level**            | How CIRS is organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3). |
| **Active / inactive**          | An inactive report is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                            |
| **CIRRNET**                    | An external network where organisations share anonymous incident reports so others can learn from them.                                     |
| **External reporting office**  | An outside contact (for example an ombudsperson) who receives approved CIRS reports by email.                                               |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the reports of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.        |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are mostly kept out.              |

---

## 4. Roles

| Role                    | What they typically do here                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients, appoints the officer when asked, and is the **only role that can delete** CIRS reports. **Does not write reports.** |
| **Group Administrator** | Switches CIRS on, chooses the level and visibility, appoints the organisation-level officer.                                          |
| **Administrator**       | Same as Group Administrator for the own organisation. Often processes reports when CIRS runs at organisation level.                   |
| **Power User**          | Appoints the officer for the own unit and, at unit level, processes reports too.                                                      |
| **Management**          | Writes reports, reads released reports, downloads overviews. At Unit without insight also processes reports.                          |
| **Professional**        | Writes reports and sees released reports (unless visibility is limited).                                                              |
| **CIRS Officer**        | Approves new reports, decides what to do, assigns To-Dos and guides, shares with CIRRNET or the external office, closes the report.   |

Who can be appointed as CIRS Officer: **Administrator, Power User, Management, Professional**.

---

## 5. Flow

```
Reported → To Be Approved → Approved (New CIRS) → In Progress (actions) → Completed
```

1. **Report:** anyone allowed (every role except the RiQS Administrator) fills in a short form. The card appears in **To Be Approved**.
2. **Approve:** the officer checks the report and approves it. It moves to **New CIRS** and becomes visible to the unit according to the visibility setting. If there is an external reporting office, it gets an email at this moment.
3. **Actions:** the officer moves the card to **In Progress** and acts:
   - **Create To-Do:** a task for a colleague; it appears in their Workflow-Navi.
   - **Attach guide:** a process guide someone must follow.
   - Records measures and remarks in the report's fields.
   - Shares the case with **CIRRNET** or the **external reporting office**.
4. **Close:** the officer moves the card to **Completed**. A closed card can go back to In Progress if more work is needed.

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- CIRS reports **cannot move to another board**.

### 5.2 Actions and deactivating

- To-Dos and guides can be added **only while the report is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- A person with the right can **deactivate** a report at any time (for example a duplicate). **This also deactivates the To-Dos and guides attached to it.**
- **Inactive reports are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating and anonymity

- **Every role except the RiQS Administrator can create a CIRS report.** At all three levels Group Administrators and Administrators can create too.
- **Title and description are required.** Files can be attached. Attachments open in a preview inside RIQS.
- **Every CIRS report is anonymous.** There is no switch, and the name is never shown, not even to the officer. In the Excel download the name also shows as "Anonymous".

### 6.2 Approval and visibility

- **A report is visible to the unit only after the officer approves it** in To Be Approved.
- **To Be Approved** reports are seen only by the officer, the Power User of the unit and the administrators of that level. **Management and Professionals do not see them.**
- **Visibility of CIRS reports** (unit setting):
  - **All:** every staff member of the unit sees approved reports.
  - **Management & CIRS officers:** only Management and the officers do. Professionals see only their own report.
- Everyone sees the reports they wrote. So do the officers, and anyone given a To-Do or guide on the report.
- **Unit without insight:** Group Administrators and Administrators do not see the unit's CIRS reports.

### 6.3 Copy, CIRRNET and the external office

- **Copy** makes a new version of a report. The old version is switched to inactive.
- Approved reports can be forwarded to **CIRRNET**.
- An **external reporting office** gets an email when a report is approved (To Be Approved → New CIRS). Its email address is set up by the RiQS Administrator, Group Administrator and Administrator (at Organizational level the CIRS Officer too).
- Risks linked to the report (Risk Management) are listed on it.

### 6.4 Deleting

- **Delete is for the RiQS Administrator only**, in the regular version and in audit-safe mode. Everyone else **deactivates** instead.

### 6.5 Search and download

- Search by word; filters such as status, date, urgency or keyword. An "inactive cards" view shows switched-off reports.
- **Download:** an Excel overview of the board, or one report. Professionals cannot download the overview.

### 6.6 Setting up CIRS for a unit

- **Activate CIRS and choose the level:** RiQS Administrator, Group Administrator, Administrator.
- **At Unit without insight**, only the **RiQS Administrator and the Power User** choose the level and the visibility, **not** the Group Administrator or Administrator.
- **Appoint or change the officer:** at Organizational level RiQS Administrator, Group Administrator, Administrator. At unit levels RiQS Administrator and Power User.

---

## 7. Permissions

✅ = allowed · ❌ = not allowed · – = not given in the sheet. The CIRS Officer column is the function role, added on top of the person's main role.

### 7.1 Who processes and who deactivates

"Processes" means editing the report, creating a To-Do, attaching a guide and moving the card.

| Level                | Who processes                                                                                        | Who deactivates                      |
| -------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Organizational       | Group Admin (all group organisations), Admin (own organisation), CIRS Officer, Power User (own unit) | Group Admin, Admin, CIRS Officer     |
| Unit with insight    | CIRS Officer, Power User (own unit)                                                                  | CIRS Officer                         |
| Unit without insight | CIRS Officer, Power User, Management                                                                 | CIRS Officer, Power User, Management |

The RiQS Administrator never processes CIRS reports.

### 7.2 Who sees which reports (including those still to be approved)

| Level                | Sees everything, including To Be Approved                                                                        | Sees released reports                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Organizational       | RiQS Admin, Group Admin (all group organisations), Admin (own organisation), CIRS Officer, Power User (own unit) | Everyone in the unit (Professional only if visibility is "All")                                    |
| Unit with insight    | RiQS Admin, Group Admin, Admin, CIRS Officer, Power User                                                         | Everyone in the unit (Professional only if visibility is "All")                                    |
| Unit without insight | RiQS Admin, CIRS Officer, Power User                                                                             | Everyone in the unit (Professional only if visibility is "All"); Group Admin and Admin see nothing |

Inactive reports are visible to everyone except Professionals.

### 7.3 Everything else

| Action                          | RiQS Admin | Group Admin | Admin | CIRS Officer | Power User | Management | Professional |
| ------------------------------- | ---------- | ----------- | ----- | ------------ | ---------- | ---------- | ------------ |
| Create a CIRS report            | ❌         | ✅          | ✅    | ✅           | ✅         | ✅         | ✅           |
| Download an overview            | ✅         | ✅          | ✅    | ✅           | ✅         | ✅         | ❌           |
| Delete (regular and audit-safe) | ✅         | ❌          | ❌    | ❌           | ❌         | ❌         | ❌           |

---

## 8. Open questions (for the Product Owner)

1. **Column name:** the overview page names the second column "To Do", the CIRS page names it "New CIRS". This document follows the CIRS page. Please confirm.
2. **Rights sheet vs feature list:** they disagree in places (for example who chooses the level at Unit without insight: sheet says RiQS Administrator and Power User, feature list says RiQS Administrator, Group Administrator and Administrator). This document follows the sheet.
3. **Officer at "Unit with insight":** the sheet lets the CIRS Officer see and edit the CIRS reports of all units of the organisation, also at Unit with insight. Is that intended for a unit-level officer?
4. **Officer email:** the CIRS page does not say whether the officer gets an email for a new CIRS report. Only the New badge is described. Please confirm.

---

## 9. Connected modules

| Module                   | Relation                                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| **Open Items**           | "Create To-Do" on a report creates a To-Do there.                                                        |
| **Process Guide**        | "Attach guide" assigns a process guide from the report.                                                  |
| **Cockpit**              | To-Dos and guides appear in the assignee's Workflow-Navi under the report's title.                       |
| **Risk Management**      | Risks linked to a CIRS report are listed on it; CIRS reports can be evidence for a risk.                 |
| **Organisation & units** | Reporting level, Visibility of CIRS reports, CIRRNET and the external reporting office are set up there. |
