---
title: Risk Management – Business Rules
module: risk-management
language: en
translation-of: risk-management-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Risk Management (riqs-docs.selisecloud.com/risk-management, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Risk Mgt - Equipment Mgt"
updated: 2026-11-28
---

# Risk Management – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Find the risks in the unit, rate how serious they are, decide what to do about them, and follow the measures until the risk is under control.

Every practice or department has things that could go wrong: a device fails, a drug is mixed up, a new colleague is not trained in time. Risk Management is where these risks are written down **before something happens**, and where the response is tracked.

- It is a **risk register with a built-in to-do list**.
- For each risk: what could happen, why, and what is already in place.
- An **assessment** rates impact and probability; RiQS turns this into a **risk value** (for example 3/4) on a coloured matrix.
- A **measure** is chosen (avoid, reduce, monitor or accept), and **To-Dos** are created for the people who must act.
- When the risk is under control, an Administrator, Power User or Management user **approves** it.
- The dashboard shows management all risks of the unit at a glance: how many, how serious, and how many measures are still open.

**Menu name:** Risk-Management.

---

## 2. Key terms

| Term                         | Meaning                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Risk**                     | Something that could go wrong in the unit. It has a name, topic, category, sub-category, owners and a description. |
| **Topic**                    | The broad area. Four topics: **instruments, administration, staff, drug products**.                                |
| **Risk Owner**               | The person responsible for the risk.                                                                               |
| **Professional (on a risk)** | The people who work on the risk. **Not the same as the Professional role.**                                        |
| **Assessment**               | One rating of the risk at a point in time. A risk can have many; **the newest one counts**.                        |
| **Current value**            | Impact and probability together, written as impact/probability, for example **4/3**.                               |
| **Target value**             | The value to reach after the measures, for example **2/2**.                                                        |
| **Measure**                  | The strategy: avoid, mitigate, monitor or accept.                                                                  |
| **Measures taken / pending** | The To-Dos created for the risk that are done, or still open.                                                      |
| **CIRS incident**            | A report from Incident Reports that can be linked to a risk as evidence.                                           |

### 2.1 Rating scales

| Impact | Meaning       |
| ------ | ------------- |
| 1      | Insignificant |
| 2      | Low           |
| 3      | Noticeable    |
| 4      | Critical      |
| 5      | Catastrophic  |

| Probability | Meaning    |
| ----------- | ---------- |
| 1           | Unlikely   |
| 2           | Very rare  |
| 3           | Rare       |
| 4           | Possible   |
| 5           | Frequently |

| Assessment (verdict) | Meaning                  |
| -------------------- | ------------------------ |
| 1                    | Acceptable               |
| 2                    | Conditionally acceptable |
| 3                    | Not acceptable           |

| Measure           | Meaning                      |
| ----------------- | ---------------------------- |
| **Avoid risk**    | Remove the cause             |
| **Mitigate risk** | Reduce impact or probability |
| **Monitor risk**  | Keep watching it             |
| **Accept risk**   | Live with it                 |

---

## 3. Roles and permissions (Role permission)

| Role                                  | What they typically do                                                                                                           |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**                | Supports clients. Sees and manages risks, deletes assessments. **Cannot approve risks.**                                         |
| **Group Administrator**               | Oversees risks across the group's organisations. **Cannot approve risks.**                                                       |
| **Administrator**                     | Manages and approves risks across all units of the organisation.                                                                 |
| **Power User**                        | Runs risk management for the unit: creates, assesses, follows up and approves.                                                   |
| **Management**                        | Creates, edits, assesses and approves risks, and creates To-Dos. **Cannot delete risks.**                                        |
| **Professional**                      | **No access to Risk Management as a role.** Can still be named as risk owner or professional on a risk, and receives the To-Dos. |
| **Equipment Officer** (function role) | The Roles & Rights sheet gives the same risk rights as a Power User (§12).                                                       |

> **Important:** approving a risk is only for **Administrator, Power User and Management**. The two "higher" admin roles — RiQS Administrator and Group Administrator — **cannot approve**.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Roles & Rights sheet

| Action                                         | RiQS Admin | Group Admin | Admin | Equipment Officer | Power User | Management | Professional |
| ---------------------------------------------- | ---------- | ----------- | ----- | ----------------- | ---------- | ---------- | ------------ |
| Create, assess a risk, define measures         | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| See risks                                      | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Edit risks                                     | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Delete (regular version)                       | ✅         | ✅          | ✅    | ✅                | ✅         | ❌         | ❌           |
| Delete (audit-safe mode)                       | ✅         | ❌          | ❌    | ❌                | ❌         | ❌         | ❌           |
| Activate / deactivate                          | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| See risk reports (overview, total, individual) | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |
| Export risk reports                            | ✅         | ✅          | ✅    | ✅                | ✅         | ✅         | ❌           |

### 4.2 Other (not in the sheet; from the feature list and the app)

| Action                                  | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| --------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Open the dashboard, search, filter      | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Add / edit an assessment                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| **Delete an assessment**                | ✅         | ✅          | ❌    | ❌         | ❌         | ❌           |
| Link a CIRS incident                    | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Create a To-Do from a risk              | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| **Approve a risk**                      | ❌         | ❌          | ✅    | ✅         | ✅         | ❌           |
| Download the Excel report for all units | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

---

## 5. Flow and statuses

1. **Identify:** someone creates a risk: what could happen, impact, causes, existing measures. CIRS incidents can be linked as proof the risk is real.
2. **Assess:** rate impact, probability and verdict, pick a target value and a measure. Now or later.
3. **Act:** create To-Dos from the risk for the people who must carry out the measures. The risk shows how many measures are taken and pending.
4. **Re-assess:** when things change, add a new assessment. **The history of all assessments is kept.**
5. **Approve:** when the risk is under control, an Administrator, Power User or Management user approves it. **It is then locked.**

### 5.1 Statuses (set automatically)

```
Identified → Pending → Approved
```

| Status         | Meaning                                       | What moves it on                                 |
| -------------- | --------------------------------------------- | ------------------------------------------------ |
| **Identified** | The risk exists but has **no assessment** yet | Adding the first assessment                      |
| **Pending**    | At least one assessment, not approved yet     | An Admin, Power User or Management user approves |
| **Approved**   | Approved. **Read-only.**                      | **No way back** (§12)                            |

- Separately, each risk is **Active** or **Inactive**. Inactive risks are kept for the record but hidden from the default list.

---

## 6. Creating a risk

| Item                                                             | Rule                                              |
| ---------------------------------------------------------------- | ------------------------------------------------- |
| Risk name                                                        | **Required**                                      |
| Topic                                                            | **Required**                                      |
| Category, sub-category                                           | **Required**                                      |
| Risk owner                                                       | **At least one**                                  |
| Professional (on the risk)                                       | **At least one**                                  |
| Incident description, impact, causes, existing measures, remarks | Optional                                          |
| Linked CIRS incidents                                            | Optional, one or more                             |
| Assessment                                                       | Now, or "save without assessment" to assess later |

- **Who can be picked as owner or professional:** **active** users of the unit with the role **Power User, Management or Professional**.
- After saving: status **Identified** (no assessment) or **Pending** (with assessment).
- **Copy** creates a new risk pre-filled from this one.

---

## 7. Assessment rules

- **All five are required:** impact, probability, assessment (verdict), target value and measure.
- **The new assessment becomes the current one.** The matrix shows the current and target values.
- Older assessments stay in the history.
- **The last assessment cannot be deleted.** Delete is only possible when a risk has more than one assessment.
- Deleting an assessment: RiQS Admin and Group Admin only (§12).

---

## 8. Measures and To-Dos

- To-Dos are created **from the risk**, while the risk is **not approved**.
- The To-Do is pre-filled with the risk, its category and topic. Pick the people and the due date.
- The To-Do appears on the risk under **Measures pending** until completed, then under **Measures taken**.
- Who can: RiQS Admin, Group Admin, Admin, Power User, Management.
- A Professional named on the risk **receives** the To-Dos, even though they have no access to the module.

---

## 9. Approval

- **Who approves:** Administrator, Power User, Management. **Not RiQS Admin or Group Admin.**
- **Approved means locked.** After approval nobody can:
  - edit the risk,
  - add, edit or delete assessments,
  - create To-Dos for it.
- There is no way to undo an approval (§12).

---

## 10. Deactivating and deleting

- **Active / Inactive:** inactive risks are kept for the record but hidden from the default list.
- **Deleting a risk also deletes its assessments and the To-Dos created from it.**
- Several risks can be deleted at once.
- **Regular version:** RiQS Admin, Group Admin, Admin, Equipment Officer, Power User. **Management and Professional cannot.**
- **Audit-safe mode:** **only the RiQS Administrator** can delete. Others deactivate instead.

---

## 11. Dashboard, search and reports

### 11.1 Dashboard charts

- **Matrix by topic:** current and target values of the risks.
- **Bar chart:** identified, pending and approved risks, split by verdict (acceptable, conditionally acceptable, not acceptable).
- **Action graph:** the To-Dos (measures).

### 11.2 Search and filters

- Search by name.
- Filters: category, topic, risk status, owner, professional, added by, created or updated date, measure status, active status, impact, probability, assessment, measure, value, target value.

### 11.3 Reports

| Report                                  | Format |
| --------------------------------------- | ------ |
| Risk overview for the unit, with charts | PDF    |
| The filtered unit                       | Excel  |
| All units                               | Excel  |
| One risk                                | PDF    |

---

## 12. Open questions (for the Product Owner)

1. **Reopening an approved risk:** there is no way to undo an approval. Is that intended?
2. **RiQS Administrator and the active switch:** the Roles & Rights sheet says the RiQS Admin can activate and deactivate risks; the feature list leaves it open. Please confirm.
3. **Topic names:** some topic names show placeholder text (for example "Topic 7"). What are the correct names for the four topics?
4. **Equipment Officer:** the role sheet gives the Equipment Officer full risk rights. Does being an Equipment Officer really grant Risk Management rights?
5. **Deleting an assessment** is limited to RiQS Admin and Group Admin in the feature list (the sheet does not mention it). Should Administrators and Power Users not be able to remove a wrong assessment?

---

## 13. Connected modules

| Module                  | Relation                                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------------------- |
| **Incident Reports**    | CIRS reports can be linked to a risk as evidence.                                                        |
| **Open Items**          | Measures are carried out as To-Dos created from the risk; their status feeds "measures taken / pending". |
| **Configurator**        | The categories and sub-categories for risks are set up there.                                            |
| **Equipment**           | Device risks are usually recorded under the instruments topic.                                           |
| **Reports & downloads** | Risk overview and single-risk reports.                                                                   |
