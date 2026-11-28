---
title: Training – Business Rules
module: training
language: en
translation-of: training-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Training (riqs-docs.selisecloud.com/training, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Monitor-Training-Guide-To-Dos"
updated: 2026-11-28
---

# Training – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Every practice has things staff must know and prove they know: hygiene rules, how to use a device, data protection.
Training turns this into a short online quiz with reading material. Build the training, assign it to the right people with a due date, and see who has passed and who has not.

People take the training, see right away whether they passed, and can try again as often as needed.
Managers see who has completed it and who has not, and can download a report as proof, for example for an inspection.

### 1.1 The two parts

| Part                              | What it is                                                                                                                                                               | Where it is managed             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| **Training module** (the content) | A description, optional documents or links, and multiple-choice questions with the correct answers marked. It also has a **Fulfilment Level**: the pass mark in percent. | Configurator, tab **Trainings** |
| **Training** (the assignment)     | A module given to units and people, with a due date. It tracks who has passed.                                                                                           | Training menu                   |

Rule of thumb: the module says _what_ people must know. The assignment says _who_ must know it and _by when_.

---

## 2. Key terms

| Term                              | Meaning                                                                                                                                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Training module**               | The content: description, attachments and questions. Built in the Configurator.                                                        |
| **Training (assignment)**         | A training module given to units and people, with a due date. This is what the Training list shows.                                    |
| **Topic**                         | The subject area of the training (for example Topic 1 to Topic 10, as set up for the organisation). Used to find and filter.           |
| **Sector / Sub group**            | Further grouping of trainings, shown as columns in the list.                                                                           |
| **Fulfilment Level**              | The pass mark, from 0 to 100%. Shown in the details as **Criteria for completion**.                                                    |
| **Assignment (who)**              | Who must take the training: all employees of the unit, selected users, or selected User-Groups (Power User, Management, Professional). |
| **Supervisory group**             | The people who follow the training (Management).                                                                                       |
| **Attempt / tries**               | Each time a person submits the training. All attempts are kept.                                                                        |
| **Best Score**                    | A person's highest score. This is the score that counts.                                                                               |
| **Completed / Not completed yet** | Completed means the person's best score reached the Fulfilment Level.                                                                  |
| **Active / Inactive**             | An inactive training is switched off but kept.                                                                                         |

### 2.1 Statuses

For one person:

| Status              | Meaning                                          |
| ------------------- | ------------------------------------------------ |
| **Not yet started** | The person has not submitted any attempt         |
| **Incomplete**      | Tried, but the best score is below the pass mark |
| **Completed**       | The best score reached the Fulfilment Level      |

For the training itself:

| Status                     | Meaning                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| **Active / Inactive**      | Whether the training is switched on                                                            |
| **End in (days left)**     | The due date is still ahead                                                                    |
| **Overdue by (days late)** | The due date has passed. **The due date does not block anyone from taking the training late.** |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients. Can see and manage trainings and delete them, also in audit-safe mode.                                                             |
| **Group Administrator** | Assigns trainings to many units at once and follows progress.                                                                                        |
| **Administrator**       | Same as Group Administrator, for their own organisation.                                                                                             |
| **Power User**          | Assigns trainings in their unit (or several units), follows progress, edits and deletes trainings.                                                   |
| **Management**          | Assigns trainings, follows progress, edits and switches trainings on or off. **Cannot delete.** Takes trainings assigned to them.                    |
| **Professional**        | Takes the trainings assigned to them, from the Cockpit (Workflow-Navi). **Sees only their own results.** Does not see inactive trainings or reports. |

> **Important:** Management and Power User can do almost the same things. The only difference: **Management cannot delete trainings.**
> A Professional does not see the Training list at all. They reach their trainings through the Cockpit.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Assigning and administration

| Action                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional        |
| ------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------------- |
| Assign and schedule training modules | ✅         | ✅          | ✅    | ✅         | ✅         | ❌                  |
| See trainings                        | ✅         | ✅          | ✅    | ✅         | ✅         | Only in the Cockpit |
| Edit a training                      | ✅         | ✅          | ✅    | ✅         | ✅         | ❌                  |
| Activate / deactivate a training     | ✅         | ✅          | ✅    | ✅         | ✅         | ❌                  |
| See deactivated trainings            | ✅         | ✅          | ✅    | ✅         | ✅         | ❌                  |

### 4.2 Deleting

| Action                                                 | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Delete in the regular version                          | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Delete in audit-safe mode (not yet assigned to anyone) | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Delete in audit-safe mode (once assigned)              | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |

### 4.3 Taking, results and reports

| Action                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| See everyone's completed trainings   | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Complete and view assigned trainings | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Create reports (export)              | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.4 Other (not in the sheet; from the feature list and the app)

| Action                                  | RiQS Admin              | Group Admin             | Admin       | Power User     | Management     | Professional      |
| --------------------------------------- | ----------------------- | ----------------------- | ----------- | -------------- | -------------- | ----------------- |
| Open the Training list, search, filter  | ✅                      | ✅                      | ✅          | ✅             | ✅             | ❌ (Cockpit only) |
| Assign to several units at once         | ✅                      | ✅                      | ✅          | ✅ _(see §12)_ | ✅ _(see §12)_ | ❌                |
| Take an assigned training               | If assigned _(see §12)_ | If assigned _(see §12)_ | If assigned | If assigned    | If assigned    | If assigned       |
| See own result, attempts and best score | ✅                      | ✅                      | ✅          | ✅             | ✅             | ✅                |
| Receive the assignment notification     | If assigned             | If assigned             | If assigned | ✅             | ✅             | ✅                |

---

## 5. Flow

```
Build module (Configurator) → Assign → People are told → Take → Instant result → (try again until passed) → Follow up / report
```

1. **Build the module:** in the Configurator (tab Trainings): title, sector, topic, Fulfilment Level, description, attachments and questions.
2. **Assign:** in Training, a manager picks the topic and module, the units, the people and a due date.
3. **People are told:** each assigned person gets a task in the Cockpit (Workflow-Navi) and an email.
4. **Take:** they read the material, start the training, answer **all** questions and submit.
5. **Instant result:** **Training Passed!** or **Training Not Passed**, with the percentage reached. If not passed, they can try again.
6. **Follow up:** managers see per training who has not completed it yet, look at each answer, and download reports.

---

## 6. The training module

- A module has a **title, sector, topic, Fulfilment Level (0–100), description** and optional attachments.
- The creator chooses which organisations and units can use the module.
- **Questions are multiple-choice.** Each option can have an explanation. Files can be attached to questions and options.
- **At least one option per question must be marked correct.** Several options can be correct.
- File-upload questions can appear on the answer screen, but the module builder only offers multiple-choice. File answers are **not scored** (§12).

---

## 7. Assigning a training

### 7.1 What is needed

| Item       | Rule                                                                                |
| ---------- | ----------------------------------------------------------------------------------- |
| Topic      | Required. Chosen first; it filters the modules.                                     |
| Module     | Required. The training takes its **title from the module**.                         |
| Unit       | At least one. Several units can be picked, or all units (§12).                      |
| Assignment | **All employees** (default), or **selected users** and/or **selected User-Groups**. |
| Due date   | Required.                                                                           |

### 7.2 Other rules

- A person who belongs to several selected units gets the training **only once**.
- Assigned people get an **email** when an active training is assigned or updated, and a **Cockpit task**.
- A **Training To-Do** (in Open Items) can only go to people who have **not already passed** that training. Passing the training completes the To-Do.
- **Editing** can change the title, due date, units and people. **The module itself cannot be changed.** A new title is also copied to the related To-Dos.
- A training with different participant groups per unit **cannot be edited** in the drawer. The app asks the user to contact support.

---

## 8. Taking a training and the pass rule

### 8.1 Taking

- **Anyone the training is assigned to**, in any role, can take it (§12).
- The person reads the description and attachments, then starts the training.
- **Questions and answer options appear in random order.** A question can have more than one correct answer, and the screen does not say how many.
- **All questions must be answered** before Submit works.

### 8.2 The pass rule

| Item                 | Rule                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| **Score**            | The share of multiple-choice questions answered **fully correctly**.                            |
| **Correct question** | A question counts only if **exactly the right options** are ticked.                             |
| **Pass**             | A person passes when their **best score reaches the Fulfilment Level**.                         |
| **Attempts**         | **No limit.** Every attempt is stored and shown in the response history. The best score counts. |
| **After passing**    | Any Training To-Do for that training is marked done automatically.                              |

### 8.3 What a Professional sees

- Only their own results, attempts and best score.
- **No inactive trainings, no Training list, no reports.**

---

## 9. Following up and reports

### 9.1 The Training list

- Columns: title, sector, sub group, **Assigned to**, **Not completed yet**, assigned on, due date and status.
- **Search** by name, unit or topic.
- **Filters:** topic, sector, assignment, submitted by, due date, required completion rate, Active / Inactive, Completed / Not completed.

### 9.2 Training details

- **Completed response** lists who passed. **Pending response** lists who has not.
- Opening a person shows each attempt: score, number of tries and their answers.

### 9.3 Reports

- An **overview report** of all trainings, or a **detail report** of one training.
- The report is prepared and then downloaded ("Training report creation in process").
- Who can: RiQS Admin, Group Admin, Admin, Power User, Management.

---

## 10. Switching off and deleting

- **Edit and activate / deactivate:** RiQS Admin, Group Admin, Admin, Power User, Management.
- **An inactive training** is switched off but kept. Professionals do not see it.
- **Management and Professionals cannot delete trainings.**
- In the regular version: RiQS Admin, Group Admin, Admin and Power User can delete.
- **In audit-safe mode:**
  - A training not yet assigned to anyone: RiQS Admin, Group Admin, Admin and Power User can delete.
  - Once assigned: **only the RiQS Administrator.**
- Several trainings can be deleted at once in the list, after confirmation.

---

## 11. Unit scope

- Trainings are assigned to **units**. A module is available only to the organisations and units its creator chose.
- A Power User or Management assigns in their own unit (or several units, see §12).
- Group Administrators and Administrators assign to many units at once.
- The units, users and User-Groups you can assign to come from **Users** and **Organisation & units**.
- The RiQS Administrator can work in any unit.

---

## 12. Open questions (for the Product Owner)

1. **Qualifications:** users have a Qualifications section in their profile, and the organisation's group builder shows an "Education Group" catalogue meant for Training. Passing a training updates neither. Should a passed training be recorded as a qualification? Is the Education Group catalogue planned?
2. **Pass mark at exactly the Fulfilment Level:** the training screen counts a person as passed when the score **equals** the Fulfilment Level. The stored "completed by" list counts them only when the score is **higher**. Which rule is right? This document follows the training screen (§8.2).
3. **Power User, Management and several units:** the role table lets every role that can assign do so without a unit limit. The feature list says only administrators may assign to several units. This document follows the role table.
4. **Group Administrator and RiQS Administrator taking trainings:** the role table says they can complete and view assigned trainings like everyone else. The feature list says they only see other people's answers and cannot start a training. This document follows the role table.
5. **Save without submitting:** the feature list mentions "save or submit". The app only has Submit, so a half-done attempt cannot be saved. Is a save option still wanted?
6. **Default topic:** the feature list asks for "Topic 0 Standard" to be pre-selected when assigning, and for the topic filter to default to "all". This is not visible in the current assign drawer. Still required?
7. **Inactive and overdue trainings:** can a person still start a training that is Inactive, or past its due date? The app does not clearly block either case.
8. **Topic names:** topics show placeholder names such as "Topic 1" to "Topic 10". What are the real names?
9. **File-upload questions:** the answer screen can show them, but the module builder only offers multiple-choice. File answers are not scored. Is this question type still in use?

---

## 13. Connected modules

| Module                  | Relation                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------- |
| **Configurator**        | Training modules (questions, answers, Fulfilment Level, attachments) are built there. |
| **Cockpit**             | Assigned people find their trainings here as tasks.                                   |
| **Open Items**          | Training To-Dos follow the assignment and close when the person passes.               |
| **Users**               | The units, users and User-Groups you assign to come from here.                        |
| **Reports & downloads** | The training overview and training detail reports.                                    |
