---
title: RiQS-Pedia – Business Rules
module: riqs-pedia
language: en
translation-of: riqs-pedia-business-rules.bn.md
sources:
  - RIQS Knowledge Base – RiQS-Pedia (riqs-docs.selisecloud.com/riqs-pedia, last reviewed 2026-11-05)
  - Roles & Rights workbook, sheet "RiQS-Pedia"
updated: 2026-11-28
---

# RiQS-Pedia – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Every practice has documents that must be "the official version": hygiene rules, work instructions, checklists, device manuals, forms. Without a shared library, copies live in e-mails and personal folders, and nobody knows which one is valid.

RiQS-Pedia is the organisation's **controlled library** for documents, forms and manuals. It works like a library with a librarian:

- **Folders** are the shelves, **files** are the books.
- Before a new book goes on the shelf, it is **approved** by one, two or three people, depending on how important it is.
- The librarian decides **who may read or change** each book (sharing).
- Every few years the book is **checked again** (re-approval).
- Other modules (Process Guide, Shift Plan, Equipment, Open Items …) **borrow the same book**, so everyone works with the latest approved version.

RiQS-Pedia is also called **DMS**, **Document Manager** or **Library**. They all mean the same module.

---

## 2. Key terms

| Term                      | Meaning                                                                                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Organisation level**    | Folders and files that belong to the whole organisation. Created by a RiQS Administrator, Administrator, Group Administrator or an organisation-level RiQS-Pedia Officer. Marked with a key icon. |
| **Unit level**            | Folders and files that belong to one unit. Created by the unit's own users.                                                                                                                       |
| **Secret folder / file**  | A restricted folder or file of one unit, marked with a lock icon. Only the people of that unit who were given access can see it. Organisation-level admins do **not** see it.                     |
| **Approval principle**    | How many people must approve a file: **Standard** (1), **4-Eyes** (2), **6-Eyes** (3, with the uploader counted). Chosen per file when uploading.                                                 |
| **Re-approval**           | A repeat approval after a set number of months, so documents are reviewed regularly.                                                                                                              |
| **Version**               | Every change creates a new version number. Organisation versions use whole numbers (1.00 → 2.00 → 3.00). Unit versions use small steps (1.00 → 1.01 → 1.02, or 0.01 for a first unit upload).     |
| **Draft**                 | A saved, unfinished edit. Shown with a Draft badge.                                                                                                                                               |
| **Cover page**            | A page RIQS creates automatically for every file: file name, version, approval principle, uploader, approvers and signatures.                                                                     |
| **Template ("Standard")** | An organisation document handed out to units, so they can make their own unit copy. Shown with a Standard badge. A unit copy shows **Child Standard**.                                            |
| **RiQS-Pedia Officer**    | A person who may approve (and manage) library content at **organisation level** (Organisation Manager) or **unit level** (Unit Manager). Set in **RiQS-Pedia Rights**.                            |
| **Viewer / Editor**       | The two access levels when sharing: read and download only, or also change.                                                                                                                       |
| **Read confirmation**     | Proof that a person has opened and confirmed a shared document.                                                                                                                                   |
| **Attached to**           | The list of places in other modules where a file is used.                                                                                                                                         |
| **Audit-safe mode**       | A mode in which only the RiQS Administrator may delete released content. Everyone else can only deactivate.                                                                                       |

---

## 3. Roles

| Role                                          | What they typically do here                                                                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**                        | Sets RiQS-Pedia officers and approval rights at organisation and unit level. Has full rights on organisation and unit folders and files. In audit-safe mode, the only role that may delete released content. |
| **Group Administrator / Administrator**       | Builds the organisation's folder structure, uploads and approves organisation documents, hands out templates to units, sets organisation-level officers.                                                     |
| **Power User**                                | Runs the unit's library: unit folders, uploads, approvals, sharing, unit templates, unit-level officers.                                                                                                     |
| **Management**                                | Uploads, shares and approves unit documents (Standard and 4-Eyes), edits unit documents, moves files, manages secret folders.                                                                                |
| **Professional**                              | Reads and downloads shared documents, fills in forms, creates unit folders and uploads files.                                                                                                                |
| **RiQS-Pedia Officer** (organisation or unit) | Approves documents according to their approval right. Gets extra management rights at their level.                                                                                                           |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition · – = not given in the sheet · ↳ = same group as the row above.

### 4.1 General rules (Roles & Rights sheet)

| Description                                    | Action            | RiQS Admin | Group Admin | Admin   | Power User | Management | Professional      |
| ---------------------------------------------- | ----------------- | ---------- | ----------- | ------- | ---------- | ---------- | ----------------- |
| RiQS-Pedia officer at organisation level       | determine         | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | edit              | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | selectable        | ✅         | ❌          | ❌      | ✅         | ✅         | ✅                |
| RiQS-Pedia officer at unit level               | determine         | ✅         | ❌          | ❌      | ✅         | ❌         | ❌                |
| ↳                                              | edit              | ✅         | ❌          | ❌      | ✅         | ❌         | ❌                |
| ↳                                              | selectable        | ✅         | ❌          | ❌      | ✅         | ✅         | ✅                |
| Folders and sub-folders                        | create            | ✅         | ✅          | ✅      | ✅         | ✅         | ❌                |
| ↳                                              | manage and assign | ✅         | ✅          | ✅      | ✅         | ✅         | ❌                |
| ↳                                              | delete            | ✅         | ✅          | ✅      | ✅         | ❌         | ❌                |
| Upload documents (all formats)                 | upload            | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |
| Delete (before release)                        | delete            | ✅         | ✅          | ✅      | ✅         | ✅         | ❌                |
| Approval process (Standard, 4-Eyes or 6-Eyes)  | determine         | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |
| ↳ users authorised to release                  | default           | ✅         | ✅          | ✅      | ✅         | ✅         | ❌                |
| ↳                                              | selectable        | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |
| Granting of approval rights (organisation)     | determine         | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | edit              | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | selectable        | ✅         | Default     | Default | ✅         | ✅         | ✅                |
| Granting of approval rights (unit)             | determine         | ✅         | ❌          | ❌      | ✅         | ❌         | ❌                |
| ↳                                              | edit              | ✅         | ❌          | ❌      | ✅         | ❌         | ❌                |
| ↳                                              | selectable        | ✅         | ❌          | ❌      | Default    | ✅         | ✅                |
| Default approval rights (organisation)         | Standard          | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | 4-Eyes            | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| ↳                                              | 6-Eyes            | ✅         | ✅          | ✅      | ❌         | ❌         | ❌                |
| Default approval rights (unit)                 | Standard          | ✅         | ❌          | ❌      | ✅         | ✅         | ❌                |
| ↳                                              | 4-Eyes            | ✅         | ❌          | ❌      | ✅         | ✅         | ❌                |
| ↳                                              | 6-Eyes            | ✅         | ❌          | ❌      | ✅         | ❌         | ❌                |
| Key words for documents                        | determine         | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |
| ↳                                              | delete            | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| ↳                                              | edit              | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| Assign documents (guides, instructions, forms) | assign            | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| ↳                                              | edit              | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| Edit assignment                                | edit              | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| Deactivate documents                           | deactivate        | ✅         | ✅          | ✅      | ✅         | ❌         | ❌ unless officer |
| Delete function in the regular version         | delete            | ✅         | ✅          | ✅      | ✅         | ✅         | ❌ unless officer |
| Delete function in the audit-safe version      | delete            | ✅         | ❌          | ❌      | ❌         | ❌         | ❌                |
| Assigned documents                             | visible           | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |
| ↳                                              | download          | ✅         | ✅          | ✅      | ✅         | ✅         | ✅                |

### 4.2 By organisation and unit level

The workbook does not split organisation and unit folders. This table does.

| Action                                                          | RiQS Administrator       | Group Administrator                          | Administrator                                | Power User        | Management             | Professional           |
| --------------------------------------------------------------- | ------------------------ | -------------------------------------------- | -------------------------------------------- | ----------------- | ---------------------- | ---------------------- |
| View and download files shared with you                         | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| View organisation folders and organisation documents            | ✅                       | ✅                                           | ✅                                           | ✅ if assigned    | ✅ if assigned         | ✅ if assigned         |
| Upload files                                                    | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| Choose the approval principle when uploading                    | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| Add key words                                                   | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| Edit / delete key words                                         | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ❌ unless officer      |
| Create, rename, move, recolour, deactivate organisation folders | ✅                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Share (assign) organisation folders                             | ❌                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Delete organisation folders (regular mode)                      | ✅                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Create unit folders                                             | ✅                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| Rename / recolour unit folders                                  | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ❌                     |
| Move unit folders and files                                     | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ❌ unless officer      |
| Share (assign) unit folders                                     | ❌                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌ unless officer      |
| Deactivate unit folders                                         | ✅                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| Delete unit folders (regular mode)                              | ✅                       | ✅                                           | ✅                                           | ✅                | ❌                     | ❌                     |
| Create, share and delete (regular mode) a secret folder         | ❌                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| Upload files into a secret folder                               | ✅                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| Share (assign) files                                            | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | not specified          |
| Approve organisation files                                      | ✅                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌ unless org officer  |
| Approve unit files                                              | ✅                       | ❌                                           | ❌                                           | ✅                | ✅ Standard and 4-Eyes | ❌ unless unit officer |
| Edit organisation Word document → new organisation version      | ❌                       | ✅                                           | ✅                                           | ✅ as org officer | ✅ as org officer      | ❌                     |
| Edit organisation Word document → unit version                  | ❌                       | ❌                                           | ❌                                           | ✅ if assigned    | ❌                     | ❌                     |
| Edit unit Word document                                         | ❌                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| View organisation templates                                     | ✅                       | ✅                                           | ✅                                           | ✅ if assigned    | ✅ if assigned         | ✅ if assigned         |
| Edit organisation template / create new organisation version    | ❌                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Share as Template (hand out to units)                           | ❌                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Create / edit unit templates                                    | ❌                       | ❌                                           | ❌                                           | ✅                | ❌                     | ❌                     |
| Open, fill and save forms                                       | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| Deactivate organisation files                                   | ✅                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Deactivate unit files                                           | ✅                       | ❌                                           | ❌                                           | ✅                | ❌                     | ❌                     |
| Delete a file before it is released                             | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ❌                     |
| Delete organisation files (regular mode)                        | ✅                       | ✅                                           | ✅                                           | ❌                | ❌                     | ❌                     |
| Delete unit files (regular mode)                                | ✅                       | ❌                                           | ❌                                           | ✅                | ✅                     | ❌                     |
| Delete in audit-safe mode (files and folders, released or not)  | ✅                       | ❌                                           | ❌                                           | ❌                | ❌                     | ❌                     |
| Manage RiQS-Pedia Rights (officers, approval rights)            | ✅ organisation and unit | ✅ organisation                              | ✅ organisation                              | ✅ own unit       | ❌                     | ❌                     |
| Export the Library report                                       | ✅                       | ✅                                           | ✅                                           | ✅                | ✅                     | ✅                     |
| Revoke a read confirmation                                      | ✅ org files             | ✅ org files; unit files of own primary unit | ✅ org files; unit files of own primary unit | ✅ unit files     | ❌ unless officer      | ❌ unless officer      |
| Add a file note                                                 | ❌                       | ✅ org files                                 | ✅ org files                                 | ✅ unit files     | ❌ unless officer      | ❌ unless officer      |

A **RiQS-Pedia Officer** gets the rights of their approval list at their level (organisation or unit), on top of their main role, while their view control is set to Officer.

---

## 5. Flow

```
Upload → Approval → Share and use → Change → Re-approval → End of life
```

1. **Upload.** The user picks Create new folder, Upload file, Upload PDF forms or Equipment manual. During upload they set the version, the folder, the approval principle, the re-approval cycle and key words.
2. **Approval.** The new file is **Pending** and appears in the Approval tab. The right approvers approve it (with an electronic signature if required). After the last approval it is **Approved**, gets its cover page and becomes visible to the people it is shared with.
3. **Share and use.** The file is shared with units, user groups or single people as **Viewer** or **Editor**. People find it in the library, read it, download it, fill it in (forms), or see it attached in other modules.
4. **Change.** Someone with edit rights edits the document online or uploads a new version. The new version goes through approval again. Once approved, it replaces the old version everywhere.
5. **Re-approval.** When the re-approval date comes, the file shows **Re-approval started** and must be approved again.
6. **End of life.** A file can be set **Inactive** (kept, but not offered for new use) or **Removed** (deleted).

### 5.1 Approval status

```
Pending → Partially approved (4-Eyes or 6-Eyes only) → Approved → Re-approval started → Approved …
```

Separately, every file is **Active** or **Inactive**. There is no "Rejected" status (see §11).

---

## 6. Approval rules

### 6.1 Who may approve

- **Organisation documents** are approved by RiQS Administrators, Administrators, Group Administrators and organisation-level officers.
- **Unit documents** are approved by RiQS Administrators, the unit's Power Users, Management and unit-level officers.
- **Professionals** cannot approve unless they are made an officer.

### 6.2 How approval rights add up

- A **6-Eyes** approver may also do 4-Eyes and Standard approvals.
- A **4-Eyes** approver may also do Standard and the first of the two 6-Eyes approvals.
- Only a **6-Eyes** approver may give the final 6-Eyes approval.
- Each person can be in **only one** of the three lists. The higher list already includes the lower rights.
- **Administrators always hold 6-Eyes rights** at organisation level. This cannot be removed.
- **Power Users** are approvers of their unit by default for Standard, 4-Eyes and 6-Eyes.
- **Management** is an approver of their unit by default for Standard and 4-Eyes.
- Power Users and Management can be moved to a lower list.

### 6.3 Separation of duties

- **4-Eyes:** the uploader cannot approve their own file.
- **6-Eyes:** the uploader, and anyone who already approved in this cycle, cannot approve again.

### 6.4 While a file is pending

- Only **View file, Download, Approve, Key words, Edit document, Version history and Remove** are offered. Share, Move and Rename come back after approval.
- Approvers and the uploader may edit a pending version. This does **not** create a new version number.

---

## 7. Sharing rules

- Files are shared with a **Viewer** or **Editor** permission. Sharing can target the whole organisation, units, user groups or single people.
- **Templates** and their unit copies are handed out with **Share as Template**, not with normal Share.
- **Professionals** can only be given **Viewer** access to normal documents. **Editor** is possible for forms and unit template copies.
- When a folder or file is **moved**, it takes over the access rights of the new folder. Moving into a secret folder makes it secret. Moving out of one removes the secret mark.
- **New sub-folders** take over the access of their parent folder.
- A **new file** in a shared folder becomes visible to that audience **once it is approved**.
- Ticking a **single user** must be possible for sharing (see §11).

---

## 8. Versions

- A new approved version **replaces the old one** in all modules and keeps the same assignments.
- **Organisation versions** go up by a whole number each time the document is edited and approved: 1.00, 2.00, 3.00.
- **Unit versions** go up in small steps: 1.00, 1.01, 1.02. A first unit upload is 0.01.
- Version history shows the differences between versions.
- **Power Users and Management who are RiQS-Pedia Officers at organisation level** are treated like Administrators for versions while the view control is on **Officer (ORG)**. Their edit creates the next whole-number organisation version. On **Personal**, the normal rules of their role apply (see §11).

---

## 9. Deleting and deactivating

- A file that is **still used by an open task** (for example an Open Item, an equipment maintenance or an incident report) **cannot be set inactive**.
- **Deleting removes the file's links** in other modules.
- **Deleting a folder deletes everything inside it.** There is no recycle bin.
- In **audit-safe mode**, only the RiQS Administrator may delete files and folders. Everyone else can only deactivate.
- **Power Users, Management and Professionals** cannot rename, move, deactivate or delete organisation content (key icon), even if they can see it.
- A unit user can turn an organisation Word document into a **unit version**. It is saved in a unit folder.

---

## 10. Visibility and notifications

- **Workflow-Navi** lists documents assigned to you, documents edited by others, files to approve, files to re-approve and forms to sign.
- **Read confirmations** show who has still to read a file (pending or completed). Officers can revoke a confirmation.
- The **Attached to** list shows the modules where a file is used.
- **Organisation-level admins do not see secret folders** of a unit.

---

## 11. Open questions (for the Product Owner)

1. **Rejecting a file.** There is no "Rejected" status. How should an approver say "no"? Today the only ways seem to be editing the pending version or removing it.
2. **RiQS Administrator rights.** The rights sheet lets the RiQS Administrator upload, share, approve (organisation and unit), create unit folders and fill in forms. The feature list says the RiQS Administrator may do none of these. This document follows the rights sheet. Please confirm.
3. **Management and 6-Eyes.** The feature list says Management holds Standard, 4-Eyes and 6-Eyes rights by default. The rights sheet says Management cannot give the final 6-Eyes approval. This document follows the rights sheet. Please confirm.
4. **Management sharing files.** The rights sheet lets Management share (assign) documents. The feature list says Management may not use Share. This document follows the rights sheet. Please confirm.
5. **Organisation templates.** The feature list says Management and Professionals cannot see organisation templates and Group Administrators cannot edit them. The rights sheet says "Yes (if assigned)" and "Yes". This document follows the rights sheet. Please confirm.
6. **Rights sheet: general rows vs level breakdown.** The general rows say Professionals cannot create folders and Management cannot deactivate documents. The organisation/unit breakdown says Professionals may create unit folders and Management may deactivate unit documents. This document follows the more detailed breakdown. Which is right?
7. **Sharing with one person.** On the test system, ticking a single user leaves Share disabled; only a whole role works. Is this intended?
8. **Viewer vs Editor.** What exactly may an Editor do that a Viewer cannot (edit, new version, move, delete)? After a share is removed, should the file disappear at once, and what happens to open read confirmations?
9. **Form type.** The earlier app let uploaders mark a PDF form as Normal, Confidential or General (General forms cannot be shared). The current app has no such choice. Is this planned, and what does Confidential mean?
10. **Re-approval timing.** Does "Duration of the re-approval process" mean how many months before the due date re-approval starts? Who is reminded?
11. **Deleting used files.** A file used by an open task cannot be deactivated. Can it still be deleted? Can deleted files be restored by support?
12. **Organisation officer and versions.** A Power User or Management user who is an organisation-level RiQS-Pedia Officer gets whole-number organisation versions like an Administrator. The rights sheet gives organisation versions to Group Administrators and Administrators only. Please confirm and update the sheet.

---

## 12. Connected modules

| Module                                                                 | Relation                                                                                                                                   |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Interactive documents**                                              | Interactive documents and PDF forms are stored, approved and filled in RiQS-Pedia.                                                         |
| **Configurator**                                                       | Interactive documents are built there and uploaded to RiQS-Pedia. Guides and trainings attach library files.                               |
| **Process Guide, Open Items, Shift Plan, Equipment, Incident Reports** | Attach library files and forms. The **Attached to** list shows these links. A renamed, new or deleted file is updated there automatically. |
| **Cockpit / Workflow-Navi**                                            | Shows documents to read, approve, re-approve and sign.                                                                                     |
| **Interface Manager**                                                  | Bulk import of documents with their approval and signature settings.                                                                       |
| **Organisation & units, Users**                                        | Define who documents can be shared with.                                                                                                   |
