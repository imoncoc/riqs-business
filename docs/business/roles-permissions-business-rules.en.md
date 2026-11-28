---
title: Roles & Permissions – Business Rules
module: roles-and-permissions
language: en
translation-of: roles-permissions-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Roles & permissions (riqs-docs.selisecloud.com/foundations/roles-and-permissions, last reviewed 2026-10-27)
  - Roles & Rights workbook (General sheet), the permission source of truth (decision D-3)
updated: 2026-11-28
---

# Roles & Permissions – Business Rules

This document holds the rules that apply across all modules: which main roles exist, what function roles add, and who can manage users and roles.
Module documents only describe their own part. Where a module differs, its document wins.

---

## 1. Purpose

Every user has **one main role**, which sets how much they can do. A user can also hold **function roles** (for example "CIRS Officer"), which add rights for one special area without changing the main role.

---

## 2. The six main roles

From most to least powerful:

| Role                    | Who is it?                                | Scope                                          | In short                                                                                   |
| ----------------------- | ----------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **RiQS Administrator**  | The RIQS platform team                    | All organisations                              | Creates organisations, supports clients. The only role that can delete in audit-safe mode. |
| **Group Administrator** | Client admin for a group of organisations | All organisations in the group and their units | Manages several organisations at once.                                                     |
| **Administrator**       | Client admin for one organisation         | Own organisation and all its units             | Sets up units, users, subscription and organisation-wide settings.                         |
| **Power User**          | Lead of a unit                            | Own unit (or several, if given)                | Manages the unit: users, content, plans and officers.                                      |
| **Management**          | Unit management                           | Own unit                                       | Mostly reads and runs daily operations. Fewer setup rights than a Power User.              |
| **Professional**        | Regular staff member                      | Own unit                                       | Does the daily work: reads, fills in, completes and reports.                               |

**Older names:** Professional was called _Employee A_. The role _Employee B_ has been removed.

**Rule of thumb:**

- Set up and configure → Administrator / Power User
- Plan and follow up → Power User / Management
- Do and report → Professional (and everyone else)

---

## 3. Function roles

A function role gives one person extra rights for one area, on top of their main role. For example, a Professional can be the unit's Fault Officer.

| Function role                                                | Responsible for                                                     | Module           |
| ------------------------------------------------------------ | ------------------------------------------------------------------- | ---------------- |
| **CIRS Officer**                                             | Reviewing and handling critical incident reports                    | Incident Reports |
| **Complaint Officer**                                        | Handling complaints                                                 | Incident Reports |
| **Ideas Officer**                                            | Reviewing improvement ideas                                         | Incident Reports |
| **Feedback Officer**                                         | Handling employee feedback                                          | Incident Reports |
| **Fault Officer**                                            | Handling fault reports and fault groups                             | Incident Reports |
| **Hint Officer**                                             | Handling hints                                                      | Incident Reports |
| **Equipment Officer**                                        | Looking after devices and their maintenance                         | Equipment        |
| **RiQS-Pedia Officer / Unit Manager / Organisation Manager** | Managing folders, documents, approvals and templates in the library | RiQS-Pedia       |
| **Auditor / Committee**                                      | Reviewing and deciding in survey certification                      | Surveys          |

**Scope of officers:** an officer can be set per **unit** or for the **whole organisation**, depending on the module.

---

## 4. Who can manage users and roles?

✅ = allowed · ❌ = not allowed. This is a summary of the official role sheet. The Users document has the full table.

| Action                                                       | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Create and invite users, edit user data                      | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Activate / deactivate users                                  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| First activation of another user                             | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Make someone an Administrator (must already be a Power User) | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Make someone a Power User for one unit                       | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Make someone a Power User for several units                  | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Set the CIRS Officer for the organisation                    | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete a user (regular version)                              | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete a user in audit-safe mode after activation            | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Change own password                                          | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |

---

## 5. How to read permission tables

Every module document has a "Who can do what" table:

- ✅ = allowed
- ❌ = not allowed
- **Text** = allowed with a condition, for example _own unit only_, _only if assigned_, or _only as Fault Officer_.
- **Delete (regular)** and **Delete (audit-safe)** are listed separately where they differ. See the audit-safe rule in _How RIQS is organised_.

---

## 6. Rules that apply everywhere

- A Group Administrator or Administrator has the rights of a Power User in their own primary unit.
- **Rights always apply inside the unit the user is currently in.** A Power User of unit A is not a Power User of unit B unless they were given that.
- **Source of truth:** the Roles & Rights workbooks decide permissions. Where the app differs from them, the gap is tracked and the app is aligned later (decision D-3).
- **If a button is missing**, check three things in this order: the subscription, the user's role, and whether the item is assigned to them.

---

## 7. Open questions (for the Product Owner)

The source page raises no open questions for this topic. Module-level questions stay in each module document.

---

Last reviewed: 2026-10-27
