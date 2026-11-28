---
title: Hint Management – Business Rules
module: reporting-hints
language: en
translation-of: reporting-hints-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Incident Reports overview (riqs-docs.selisecloud.com/reporting, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Hint Management (riqs-docs.selisecloud.com/reporting/hints, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Hint"
updated: 2026-11-28
---

# Hint Management – Business Rules

This document holds only the business rules for the Hints tab: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are. Rules shared by all six report types are repeated here in short, so this tab stands on its own.

---

## 1. Purpose

Hint Management is the organisation's **whistleblowing channel**, for problems too sensitive for the normal channels: suspected fraud, harassment, data protection breaches, or a colleague breaking the rules.

- A hint goes to the **Hint Officer** of the organisation.
- The person reporting can stay **anonymous**.
- They can also send the hint to an **external reporting office**: an outside contact the organisation has named, for example a lawyer or ombudsperson.
- **Unlike the other report types, Hint Management always works for the whole organisation.** There is one Hint Officer team for all units, and no reporting levels.

---

## 2. At a glance

| Item                 | Rule                                    |
| -------------------- | --------------------------------------- |
| **Board columns**    | New Hint → In Process → Implemented     |
| **Anonymous?**       | Optional (the writer chooses)           |
| **Handled by**       | Hint Officer, and only the Hint Officer |
| **Can be set up at** | Organisation only (Organizational)      |
| **Delete**           | RiQS Administrator only                 |

---

## 3. Key terms

| Term                          | Meaning                                                                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Hint (card)**               | A report of suspected wrongdoing or a serious problem, shown as a numbered card.                                                                                                                       |
| **Hint Officer**              | The person or people appointed to handle hints for the whole organisation. A **function role** on top of a normal role.                                                                                |
| **Type of hint**              | The subject: Working Conditions, Occupational Safety, Suspected Fraud, Compliance Violation, Data Protection Violation, Discrimination or Harassment, IT Security, Patient Safety, Quality Deficiency. |
| **External reporting office** | An outside contact set up for the organisation. It receives hints by email and opens them through a link, seeing only the hints sent to it.                                                            |
| **I wish to report**          | The part of the form where the reporter chooses whether the hint also goes to the external reporting office.                                                                                           |
| **Decision**                  | The officer's result for the hint, recorded with the next steps and planned measures, and whether the hint was followed up or not.                                                                     |
| **Active / inactive**         | An inactive hint is switched off: hidden from the normal board and read-only, but kept.                                                                                                                |

---

## 4. Roles

| Role                          | What they typically do here                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**        | Appoints the officer when asked, sets up the external office, can delete hints. **Does not write hints and does not see all hints (§6.5).** |
| **Group Administrator**       | Appoints the Hint Officer and sets up the external reporting office. Can write hints.                                                       |
| **Administrator**             | Appoints the Hint Officer, sets up the external office, reads all hints of the organisation, downloads the overview.                        |
| **Power User**                | Reads all hints of the organisation and downloads the overview.                                                                             |
| **Management / Professional** | Write hints, and see only their own (and hints they got a To-Do on).                                                                        |
| **Hint Officer**              | **The only role that processes hints.** Can also set up the external reporting office.                                                      |
| **External reporting office** | Receives and reads the hints sent to it, outside RIQS, through a link.                                                                      |

Who can be appointed as Hint Officer: **Administrator, Power User, Management**.

---

## 5. Flow

```
Reported → In Process (investigated, measures planned) → Implemented (with decision)
```

| Column          | What it means                         | What moves it on                                    |
| --------------- | ------------------------------------- | --------------------------------------------------- |
| **New Hint**    | Received, not yet handled.            | The officer takes it up and drags it to In Process. |
| **In Process**  | Being investigated; measures planned. | Done: drag to Implemented.                          |
| **Implemented** | Closed, with the officer's decision.  | Can be dragged back to In Process.                  |

### 5.1 Moving cards

- A card moves **one column forward at a time**. **It cannot skip a column** ("invalid move").
- From the last column a card can go **back to the middle one**.
- Hints cannot move to another board.

### 5.2 Actions and deactivating

- To-Dos and guides (the measures) can be added **only while the hint is active and not closed**, and only if the unit has the To-Do / Process Guide module.
- **Only the Hint Officer can deactivate a hint.** This also deactivates the To-Dos and guides attached to it.
- **Inactive hints are read-only:** no editing, moving, copying or adding To-Dos. Reactivate first.

---

## 6. Rules

### 6.1 Creating

- **Every role except the RiQS Administrator can write a hint.** This includes Group Administrators and Administrators.
- **Hint title and description are required.** The form also asks for the type of hint, urgency, incident date, location, people involved, measures already taken, keywords and attachments.
- The writer chooses **I wish to report**: whether the hint also goes to the external reporting office.

### 6.2 Anonymity

- The writer can switch on **send anonymously**. The name is then hidden.

### 6.3 What the officer records

- In the details the officer records the **decision**, the **next steps**, the **planned measures**, and whether the hint was **followed up** or **not followed up**.

### 6.4 The external reporting office

- It is set up **for the organisation**, together with the report types it receives. The **RiQS Administrator, Group Administrator, Administrator and Hint Officer** can set it up and change it.
- When a writer chooses it, the office gets an **email with a link** to the hint.
- **Sending later:** only the Hint Officer can switch on "to the external reporting office" on an existing hint. The office gets its email **only once per hint**.
- The office sees **only the hints sent to it**, not the rest.

### 6.5 Who sees hints

- **Management and Professionals** see only the hints they wrote themselves, and hints they got a To-Do on.
- **Administrators, Power Users and the Hint Officer** see all active and inactive hints of the organisation.
- **The RiQS Administrator and Group Administrator do not see all hints.**

### 6.6 Notifications

- On a new hint the **Hint Officers get an email** and the **writer gets a confirmation email**.
- If the external office was chosen, it gets an email with a link.
- The **New** badge also shows on the card, and the tab shows how many new reports are waiting.

### 6.7 Processing, deactivating and deleting

- **Only the Hint Officer can process, move or deactivate hints. Administrators cannot.**
- **Delete:** only the RiQS Administrator, in every mode. Everyone else deactivates, and then only the Hint Officer can.

### 6.8 Setting up Hint Management

- **Appoint the Hint Officer:** RiQS Administrator, Group Administrator, Administrator. Changing the officer is the same.
- Hint Management can only be set to **Organizational**.

---

## 7. Permissions

✅ = allowed · ❌ = not allowed. The Hint Officer column is the function role, added on top of the person's main role. Hints have no levels, so one table covers everything.

| Action                                             | RiQS Admin | Group Admin | Admin | Hint Officer | Power User | Management | Professional |
| -------------------------------------------------- | ---------- | ----------- | ----- | ------------ | ---------- | ---------- | ------------ |
| Appoint or change the Hint Officer                 | ✅         | ✅          | ✅    | ❌           | ❌         | ❌         | ❌           |
| Appoint or edit the external reporting office      | ✅         | ✅          | ✅    | ✅           | ❌         | ❌         | ❌           |
| Write a hint                                       | ❌         | ✅          | ✅    | ✅           | ✅         | ✅         | ✅           |
| Edit a hint (process, move, create To-Do or guide) | ❌         | ❌          | ❌    | ✅           | ❌         | ❌         | ❌           |
| Deactivate a hint                                  | ❌         | ❌          | ❌    | ✅           | ❌         | ❌         | ❌           |
| See all active hints                               | ❌         | ❌          | ✅    | ✅           | ✅         | ❌         | ❌           |
| See all inactive hints                             | ❌         | ❌          | ✅    | ✅           | ✅         | ❌         | ❌           |
| Download the overview                              | ❌         | ❌          | ✅    | ✅           | ✅         | ❌         | ❌           |
| Delete a hint                                      | ✅         | ❌          | ❌    | ❌           | ❌         | ❌         | ❌           |

---

## 8. Open questions (for the Product Owner)

1. **Who sees all hints:** the sheet has two rows that disagree. "Hint report – visible" also lists the RiQS Administrator and Group Administrator. The Product Owner confirmed the "Sees all …" rows are right, and this document follows them.
2. **Appointing the officer:** the sheet lets the Administrator appoint and change the officer; the feature list does not. The Product Owner confirmed the sheet is right.
3. **No open questions remain** for this tab.

---

## 9. Connected modules

| Module                   | Relation                                         |
| ------------------------ | ------------------------------------------------ |
| **Organisation & units** | Where the external reporting offices are set up. |
| **Open Items**           | Measures as To-Dos.                              |
| **Process Guide**        | Measures as process guides.                      |
