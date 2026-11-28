---
title: Interactive Documents & Forms – Business Rules
module: interactive-documents
language: en
translation-of: interactive-documents-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Interactive documents (riqs-docs.selisecloud.com/interactive-documents, last reviewed 2026-11-04)
  - Roles & Rights workbook, sheets "RiQS-Pedia" and "Configurator"
updated: 2026-11-28
---

# Interactive Documents & Forms – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Many tasks in a practice end with a form: a cleaning record, a device check, an onboarding checklist, a consent sheet. On paper these get lost, are filled in with old versions, and nobody can prove who signed what.

RIQS offers two kinds of digital forms:

- **PDF forms:** an existing fillable PDF is uploaded to RiQS-Pedia. People fill in its fields in the browser.
- **Interactive documents:** a form built from scratch in the Configurator with building blocks (questions, tables, text, signatures). It looks like a document but behaves like a smart form: required questions, deviations, automatic data about the person, unit or device, and a clean PDF at the end.

Think of a form as a **stamp pad**. The master stays in the library (approved and versioned, like any RiQS-Pedia file). Each time someone fills it, RIQS makes a **response**: a copy with their answers, name and time. **Filling never changes the master.**

Both kinds can be used on their own from RiQS-Pedia, or attached to work in other modules (a Shift Plan checklist, an equipment maintenance, a guide task, an incident report).

---

## 2. Key terms

| Term                                 | Meaning                                                                                                                                                                                                                             |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Interactive document**             | A form built in the Configurator and stored in RiQS-Pedia.                                                                                                                                                                          |
| **PDF form**                         | A fillable PDF uploaded to RiQS-Pedia with "Upload PDF forms".                                                                                                                                                                      |
| **Response**                         | One filled copy of a form, saved with the person's name and date. The master is not changed.                                                                                                                                        |
| **Draft**                            | A response that is saved but not finished. Only drafts can still be changed.                                                                                                                                                        |
| **Section / element**                | The parts of an interactive document. Sections hold elements such as questions, text, tables, images and signature fields.                                                                                                          |
| **Deviation**                        | An answer that is "not OK" (for example "No" to "Fridge temperature in range?"). Deviations are numbered and can be collected in a Deviation Overview.                                                                              |
| **System data (module information)** | An element that fills itself with data about the user, the unit or the equipment when the form is opened.                                                                                                                           |
| **Header / footer**                  | Optional lines on every page showing file name, created by, edited by, approved by and version, taken from RiQS-Pedia.                                                                                                              |
| **Electronic signature**             | A signature applied when the form is completed: **Simple (SES)**, **Advanced (AES)** (with a 2-factor code), or **Qualified (QES)** (legally equal to a handwritten signature; needs an identity check by AutoIdent or VideoIdent). |
| **Send for signature**               | Asking other people (internal users or external e-mail addresses) to sign a filled form.                                                                                                                                            |
| **Standard form**                    | A form handed out by the organisation to several units. Each unit fills its own copies.                                                                                                                                             |

---

## 3. Roles

| Role                                    | What they typically do here                                                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**                  | Builds, uploads, approves and fills forms like an administrator. Sees all responses. The only role that may delete responses and inactive forms in audit-safe mode. |
| **Group Administrator / Administrator** | Builds organisation-wide interactive documents, uploads them to RiQS-Pedia, approves them, hands them to units.                                                     |
| **Power User**                          | Builds and uploads unit forms, approves them, assigns them, sees all responses of the unit.                                                                         |
| **Management**                          | Builds unit forms, approves unit forms (Standard and 4-Eyes), assigns forms for completion, fills forms, sees their own responses.                                  |
| **Professional**                        | Fills the forms assigned to them and sees their own responses. Can upload PDF forms, but cannot build or upload interactive documents.                              |
| **RiQS-Pedia Officer**                  | Approves forms like any other library file.                                                                                                                         |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition · – = not given in the sheet · ↳ = same group as the row above.

### 4.1 Forms in RiQS-Pedia (Roles & Rights sheet)

| Description                                                                    | Action                     | RiQS Admin | Group Admin     | Admin           | Power User      | Management    | Professional  |
| ------------------------------------------------------------------------------ | -------------------------- | ---------- | --------------- | --------------- | --------------- | ------------- | ------------- |
| Released original document                                                     | edit                       | ❌         | ❌              | ❌              | ❌              | ❌            | ❌            |
| Open and complete a form; saved as a new document with user name and key words | open                       | ✅         | ✅              | ✅              | ✅              | ✅            | ✅            |
| ↳                                                                              | fill out                   | ✅         | ✅              | ✅              | ✅              | ✅            | ✅            |
| ↳                                                                              | key words                  | ✅         | ✅              | ✅              | ✅              | ✅            | ✅            |
| ↳                                                                              | save                       | ✅         | ✅              | ✅              | ✅              | ✅            | ✅            |
| Assign completion of an interactive PDF form to users via the To-Do module     | assign form for completion | ✅         | ✅              | ✅              | ✅              | ✅            | ❌            |
| Completed and saved forms                                                      | edit                       | ❌         | ❌              | ❌              | ❌              | ❌            | ❌            |
| ↳                                                                              | delete (regular version)   | ✅         | Only authorised | Only authorised | Only authorised | ❌            | ❌            |
| ↳                                                                              | delete in audit-safe mode  | ✅         | ❌              | ❌              | ❌              | ❌            | ❌            |
| ↳                                                                              | visible                    | ✅         | ✅              | ✅              | ✅              | Only own form | Only own form |
| ↳                                                                              | set inactive               | ✅         | Only authorised | Only authorised | Only authorised | ❌            | ❌            |
| Inactive forms                                                                 | visible                    | ✅         | ✅              | ✅              | ✅              | ❌            | ❌            |
| ↳                                                                              | delete (regular version)   | ✅         | Only authorised | Only authorised | Only authorised | ❌            | ❌            |
| ↳                                                                              | delete in audit-safe mode  | ✅         | ❌              | ❌              | ❌              | ❌            | ❌            |

### 4.2 Building interactive documents (Roles & Rights sheet "Configurator")

| Description                                          | Action                                 | RiQS Admin | Group Admin | Admin | Power User         | Management         | Professional |
| ---------------------------------------------------- | -------------------------------------- | ---------- | ----------- | ----- | ------------------ | ------------------ | ------------ |
| Equipment reports, interactive documents and surveys | create                                 | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | release draft                          | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | edit template or draft                 | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | edit a released document (new version) | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | preview                                | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | delete (standard)                      | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | delete (audit version)                 | ✅         | ❌          | ❌    | ❌                 | ❌                 | ❌           |
| ↳                                                    | deactivate                             | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | copy (creates new document)            | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳ Interactive Documents tab only                     | upload to RiQS-Pedia                   | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |

### 4.3 Other rules on this page

Not in the workbook. Taken from the feature list and the app.

| Action                       | RiQS Administrator    | Group Administrator | Administrator | Power User    | Management                          | Professional      |
| ---------------------------- | --------------------- | ------------------- | ------------- | ------------- | ----------------------------------- | ----------------- |
| Approve a form in RiQS-Pedia | ✅ org and unit forms | ✅ org forms        | ✅ org forms  | ✅ unit forms | ✅ unit forms (Standard and 4-Eyes) | ❌ unless officer |

---

## 5. Flow

```
A. Build → B. Put in the library → C. Share or attach → D. Fill → E. Keep the record
```

- **A. Build** (interactive documents only). In the Configurator, the document is created, saved as a draft while it is worked on, and **approved**. It is then **Published**.
- **B. Put in the library.** From the row menu choose "Upload to RiQS-Pedia" (PDF forms: "Upload PDF forms" in RiQS-Pedia). The normal upload steps follow: version, folder, electronic signature, approval principle, re-approval and key words. The form is **Pending** until approved.
- **C. Share or attach.** Once approved, the form is shared with units, groups or people, or attached to a task in another module.
- **D. Fill.** The user fills the form and either **saves as draft** or **completes** it. If a signature is required, they sign, or send it for signature to others.
- **E. Keep the record.** Each completed response is stored, can be downloaded as a PDF, and shows who filled it and when. The module it was attached to (for example a checklist) is marked as done.

Status of the master in the Configurator: **Drafted → Published** (then in RiQS-Pedia: **Pending → Approved**).

Status of one response: **Draft → Completed → (Pending signature) → Signed**.

---

## 6. Rules

### 6.1 Master and responses

- **The master never changes by filling.** Every fill creates a new response.
- To change the form itself, edit it in the Configurator (interactive document) or upload a new version (PDF form), and approve it again.
- **Completed responses cannot be edited.** Only drafts can be changed.
- **Old drafts.** If the form was updated after a draft was started, RIQS warns: "Template is updated. Please fill the updated template instead of the old one."

### 6.2 Approval first

- A form can be filled **only after it is approved** in RiQS-Pedia.
- It follows the same approval, re-approval and sharing rules as every other library file (see RiQS-Pedia).

### 6.3 Signatures

- **Signature settings belong to the form.** They are set at upload and apply to every response.
- **Advanced (AES) and Qualified (QES)** do not need the separate 2-factor switch. It is part of the signature.
- **QES identity check** is done once per user (AutoIdent or VideoIdent) and reused for later signatures.
- **Signing creates the PDF.** The PDF is created at the moment of signing and contains the answers, attachments, deviations, comments and the signature.

### 6.4 PDF output

- The PDF keeps the exact layout, the answers, attachments, deviations, comments and the header and footer data.

### 6.5 Who sees responses

- **Management and Professionals** see only their own responses.
- **RiQS Administrators, Administrators, Group Administrators and Power Users** see all responses in their area.
- Downloads are always **PDF**.

### 6.6 Editing and deactivating

- **A released PDF form can never be edited.**
- **A released interactive document** can be edited only by users authorised in the Configurator. Professionals never can. The edit creates a new version.
- **Deactivating** a form removes it from new use in workflows.
- **A form still used by an open task cannot be deactivated.**
- **Configurator editing rights** follow the role ranking: a Power User can edit only templates created by a Power User or a lower rank.

### 6.7 Deleting responses

- **Regular mode:** the RiQS Administrator, and authorised persons with the Group Administrator, Administrator or Power User role, may delete completed responses and inactive forms.
- **Audit-safe mode:** only the RiQS Administrator.

### 6.8 Standard forms

- A **standard form** is handed out to several units. Each unit fills its own copies.

---

## 7. Who can do what

Summary in §4. The detailed workbook rows are in the Roles & Rights sheets "RiQS-Pedia" (Forms block) and "Configurator".

---

## 8. Open questions (for the Product Owner)

1. **RiQS Administrator and forms.** The feature list says the RiQS Administrator cannot edit interactive documents or fill forms. The rights sheet says "Yes, if authorised in the Configurator" for editing and "Yes" for filling. This document follows the rights sheet. Please confirm.
2. **Interactive documents in To-Dos.** The rights sheet says the completion of an interactive form can be assigned through the To-Do module. Should To-Dos record interactive document responses in the same way as PDF form responses? Is this planned?
3. **Interactive documents in Process Guide.** Guides can attach interactive documents, but the answers are not written back to the guide task (only PDF form answers are). Is this intended?
4. **"Authorised persons".** Who exactly may delete or deactivate completed responses? Officers? The person who filled the form?
5. **Form type.** The earlier app let uploaders mark a PDF form as Normal, Confidential or General. The current app does not offer this choice. Is it still needed? What are the rules for Confidential and General forms?
6. **External signers.** What does an external e-mail recipient receive? How long is the link valid? Can they see anything besides the form?

---

## 9. Connected modules

| Module                                                   | Relation                                                                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS-Pedia**                                           | Stores, versions, approves and shares every form. Tabs: Interactive Documents and PDF-Forms.                                         |
| **Configurator**                                         | Where interactive documents are built. The same builder is used for Equipment Reports and Surveys.                                   |
| **Cockpit / Workflow-Navi**                              | Shows "Forms to be signed" and forms waiting to be sent for signing.                                                                 |
| **Shift Plan / Day Planner**                             | Checklists and shifts can carry forms. Filling them completes the item.                                                              |
| **Equipment**                                            | Maintenance can require a form. Equipment reports use the same builder, with their own steps (created, completed, approved, signed). |
| **Process Guide, Open Items / To-Dos, Incident Reports** | Tasks and reports can attach forms.                                                                                                  |
| **Interface Manager**                                    | Imports forms with their approval and signature settings.                                                                            |
| **Running documents (planned)**                          | Interactive documents that several people add entries to, as one shared copy.                                                        |
