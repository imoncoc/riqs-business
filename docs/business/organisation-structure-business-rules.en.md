---
title: How RIQS Is Organised – Business Rules
module: how-riqs-is-organised
language: en
translation-of: organisation-structure-business-rules.bn.md
sources:
  - RIQS Knowledge Base – How RIQS is organised (riqs-docs.selisecloud.com/foundations/how-riqs-is-organised, last reviewed 2026-10-26)
updated: 2026-11-28
---

# How RIQS Is Organised – Business Rules

This document holds the rules about the structure of RIQS: the levels a customer has, where data lives, which unit a user works in, the audit-safe mode, and what decides what a user can see.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

RIQS is built in layers: a **group** can hold several **organisations**, an **organisation** holds one or more **units**, and every **user** works in at least one unit.

---

## 2. The building blocks

```
Group (optional)
└── Organisation (e.g. "Medical Centre North Ltd.")
    ├── Unit (e.g. "Practice Zurich")
    │   ├── Users
    │   └── Unit data (documents, shift plans, tasks, equipment, reports …)
    └── Unit (e.g. "Practice Basel")
        └── …
```

| Level            | What it is                                                                                        | Example                                         |
| ---------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **Group**        | Several organisations that are managed together.                                                  | A chain that owns several companies.            |
| **Organisation** | The customer company. It holds the subscription, billing and organisation-wide settings.          | "Medical Centre North Ltd."                     |
| **Unit**         | One team, site or practice inside the organisation. Almost all daily work happens at unit level.  | "Practice Zurich"                               |
| **User**         | A person who logs in. Each user has **one primary unit** and may also have access to other units. | A nurse in Zurich who sometimes helps in Basel. |

In some screens of the app, a unit is called a **Client**. They mean the same thing.

---

## 3. Organisation level vs unit level

- **Most things live inside one unit.** For example a shift plan, a task list, a device or an incident report. Only the people of that unit, and admins above them, see it.
- **Some things can be set up at organisation level**, so that they apply to all units:
  - documents and folders in RiQS-Pedia that the whole organisation shares,
  - officers who act for the whole organisation (for example a CIRS Officer for the organisation),
  - subscription, licences, AI tokens and storage, which the organisation can share out to units.
- Each module document says which of its items can live at organisation level.

---

## 4. Primary unit and switching units

- When a user logs in, RIQS opens their **primary unit**.
- **Administrators** (RiQS Administrator, Group Administrator, Administrator) can use the **unit switcher** at the top of the screen to change to another unit at any time. They do not need to log in again.
- Other users who belong to more than one unit **choose the unit when they log in**.
- **What the user sees** (menu, data, buttons) always belongs to the unit they are currently in.

---

## 5. Audit-safe mode

Some customers must keep a full, unchangeable record for audits. For them, RIQS can run in **audit-safe mode**.

| Version        | Deleting records                                                                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Regular**    | Authorised users can delete records.                                                                                                                   |
| **Audit-safe** | Deleting is blocked for client users. Normally **only the RiQS Administrator** can delete. Users **deactivate** items instead, so the history is kept. |

- The permission tables in every module document show both cases where they differ.
- A unit on the regular version can later switch to audit-safe (see Subscription & billing).

---

## 6. What decides what a user can see?

Three things together:

1. **Subscription.** Is the module part of the organisation's package? If not, the menu entry is hidden for everyone.
2. **Role.** What is the user allowed to do? See Roles & Permissions.
3. **Assignment.** Some items are only for specific people, for example a restricted document, an assigned task, or a training the person was invited to.

---

## 7. Open questions

The source page raises no open questions for this topic. Module-level questions stay in each module document.

---

Last reviewed: 2026-10-26
