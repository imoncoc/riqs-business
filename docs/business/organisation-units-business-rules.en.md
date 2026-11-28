---
title: Organisation & Units – Business Rules
module: organisation-units
language: en
translation-of: organisation-units-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Organisation & units (riqs-docs.selisecloud.com/organisation-and-units, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Org-Unit-User"
updated: 2026-11-28
---

# Organisation & Units – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

RIQS is built in layers:

- An **organisation** is the customer company, for example "Medical Centre North Ltd.". It holds the subscription, the billing and a few organisation-wide settings.
- Inside it there are one or more **units**: a team, a site or a practice, for example "Practice Zurich".
- Almost all daily work (documents, shift plans, tasks, reports) happens **inside a unit**.
- Several organisations can be looked after together as a **group** by a Group Administrator.

Think of a company building. The organisation is the building with one address and one electricity bill. Each unit is an office on its own floor, with its own team, its own filing cabinets and its own contact list.

This document covers the **organisation profile**, the **unit profile** and the **unit settings**: contact list, categories, qualification groups, reporting set-up, Cirrnet and fault groups. Subscription and payment are in Subscription & billing. People and roles are in Users.

---

## 2. Key terms

| Term                                     | Meaning                                                                                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Group**                                | Several organisations managed together by a Group Administrator.                                                                                              |
| **Organisation**                         | The customer company. Holds the subscription, billing, theme (logo and colours) and external reporting offices.                                               |
| **Unit**                                 | A team, site or practice inside an organisation. Some screens call it a Client.                                                                               |
| **Organisation Admin / Deputy Admin**    | The two named contact persons of the organisation. They are the billing contacts and can see billing.                                                         |
| **Primary unit**                         | The unit a user belongs to first. RIQS opens it after login.                                                                                                  |
| **RIQS version**                         | Each unit runs either the **Regular Version** or the **"Audit save" Version** (audit-safe mode). In audit-safe mode almost nothing can be deleted.            |
| **Contact list**                         | The unit's address book of suppliers and service providers.                                                                                                   |
| **Categories / sub-categories**          | The unit's own list of topics. Other modules use them to sort content.                                                                                        |
| **Qualification & authorisation groups** | Shown as "Qualifications & Permits". Lists which devices and activities the unit may perform.                                                                 |
| **Reporting scope**                      | For each reporting module (CIRS, complaints, ideas, hints, employee feedback, faults): **Organisational**, **Unit with insight** or **Unit without insight**. |
| **Cirrnet**                              | The Swiss national network for sharing critical incident reports. A unit can forward CIRS reports to it.                                                      |
| **Fault groups**                         | Shown as "Malfunction Group". Groups used to sort equipment fault reports.                                                                                    |
| **Clone**                                | Copy entries (categories, contacts, qualification groups, fault groups) from one unit into another.                                                           |

---

## 3. Roles

| Role                    | What they typically do here                                                                                                                                                                               |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Creates organisations for invoice customers. Sees every organisation and unit. Deletes organisations. Deletes anything in audit-safe mode. Changes a unit back from audit-safe mode.                      |
| **Group Administrator** | Looks after all organisations of the group. Creates organisations online, edits and deactivates them. Creates, edits, deactivates and deletes units. Sets up unit settings and clones them between units. |
| **Administrator**       | Looks after the own organisation and all its units. Edits and deactivates the organisation. Creates, edits, deactivates and deletes units. Clones unit settings. Adds external reporting offices.         |
| **Power User**          | Keeps the own unit's profile and settings up to date (contacts, categories, qualification groups, fault groups). Sets up Cirrnet.                                                                         |
| **Management**          | Reads the unit profile. Maintains contacts, categories and qualification groups. Works on fault groups as Fault Officer.                                                                                  |
| **Professional**        | Reads the unit profile and contact list. Adds contacts. Works on fault groups as Fault Officer.                                                                                                           |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition · – = not given in the sheet · ↳ = same group as the row above.

### 4.1 Organisation (Roles & Rights sheet)

| Description                                                                      | Action     | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| -------------------------------------------------------------------------------- | ---------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Sees all organisations and units and has access to details                       | visible    | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Option 1: create an organisation with a unit via RiQS Administrator (on invoice) | create     | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Option 2: create online, organisation with unit (online or on invoice)           | create     | ✅         | ✅          | ❌    | ❌         | ❌         | ❌           |
| Edit the organisation                                                            | edit       | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete an organisation                                                           | delete     | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Deactivate an organisation                                                       | deactivate | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |

### 4.2 Unit (Roles & Rights sheet)

| Description                                                                         | Action                    | RiQS Admin | Group Admin | Admin | Power User                                | Management                                | Professional                              |
| ----------------------------------------------------------------------------------- | ------------------------- | ---------- | ----------- | ----- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| Sees the own organisation with all units                                            | visible                   | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| Unit                                                                                | create                    | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | visible                   | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ✅                                        |
| ↳                                                                                   | edit                      | ✅         | ✅          | ✅    | ✅                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | delete in regular version | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | delete in audit-safe mode | ✅         | ❌          | ❌    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | deactivate                | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| Licence and assign extra storage and/or tokens to units                             | licence and assign        | ✅         | ✅          | ✅    | Only if released by admin                 | ❌                                        | ❌                                        |
| Unit and supplier details (Clone = copy from one unit to another)                   | create                    | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ✅                                        |
| ↳                                                                                   | visible                   | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ✅                                        |
| ↳                                                                                   | edit                      | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| ↳                                                                                   | clone                     | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | download contact list     | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ✅                                        |
| ↳                                                                                   | delete in regular version | ✅         | ✅          | ✅    | ✅                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | delete in audit-safe mode | ✅         | ❌          | ❌    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | deactivate                | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| Categories and sub-categories (Clone = copy from one unit to another)               | add                       | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| ↳                                                                                   | clone                     | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | edit                      | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| ↳                                                                                   | delete in regular version | ✅         | ✅          | ✅    | ✅                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | delete in audit-safe mode | ✅         | ❌          | ❌    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | deactivate                | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| Create qualification & authorisation groups (Clone = copy from one unit to another) | create                    | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| ↳                                                                                   | clone                     | ✅         | ✅          | ✅    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | delete in regular version | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| ↳                                                                                   | delete in audit-safe mode | ✅         | ❌          | ❌    | ❌                                        | ❌                                        | ❌                                        |
| ↳                                                                                   | deactivate                | ✅         | ✅          | ✅    | ✅                                        | ✅                                        | ❌                                        |
| Cirrnet configuration                                                               | activate / deactivate     | ✅         | ✅          | ✅    | ✅                                        | ❌                                        | ❌                                        |
| Cirrnet credentials                                                                 | add                       | ✅         | ✅          | ✅    | ✅                                        | ❌                                        | ❌                                        |
| Fault groups (Clone = copy from one unit to another)                                | add                       | ✅         | ✅          | ✅    | ✅                                        | Only as Fault Officer                     | Only as Fault Officer                     |
| ↳                                                                                   | clone                     | ✅         | ✅          | ✅    | Only as Fault Officer of the organisation | Only as Fault Officer of the organisation | Only as Fault Officer of the organisation |
| ↳                                                                                   | deactivate                | ✅         | ✅          | ✅    | ✅                                        | Only as Fault Officer                     | Only as Fault Officer                     |
| ↳                                                                                   | edit                      | ✅         | ✅          | ✅    | ✅                                        | Only as Fault Officer                     | Only as Fault Officer                     |
| ↳                                                                                   | delete in regular version | ✅         | ✅          | ✅    | ✅                                        | Only as Fault Officer                     | Only as Fault Officer                     |
| ↳                                                                                   | delete in audit-safe mode | ✅         | ❌          | ❌    | ❌                                        | ❌                                        | ❌                                        |

### 4.3 Other rules on this page

Not in the workbook. Taken from the feature list and the app.

| Action                             | RiQS Administrator | Group Administrator | Administrator | Power User | Management | Professional |
| ---------------------------------- | ------------------ | ------------------- | ------------- | ---------- | ---------- | ------------ |
| Add an external reporting office   | ✅                 | ✅                  | ✅            | ❌         | ❌         | ❌           |
| Switch a unit to audit-safe        | ✅                 | ✅                  | ✅            | ✅         | ❌         | ❌           |
| Switch a unit back to regular      | ✅                 | ❌                  | ❌            | ❌         | ❌         | ❌           |
| See the unit's Billing details tab | ✅                 | ✅                  | ✅            | ✅         | ❌         | ❌           |

---

## 5. Set-up flow

```
Organisation created → Units created → Unit settings filled in → Users added → Daily work
```

1. **Organisation.** Either a RiQS Administrator creates it for a customer who pays by invoice, or the customer signs up online and pays (see Subscription & billing). It gets a name, address, contact details, a subscription and a theme (logo and colours).
2. **Units.** Units are created under the organisation. Each unit gets a name, an address, a number of full-time users, its RIQS version (regular or audit-safe), the modules it may use (Access Control) and its reporting set-up.
3. **Unit settings.** Filled in on the unit's Information tab: contact list, categories, qualification groups, Cirrnet and fault groups.
4. **Users.** Added to the unit (see Users).
5. **Maintenance.** Units are kept up to date or, when no longer needed, deleted.

### 5.1 Where each role lands

- RiQS Administrators and Group Administrators see the list of organisations and the list of units.
- Administrators land on their own organisation.
- Power Users, Management and Professionals open their own unit's page directly.

### 5.2 Tabs

- **Unit page:** Information (profile and settings, everyone) and Billing details (not shown to Management and Professional).
- **Organisation page:** Overview (profile, administration, purchase rights, external reporting offices, colours, usage, list of units) and Billing details.

---

## 6. RIQS version of a unit

```
Regular Version → "Audit save" Version      (one way, for normal users)
"Audit save" Version → Regular Version      (RiQS Administrator only)
```

---

## 7. Rules

### 7.1 Limits

- **Full-time users per unit:** at least **5**, at most **500**. Only active users count against the limit (see Users).
- **External reporting offices:** at most **2** per organisation.

### 7.2 Audit-safe mode

- Switching to audit-safe is **one way for customers**. RiQS Administrators, Group Administrators, Administrators and Power Users can switch a unit from Regular Version to "Audit save" Version.
- Once audit-safe, the switch is **locked** for everyone except the RiQS Administrator.
- In audit-safe mode, **only the RiQS Administrator** can delete units and unit settings.

### 7.3 Deleting

- **Organisation:** only the RiQS Administrator. RIQS shows a warning when something blocks the delete.
- **Unit:** RiQS Administrators, Group Administrators and Administrators (regular version). A unit **cannot** be deleted if it is the **primary unit** of the Organisation Admin or the Deputy Admin. The app shows a warning.
- **Categories and sub-categories:** cannot be deleted once used somewhere else. **Deactivate** them instead.

### 7.4 Deactivating

- **Organisations and units:** RiQS Administrators, Group Administrators and Administrators.
- **Contacts, categories and qualification groups:** everyone except Professional.

### 7.5 Fault groups

- RiQS Administrators, Group Administrators, Administrators and Power Users may add, edit, deactivate and delete fault groups.
- Management and Professionals may do this **only as Fault Officer**.
- Cloning fault groups to another unit: RiQS Administrators, Group Administrators and Administrators. Other roles only as Fault Officer of the organisation.
- A fault group that is **already used** in a fault report cannot be deleted, except by the RiQS Administrator.

### 7.6 Unit switching

- RiQS Administrators, Group Administrators and Administrators change unit with the **Unit Switcher** in the sidebar.
- Other users who belong to several units **choose the unit at login**.
- RIQS always opens the user's **primary unit** by default.

### 7.7 Planned

- The organisation tabs "Group Builder" and "Roles & Permit" exist in design but are not shown yet.

---

## 8. Open questions (for the Product Owner)

1. **Fault groups for Power Users.** The Roles & Rights sheet lets Power Users add, edit, deactivate and delete fault groups without the Fault Officer function. The feature list speaks of "an admin or Fault Manager". This document follows the sheet. Please confirm.
2. **Deactivating organisations and units.** The Roles & Rights sheet lists "deactivate" for organisations and units, but there is no Deactivate action on these screens yet. Is it planned?
3. **External reporting offices.** The Roles & Rights sheet does not say who may add them. Is it RiQS Administrator and Administrator only, or also Group Administrator?
4. **Menu names.** The left menu shows "Organizations", "My Organization" and "My Unit" depending on the role, and some screens say "Units". Which names are final?

---

## 9. Connected modules

| Module                     | Relation                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Users**                  | Every user belongs to at least one unit. The unit's full-time user number limits how many users can be active. |
| **Subscription & billing** | The organisation's subscription. Storage, tokens and e-signatures can be shared out to units.                  |
| **Incident Reports**       | Uses the reporting scope, the visibility setting, Cirrnet and the fault groups set here.                       |
| **Equipment**              | Uses the contact list (suppliers) and fault groups.                                                            |
| **Most modules**           | Tasks, trainings, documents and risks use the unit's categories.                                               |
