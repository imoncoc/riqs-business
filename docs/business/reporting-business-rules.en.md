---
title: Reporting (Incident Reports) – Business Rules
module: reporting
language: en
translation-of: reporting-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – CIRS, Complaints, Ideas, Employee feedback, Faults, Hints (riqs-docs.selisecloud.com/reporting/…)
  - Roles & Rights workbook, sheets "CIRS", "Complaint", "Ideas", "Employee feedback", "Fault", "Hint"
updated: 2026-11-28
---

# Reporting (Incident Reports) – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

One place where staff report incidents, complaints, ideas, feedback, device faults and hints, and where **officers** follow each report up until it is closed.

Every organisation needs a way to hear about things that went wrong, things that could go better, and things that are broken.

- Everyone in the unit gets one simple place to say "something happened".
- A named person, the **officer**, gets one place to deal with it.
- It works like **six pin boards side by side**, one per report type. A new report is pinned on the left; the officer moves it right as the work gets done; in the last column it is finished.
- Each board can be set up for the whole organisation or for one unit.
- Some reports can be sent **anonymously**, so staff can speak up without fear.
- Officers turn a report into real actions: a **To-Do**, a **process guide**, or a linked **risk**.

**Menu name:** Reporting (the module is also called Incident Reports).

---

## 2. The six report types at a glance

| Report type              | What it is for                                                             | Columns on the board                                | Anonymous? | Handled by                                                 | Can be set up at      |
| ------------------------ | -------------------------------------------------------------------------- | --------------------------------------------------- | ---------- | ---------------------------------------------------------- | --------------------- |
| **CIRS**                 | Critical incidents and near misses (e.g. a wrong medicine almost given)    | To Be Approved → New CIRS → In Progress → Completed | **Always** | CIRS Officer                                               | Organisation or unit  |
| **Complaint Management** | Complaints from patients, customers, suppliers or partners                 | New Complaint → In Progress → Complete              | Optional   | Complaint Officer                                          | Organisation or unit  |
| **Idea Management**      | Suggestions to improve how work is done                                    | New Idea → In Process → Implemented                 | Optional   | Ideas Officer                                              | Organisation or unit  |
| **Employee Feedback**    | Personal concerns and wishes of staff (workload, conflicts)                | Assignment → In Progress → Completed                | Optional   | Feedback Officer                                           | Organisation or unit  |
| **Fault Management**     | Broken or faulty devices and equipment                                     | New Fault → Fault Clearance → Completed             | **Never**  | Fault Officer + people responsible for the device          | Organisation or unit  |
| **Hint Management**      | Whistleblowing: suspected fraud, harassment, safety or compliance breaches | New Hint → In Process → Implemented                 | Optional   | Hint Officer (and optionally an external reporting office) | **Organisation only** |

---

## 3. Key terms

| Term                          | Meaning                                                                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Report (card)**             | One reported item, shown as a card with a number, e.g. #12.                                                                                          |
| **Board (tab)**               | The list of reports of one type, in columns.                                                                                                         |
| **Officer**                   | The person or people appointed to handle one report type (e.g. CIRS Officer). A **function role** on top of a normal role.                           |
| **Reporting level**           | How a report type is organised for a unit: **Organizational**, **Unit with insight**, or **Unit without insight** (older documents: option 1, 2, 3). |
| **Active / inactive**         | An inactive report is switched off: hidden from the normal board and read-only, but kept. It can be reactivated.                                     |
| **Officer-only visibility**   | A report only the officers (and the writer) can see.                                                                                                 |
| **External reporting office** | An outside contact (e.g. an ombudsperson) who receives CIRS or hint reports by email and opens them through a link.                                  |
| **CIRRNET**                   | An external network where organisations share anonymous incident reports. CIRS reports can be forwarded to it.                                       |
| **Malfunction group**         | A category for fault reports (e.g. "IT", "Medical devices"). Older documents: "fault group".                                                         |
| **Near miss**                 | (CIRS) An error caught before it caused harm.                                                                                                        |

### 3.1 The three reporting levels

| Level                               | Meaning                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| **Option 1 – Organizational**       | One officer team for the whole organisation. They see and handle the reports of all units. |
| **Option 2 – Unit with insight**    | Each unit has its own officer. The organisation's administrators can still look in.        |
| **Option 3 – Unit without insight** | Each unit works alone. The organisation's administrators are mostly kept out.              |

---

## 4. Roles and permissions (Role permission)

| Role                                                         | What they typically do                                                                                                                                                            |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**                                       | Supports clients, appoints officers when asked, and is the **only role that can delete** reports in audit-safe mode (for most types also outside it). **Does not write reports.** |
| **Group Administrator**                                      | Switches report types on, chooses the level for units, appoints organisation-level officers.                                                                                      |
| **Administrator**                                            | Same as Group Administrator for the own organisation. Often processes reports when a type runs at organisation level.                                                             |
| **Power User**                                               | Appoints officers for the own unit and, at unit level, often processes reports too.                                                                                               |
| **Management**                                               | Writes reports, reads the unit's reports, downloads overviews.                                                                                                                    |
| **Professional**                                             | Writes reports and follows their own reports.                                                                                                                                     |
| **Officers** (CIRS, Complaint, Ideas, Feedback, Fault, Hint) | Review new reports, decide what to do, assign To-Dos and guides, close the report.                                                                                                |

### 4.1 The same for every type

- **Every role except the RiQS Administrator can create a report.**
- **Everyone sees the reports they wrote themselves.** So do the officers, and anyone given a To-Do or guide on the report.
- **Deleting:** in audit-safe mode only the RiQS Administrator. In the regular version it depends on the type (§9).
- **Switching a type on and choosing the level:** RiQS Admin, Group Admin, Admin. At "unit without insight" some types let the Power User do it.
- **Downloading an overview:** usually everyone except Professionals (§10).

### 4.2 Who can be appointed as officer

| Officer                        | Can be chosen from                                  |
| ------------------------------ | --------------------------------------------------- |
| CIRS, Complaint, Ideas Officer | Administrator, Power User, Management, Professional |
| Feedback, Fault Officer        | Power User, Management, Professional                |
| Hint Officer                   | Administrator, Power User, Management               |

| Who appoints                   | Level                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------- |
| RiQS Admin, Group Admin, Admin | Organizational                                                                |
| RiQS Admin, Power User         | Unit level. Complaints at Unit with insight: also Group Admin and Admin (§11) |

---

## 5. Life cycle (the same for all types)

```
Reported → Reviewed by the officer → Actions taken → Closed
```

1. **Report:** anyone allowed opens the right board and fills in a short form. The card appears in the **first column**.
2. **Officer review:** the officer sees a **New** badge (and, for some types, an email), opens the report and decides what is needed.
3. **Actions:** the officer moves the card to the middle column and acts:
   - **Create To-Do:** a task for a colleague; it appears in their Workflow-Navi.
   - **Attach guide:** a process guide someone must follow.
   - Records what was done or planned in the report's fields (measures, decision, remarks).
4. **Close:** the officer moves the card to the last column.

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- A closed card can go **back from the last column to the middle one** if more work is needed.
- **CIRS** has one extra step at the start: **To Be Approved** (§10.1).
- **Only ideas can move to another board:** the Ideas Officer can requalify an idea as employee feedback.

### 5.2 Actions on a report

- To-Dos and guides can be added **only while the report is active and not closed**, and only if the unit has the To-Do / Process Guide module.

### 5.3 Deactivating

- A person with the right can **deactivate** a report at any time (for example a duplicate or a mistake).
- **This also deactivates the To-Dos and guides attached to it.**
- **Inactive reports are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Creating a report, anonymity and visibility

### 6.1 Creating

- **Title and description are always required.** The other fields depend on the type (§10).
- Files can be attached. Attachments open in a preview inside RiQS (no download button on the card).
- **The RiQS Administrator cannot create reports.**
- If Employee Feedback or Fault Management runs at **unit without insight**, Group Admins and Admins cannot create those reports either.

### 6.2 Anonymity

| Type                                         | Anonymous                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| **CIRS**                                     | **Always.** No switch; the name is never shown — not even to the officer. |
| **Complaint, Idea, Employee Feedback, Hint** | Optional "send anonymously" switch, set by the writer                     |
| **Fault**                                    | **Never**                                                                 |

- When a report is anonymous, the name is hidden **on the card, in the details and in the Excel download** ("Anonymous").

### 6.3 Who sees a report

- **Always:** the writer, the officers, and anyone with a To-Do or guide on it.
- Beyond that, each type has its own rules (§10). Some reports can be limited to **officers only**:

| Type              | How officer-only is set                                                |
| ----------------- | ---------------------------------------------------------------------- |
| Complaints        | "Complaint only visible to officer" switch on the report               |
| Employee Feedback | "Feedback only visible to officer" switch on the report                |
| Faults            | "Send fault only to officer" switch on the report, plus a unit setting |
| CIRS              | Unit setting "Visibility of CIRS reports"                              |

- **Unit without insight:** Group Admins and Admins do not see the unit's CIRS, idea, employee-feedback and fault reports. For complaints they see the unit's complaints that are not officer-only.

---

## 7. Notifications

| Event                                         | Who gets an email                                                    |
| --------------------------------------------- | -------------------------------------------------------------------- |
| New hint report                               | The Hint Officers                                                    |
| New hint or employee feedback                 | The reporter (confirmation)                                          |
| Idea requalified as employee feedback         | The reporter                                                         |
| Hint for the external reporting office        | The office — when created, or later when the officer sends it on     |
| CIRS report with an external reporting office | The office — when the report is approved (To Be Approved → New CIRS) |
| To-Dos created from a report                  | Normal To-Do notifications                                           |

- New cards show a **New** badge, and each tab shows how many new reports are waiting.
- Officers of complaints, ideas, feedback and faults get **no email** — only the badge (§12).

---

## 8. Search, filters and downloads

- Search by word; filters such as status, date, urgency or keyword.
- An "inactive cards" view shows switched-off reports.
- **Download:** an Excel overview of a board, or one report. Anonymous reports show "Anonymous" instead of a name.

---

## 9. Deleting

| Type                  | Regular version                                                                                               | Audit-safe mode |
| --------------------- | ------------------------------------------------------------------------------------------------------------- | --------------- |
| **CIRS**              | RiQS Admin only                                                                                               | RiQS Admin only |
| **Complaints**        | RiQS Admin and the officer; at Organizational level also Group Admin and Admin; at unit level also Power User | RiQS Admin only |
| **Ideas**             | Organizational level: RiQS Admin, Group Admin, Admin, Ideas Officer. Unit levels: RiQS Admin only             | RiQS Admin only |
| **Employee Feedback** | RiQS Admin only                                                                                               | RiQS Admin only |
| **Faults**            | RiQS Admin only                                                                                               | RiQS Admin only |
| **Hints**             | RiQS Admin only                                                                                               | RiQS Admin only |

- Everyone else **deactivates** instead.

---

## 10. Rules per report type

Each report type has its own business rules page, in the tabs next to **Overview**: **CIRS, Complaints, Ideas, Employee Feedback, Faults and Hints**.
This page holds only the rules that are the same for all six types; the table in §2 compares them at a glance.

When a rule on a type's tab differs from this page, **the type's tab wins** for that type.

---

## 11. Setting up reporting for a unit

- **Who:** RiQS Admin, Group Admin, Admin.
  - **CIRS at unit without insight:** the RiQS Admin and the Power User choose the level and visibility (not Group Admin or Admin).
  - **Ideas at unit without insight:** the Power User can also choose it.
- For each report type choose **Organizational**, **Unit with insight** or **Unit without insight**. **Hint Management can only be Organizational.**
- **CIRS:** choose the visibility — All, or Management & CIRS officers.
- **Faults:** choose the report visibility in the same way.
- Malfunction groups, CIRRNET and external reporting offices are set up in the unit's / organisation's reporting configuration.

---

## 12. Open questions (for the Product Owner)

1. **Rights sheets vs feature list:** for every type, the Roles & Rights sheets and the feature list disagree in places. This document follows the sheets.
2. **Officer emails:** the Hint page says the Hint Officers get an email for a new hint. The CIRS page does not say that CIRS officers get an email for a new report. Please confirm the CIRS case. Is it also intended that officers of complaints, ideas, feedback and faults get no email, only the New badge?
3. **Unit-level officer seeing the whole organisation:** the CIRS and Complaint sheets let the officer at "unit with insight" see the reports of all units of the organisation. Is that intended?
4. **Employee feedback switch:** when the officer-only switch moves into the creation form, should the officer still be able to change it later?
5. **Fault visibility label:** the unit's fault visibility choice reads "Management & CIRS officers". Should it say "Management & Fault officers"?
6. **Equipment Officers as Fault Officers:** should an Equipment Officer also count as a Fault Officer? The sheets do not say so.

---

## 13. Connected modules

| Module                                | Relation                                                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Open Items**                        | "Create To-Do" on a report creates a To-Do there.                                                                                                       |
| **Process Guide**                     | "Attach guide" assigns a process guide from the report.                                                                                                 |
| **Cockpit**                           | To-Dos and guides from reports appear in the assignee's Workflow-Navi under the report's title; they leave when done or when the report is deactivated. |
| **Risk Management**                   | Risks linked to a CIRS report are listed on it; CIRS reports can be evidence for a risk.                                                                |
| **Equipment**                         | Fault reports point to a device; the people responsible for the device can handle its faults.                                                           |
| **Organisation & units**              | Reporting levels, visibility settings, malfunction groups, CIRRNET and external reporting offices are set up there.                                     |
| **RiQS-Pedia, Interactive documents** | Documents and forms can be attached to reports.                                                                                                         |
