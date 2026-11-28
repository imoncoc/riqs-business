---
title: Equipment – Business Rules
module: equipment
language: en
translation-of: equipment-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Equipment (riqs-docs.selisecloud.com/equipment, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Risk Mgt - Equipment Mgt"
updated: 2026-11-28
---

# Equipment – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Keep a register of every device in the units, plan and record its maintenance and validation, and keep its manuals, contacts and reports in one place.

Practices and clinics depend on devices: sterilisers, ECGs, fridges, glucose meters. Many must be serviced or checked on a fixed schedule, and auditors want proof that this happened. Equipment is the logbook for all of them.

- Each device gets a record: name, location, numbers, supplier, manufacturer, contacts and documents.
- On that record, **maintenance** (servicing) and **validation** (checking it still works correctly) are planned.
- RiQS reminds the right people when an event is due, collects their answers and forms, and asks for approval if needed.
- **External service companies** can complete their part through a secure link, **without a RiQS account**.
- Each device has a **QR code** to print and stick on it.

**Menu name:** Equipment.

---

## 2. Key terms

| Term                  | Meaning                                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Equipment**         | One device, registered in one unit.                                                                                                                  |
| **Location**          | A place where equipment stands (room, building), with an address. **Exact location** is free text for the precise spot, for example "Shelf 2, left". |
| **Maintenance (M)**   | A planned service of a device.                                                                                                                       |
| **Validation (V)**    | A planned check that the device still works as required.                                                                                             |
| **Event**             | One scheduled maintenance or validation. The list shows the latest and next event.                                                                   |
| **Preparation time**  | How many days (1–30) before the due date the event starts, so people can prepare.                                                                    |
| **Executing group**   | The users who must carry out the event.                                                                                                              |
| **Approvers**         | The users who must approve the result, when approval is required.                                                                                    |
| **Equipment Officer** | A **function role**. Looks after all equipment of a unit (unit level) or the whole organisation (organisation level).                                |
| **Equipment Manager** | A person responsible for **one specific device**.                                                                                                    |
| **Supplier**          | The device's service provider, chosen from the unit's suppliers.                                                                                     |
| **External user**     | A person from a service company who completes an event through an emailed link.                                                                      |
| **Equipment report**  | A report built from a report template, for example a validation report. A preparation report may have to be done first.                              |
| **UDI number**        | Unique Device Identification number, used for medical devices.                                                                                       |

---

## 3. Roles and permissions (Role permission)

| Role                                  | What they typically do                                                                                                                                                                                |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**                | Supports clients. Sees and manages all equipment. **Cannot create fault reports.** Cannot approve.                                                                                                    |
| **Group Administrator**               | Manages equipment in the group's organisations; names Equipment Officers at organisation and unit level.                                                                                              |
| **Administrator**                     | Manages equipment across all units; names Equipment Officers at organisation and unit level.                                                                                                          |
| **Power User**                        | Manages the unit's equipment, locations and maintenance; names unit-level Equipment Officers.                                                                                                         |
| **Management**                        | Adds, edits and copies equipment, plans maintenance, names Equipment Managers, carries out events assigned to them. **Cannot delete.**                                                                |
| **Professional**                      | Views and adds equipment and locations, downloads QR codes, reports faults, carries out events assigned to them. **Edits equipment and plans events only as Equipment Officer or Equipment Manager.** |
| **Equipment Officer** (function role) | Manages equipment, locations, events and reports for their unit or organisation, and names unit-level officers — **whatever their normal role**.                                                      |
| **Equipment Manager** (function role) | Plans and edits events for the devices they manage.                                                                                                                                                   |

> **Important:** Equipment Officer and Equipment Manager are given **on top of** a normal role. A Professional who is named officer or manager gets the extra rights marked "officer/manager" below.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed · "Officer/manager" = only as Equipment Officer or Manager · "If assigned" = only if assigned to the event

### 4.1 Equipment

| Action                                       | RiQS Admin | Group Admin | Admin | Equipment Officer | Power User | Management | Professional    |
| -------------------------------------------- | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | --------------- |
| Add equipment                                | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅              |
| Copy equipment                               | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅              |
| Delete (regular version)                     | ✅         | ✅          | ✅    | ✅                | ✅         | ❌         | ❌              |
| Delete (audit-safe mode)                     | ✅         | ❌          | ❌    | ❌                | ❌         | ❌         | ❌              |
| Activate / deactivate                        | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌              |
| Download QR code                             | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅              |
| Create a fault report                        | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅              |
| Select qualifications & authorisation groups | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌              |
| See equipment and maintenance details        | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅              |
| Edit equipment and maintenance details       | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | Officer/manager |

### 4.2 Equipment Officers and Managers

| Action                                        | RiQS Admin | Group Admin | Admin | Equipment Officer | Power User | Management | Professional |
| --------------------------------------------- | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | ------------ |
| Name an officer (organisation level)          | ✅         | ✅          | ✅    | ❌                | ❌         | ❌         | ❌           |
| Can be chosen as officer (organisation level) | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Name an officer (unit level)                  | ✅         | ✅          | ✅    | ✅                | ✅         | ❌         | ❌           |
| Can be chosen as officer (unit level)         | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |
| Name an Equipment Manager (per device)        | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Can be chosen as Equipment Manager            | ❌         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |

### 4.3 Locations

| Action                   | RiQS Admin | Group Admin | Admin | Equipment Officer | Power User | Management | Professional |
| ------------------------ | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | ------------ |
| Add a location           | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |
| Edit a location          | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ✅           |
| Delete (regular version) | ✅         | ✅          | ✅    | ✅                | ✅         | ❌         | ❌           |
| Delete (audit-safe mode) | ✅         | ❌          | ❌    | ❌                | ❌         | ❌         | ❌           |
| Activate / deactivate    | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |

### 4.4 Maintenance and validation

| Action                     | RiQS Admin | Group Admin | Admin       | Equipment Officer | Power User  | Management  | Professional    |
| -------------------------- | ---------- | ----------- | ----------- | ----------------- | ----------- | ----------- | --------------- |
| Plan (create)              | ✅         | ✅          | ✅          | ✅                | ✅          | ✅          | Officer/manager |
| Edit the plan              | ✅         | ✅          | ✅          | ✅                | ✅          | ✅          | Officer/manager |
| View                       | ✅         | ✅          | ✅          | ✅                | ✅          | ✅          | ✅              |
| Perform                    | ✅         | If assigned | If assigned | If assigned       | If assigned | If assigned | If assigned     |
| Approve an event or report | ❌         | If assigned | If assigned | If assigned       | If assigned | If assigned | If assigned     |
| Delete (regular version)   | ✅         | ✅          | ✅          | ✅                | ✅          | ❌          | ❌              |
| Delete (audit-safe mode)   | ✅         | ❌          | ❌          | ❌                | ❌          | ❌          | ❌              |
| Activate / deactivate      | ✅         | ✅          | ✅          | ✅                | ✅          | ✅          | ❌              |

### 4.5 Reports

| Action                                                          | RiQS Admin | Group Admin | Admin | Equipment Officer | Power User | Management | Professional    |
| --------------------------------------------------------------- | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | --------------- |
| Create (export) reports                                         | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | Officer/manager |
| Attach an equipment report (with or without preparation report) | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | Officer/manager |
| Delete (regular version)                                        | ✅         | ✅          | ✅    | ✅                | ✅         | ❌         | ❌              |
| Delete (audit-safe mode)                                        | ✅         | ❌          | ❌    | ❌                | ❌         | ❌         | ❌              |
| Activate / deactivate                                           | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌              |
| Delete an **approved** report (feature list)                    | ✅         | ❌          | ❌    | ❌                | ❌         | ❌         | ❌              |

---

## 5. Flow and event statuses

1. **Set up locations:** the rooms or sites where equipment stands.
2. **Register the device:** with location, supplier and numbers. RiQS creates its QR code.
3. **Attach what belongs to it:** files (manuals, forms from RiQS-Pedia), guides, report templates, photos. Name Equipment Managers.
4. **Plan events:** maintenance and validation, once or repeating, with executing users, approvers and optional external service providers.
5. **Get reminded:** on the event's start day (**due date minus preparation time**), RiQS emails the responsible people. If a form is attached, a task is also created for the executing users, due on the event date.
6. **Carry out and record:** the executing users (or the external user) complete the attached guide/form/template and mark it as done, with remarks and attachments.
7. **Approve:** if approval is required, the approvers review and approve. Then the event is completed.
8. **Report:** lists and reports for audits.

### 5.1 Event statuses

```
Pending → Submitted → In progress → Done
```

| Status          | Meaning                                                             | What moves it on                          |
| --------------- | ------------------------------------------------------------------- | ----------------------------------------- |
| **Pending**     | Planned, nobody has answered yet                                    | The first executing user marks it as done |
| **Submitted**   | At least one answer is in, but not all, or approval is still needed | More answers, or approvals                |
| **In progress** | All executing users answered; waiting for approval                  | The approvers approve                     |
| **Done**        | Completed. **Can no longer be deleted.**                            | —                                         |

- **Without approval:** the event is Done as soon as all executing users have answered — or as soon as **one** person answers, if no executing users were named.
- **Past maintenance / validation** (documented after the fact) is **Done right away**.

---

## 6. Equipment rules

### 6.1 Adding

| Item                                                                                                                                                                              | Rule                                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Unit                                                                                                                                                                              | **Required**                                                      |
| Equipment name                                                                                                                                                                    | **Required**, up to **100 characters**                            |
| Location                                                                                                                                                                          | **Required**                                                      |
| Supplier                                                                                                                                                                          | **Required**                                                      |
| Year of manufacture                                                                                                                                                               | Optional. A **4-digit year from 1900 to this year**.              |
| Exact location, serial / internal / installation / UDI number, purchase date, placing in service, manufacturer, category, sub-category, additional information, contacts, remarks | Optional                                                          |
| Required user qualifications                                                                                                                                                      | Optional: which qualifications are needed to work with the device |

- The QR code is created in the background after saving.
- Everyone can add equipment (see §13 for the open question).

### 6.2 Editing, copying, moving

- **Copy** creates a new equipment record pre-filled from this one.
- **Changing only the location** is possible separately. **Every location change is kept in the location log.**

### 6.3 Deleting

- **Deleting equipment also deletes all its events**, and the people involved get an email about the deleted events.
- Regular version: RiQS Admin, Group Admin, Admin, Equipment Officer, Power User. **Management and Professional cannot.**

### 6.4 QR code

- Everyone can download it.
- The label shows the numbers that exist for the device (device, serial, internal).

---

## 7. Location rules

- Everyone can add and edit locations.
- A location has a name, remarks, an address (or a service provider's address from the unit's contacts), an optional map pin and photos.
- **Deleting a location first checks whether anything still uses it. If so, deletion is blocked.**
- Delete (regular version): RiQS Admin, Group Admin, Admin, Equipment Officer, Power User.

---

## 8. Event rules (maintenance and validation)

### 8.1 Scheduling

| Item                                                      | Rule                                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------------- |
| Type                                                      | Maintenance or validation                                             |
| Date                                                      | Required                                                              |
| Preparation time                                          | 1–30 days                                                             |
| Repeat                                                    | Optional                                                              |
| Past event                                                | Can be documented after the fact (see §8.3)                           |
| Executing users                                           | Chosen                                                                |
| Approval process                                          | Optional: type and approvers (§8.4)                                   |
| Guide, RiQS-Pedia form, interactive form, report template | Optional. **Only items already assigned to this device are offered.** |
| External service providers                                | Optional                                                              |
| Electronic signature                                      | Optional, can be required                                             |

- Who can plan: RiQS Admin, Group Admin, Admin, Equipment Officer, Power User, Management. **Professional only as officer or manager of this device.**

### 8.2 Reminders and tasks

- On the event's **start day** (due date minus preparation time), RiQS **emails** the responsible people.
- If a form is attached, a **task** is created for the executing users in their Cockpit, **due on the event date**.

### 8.3 Past events

- Saved as **completed**, and trigger **no emails or tasks**.

### 8.4 Approval

| Approval type          | Minimum approvers |
| ---------------------- | ----------------- |
| **Standard**           | At least **1**    |
| **Four-eye principle** | At least **2**    |
| **Six-eye principle**  | At least **2**    |

- Approving is only for people assigned as approvers. **The RiQS Administrator cannot approve.**

### 8.5 Completing

- The executing users assigned to the event complete it (the RiQS Administrator can too).
- First the attached guide/form/template, then mark as done with remarks and attachments.

### 8.6 External service providers

- They open the emailed link and enter a **verification code** sent to their email.
- They see the equipment information and its events, and can download the QR code.
- They mark the event as done with remarks and files. **Not possible before the event's start date.**
- Their answer is stored on the event as the supplier response.

### 8.7 Deleting events

- **Done events cannot be deleted.**
- "Select all" and bulk delete include **only events that are not done**.

---

## 9. Equipment Officers and Managers

| Who is named                       | Who can name                                                              | Who can be chosen                                                  |
| ---------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Officer, organisation level**    | RiQS Admin, Group Admin, Admin                                            | Group Admin, Admin, Power User, Management (and existing officers) |
| **Officer, unit level**            | RiQS Admin, Group Admin, Admin, Power User, Equipment Officer             | Every role except RiQS Admin                                       |
| **Equipment Manager (one device)** | RiQS Admin, Group Admin, Admin, Power User, Management, Equipment Officer | Every role except RiQS Admin                                       |

- The named people appear in the device's responsibility section and get the rights of their function.

---

## 10. Reports

- **One device:** report as XLSX or DOCX.
- **The list:** for this unit or all units. The Excel list includes location name, address and exact location.
- **Equipment reports from templates:** filtered by status: **Created, Completed, Partially approved, Approved, Signed**.
- Who can: RiQS Admin, Group Admin, Admin, Equipment Officer, Power User, Management. Professional only as officer or manager.

---

## 11. Fault reports

- A device shows a fault summary: New malfunction, In progress, Completed.
- Creating a fault report opens the fault form in **Incident Reports**. The fault report shows the device's exact location.
- **RiQS Administrators cannot create fault reports.**
- If the unit's fault management is set to **"unit without insight"**, Administrators and Group Administrators cannot either.

---

## 12. Audit-safe mode, RiQS AI and planned items

- **Audit-safe mode:** only the RiQS Administrator can delete equipment, locations, events or reports. Others deactivate instead.
- **Manuals and RiQS AI:** manuals attached from RiQS-Pedia are prepared for RiQS AI, so it can answer questions about them in RiQS-Pedia. The "Ask RiQS AI" button on the device is visible but **not working yet** (in progress).
- **Planned:** planning a special shift in the Shift Plan directly from a maintenance or validation event. Not built yet.

---

## 13. Open questions (for the Product Owner)

1. **Management and Professional adding or copying equipment:** the Roles & Rights sheet says yes, the feature list says no. This document follows the sheet.
2. **Professional editing equipment:** the sheet says "only as officer or manager", the feature list says no.
3. **Unit-level Equipment Officer:** the feature list says only Power Users (and officers) name them; the sheet says RiQS Admins, Group Admins and Admins also can.
4. **RiQS Admin completing an event:** the feature list says not when a guide or form is attached; the sheet gives no such limit. Which is correct?
5. **Group Admin approving:** the feature list says no, the sheet says "if assigned".
6. **Deleting reports:** the sheet lets Group Admins, Admins, Power Users and officers delete reports in the regular version; the feature list says only the RiQS Admin can delete an approved report. Does the approved-report limit still apply?
7. **Ask RiQS AI** on the device does nothing yet. When will it work, and will it answer only from this device's manuals?
8. **What does the QR code open when scanned?** The device page, the external view, or only numbers?
9. **The "Maintenance" yes/no setting** on the equipment form: what does it control?
10. **Audit-safe vs regular delete:** tests cannot tell which mode a unit is in. Should the app show which mode is active?

---

## 14. Connected modules

| Module                    | Relation                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| **RiQS-Pedia**            | Manuals, forms and templates attached to equipment. RiQS AI answers questions about attached manuals. |
| **Process Guide**         | Guides can be attached to a device and its events.                                                    |
| **Interactive documents** | Interactive forms can be filled in during an event.                                                   |
| **Cockpit**               | Event tasks for executing users.                                                                      |
| **Incident Reports**      | Fault reports are created from a device and show its exact location.                                  |
| **Organisation & units**  | The unit's suppliers and service providers are chosen when adding equipment.                          |
| **Interface Manager**     | Equipment can be imported in bulk.                                                                    |
| **Risk Management**       | Device-related risks are recorded there.                                                              |
| **Shift Plan**            | Special shifts for maintenance and validation (planning directly from an event is planned).           |
