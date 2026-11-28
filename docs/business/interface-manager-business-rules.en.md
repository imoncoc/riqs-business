---
title: Interface Manager – Business Rules
module: interface-manager
language: en
translation-of: interface-manager-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Interface Manager (riqs-docs.selisecloud.com/interface-manager, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Interface Manager"
updated: 2026-11-28
---

# Interface Manager – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

When an organisation starts with RIQS, it usually already has a lot of data somewhere else: hundreds of documents on a shared drive or in SharePoint, a spreadsheet of devices, a list of staff. Typing all of that in by hand would take days.

The Interface Manager moves this data into RIQS in one go. It has two parts:

| Part                      | What it does                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Documents (migration)** | Copies files and folders into RiQS-Pedia, from Microsoft SharePoint / OneDrive or from the user's own computer. The files are grouped into document versions and given their RiQS-Pedia settings. |
| **Data management**       | Adds or updates **equipment, users and suppliers** in bulk, through Excel templates. The user downloads a template, fills it in, uploads it, checks a preview table and confirms.                 |

**Every import is a draft first.** Nothing reaches the real modules until the user clicks **Complete migration**. A draft can be saved and continued later.

---

## 2. Key terms

| Term                                         | Meaning                                                                                                                                                                     |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Migration**                                | Copying data from outside into RIQS through the Interface Manager.                                                                                                          |
| **Template**                                 | An Excel file downloaded from the Interface Manager. It has the right columns for the data to import.                                                                       |
| **Draft / saved import**                     | An import that is started but not completed. It is listed under **Continue previous imports**.                                                                              |
| **Version group**                            | A set of files that are versions of the same document (for example "Hygiene plan v1" and "Hygiene plan v2"). In RiQS-Pedia they become one document with a version history. |
| **File list (Excel)**                        | An Excel file listing all uploaded documents. It is used to set the document names, the version order and which files belong together.                                      |
| **Preview / review table**                   | The table shown after an upload. The user checks and completes the data here before confirming.                                                                             |
| **Organisation level / unit level versions** | Documents uploaded by an Administrator are organisation documents (versions 1.00, 2.00 …). Documents uploaded by a Power User are unit documents (versions 0.01, 0.02 …).   |

---

## 3. Roles and permissions (Role permission)

| Role                    | What they typically do                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Supports clients during onboarding. Can do every import.                                                |
| **Group Administrator** | Imports or updates data for the organisations of the group.                                             |
| **Administrator**       | The main user. Moves the organisation's documents, devices, staff and suppliers into RIQS at the start. |
| **Power User**          | Imports and updates data for the own unit.                                                              |
| **Management**          | Imports and updates documents, equipment, users and suppliers, like the Power User.                     |
| **Professional**        | **No access** to the Interface Manager.                                                                 |

> **Important:** Every role except Professional can use all Interface Manager actions. The rights sheet is the same for all of them.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Documents

| Action                                   | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ---------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Migrate files from Microsoft SharePoint  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Upload a folder from the local drive     | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Upload single files from the local drive | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.2 Equipment, users and suppliers

| Action                                                              | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Download and upload the template to **add** equipment               | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download and upload the template to **update** equipment            | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download and upload the template to **add** users                   | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download and upload the template to **update** users                | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download and upload the template to **add** suppliers (contacts)    | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Download and upload the template to **update** suppliers (contacts) | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Update file information (document metadata)                         | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.3 Other (not in the sheet; from the feature list and the app)

| Action                                      | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Open the Interface Manager                  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Save a draft and continue a previous import | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Delete a saved draft                        | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

---

## 5. Flow

```
Documents:   Upload → Prepare version grouping → Check version groups → Configure files → Complete migration
Data:        Download template → Fill in Excel → Upload → Complete the preview table → Complete migration
```

### 5.1 Documents

1. **Upload:** choose the source. **Log in with Microsoft** (SharePoint / OneDrive) or **Upload from your computer** (a folder or single files).
2. **Prepare version grouping:** RIQS proposes which files belong together. The user can improve this with the file list in Excel, or skip and group by hand.
3. **Check version groups:** move a file to another group, take it out of a group, change its version number or its order. Then confirm.
4. **Configure:** in the review table, set the folder, file type, approval type, review interval, signature settings, and the original upload date and uploader, for each file or for many files at once.
5. **Complete migration:** RIQS creates the documents in RiQS-Pedia with their versions, folders and settings.

### 5.2 Equipment, users and suppliers

1. Choose **Add new** (empty template) or **Update existing** (template filled with the current data).
2. Fill in the Excel file and upload it in the same window.
3. Complete the missing details in the **preview table**. Bulk update can set one value for many rows.
4. Click **Complete migration** and confirm.

Result: the records work exactly like records created by hand, in the Equipment module, in Users, or in the supplier list of the unit.

---

## 6. Documents: rules

### 6.1 Uploading

- A **maximum of 1,000 files** per folder or per file selection when uploading from the computer.
- The folder structure is kept.
- **Unsupported files are never dropped silently.** They are listed with a reason.
- Only **one document draft at a time**. While a document import is saved as a draft, the Upload button is disabled. The draft must be continued or deleted first.
- You **must select a unit first.** A migration cannot start until a unit is selected.

### 6.2 Automatic version grouping

- Files of **different types** (for example Word, Excel and PDF) are **never grouped** together.
- When names are compared, only a **version or status ending** is ignored: for example "v2", "2.0", "final", "draft" or a date.
- An **unclear ending is not grouped automatically.** The user decides.
- **Templates stay separate.** A file whose name ends with "template", "vorlage", "modèle", "modele" or "modello" is always its own group. It never becomes a version of a normal document.
- The file list in Excel can be used to set the **normalised document name**, the **version sequence** (1, 2, 3 …), the **proposed group** and a **file note**.

### 6.3 Version numbers depend on who imports

| Who imports   | Version style                        |
| ------------- | ------------------------------------ |
| Administrator | Organisation documents: 1.00, 2.00 … |
| Power User    | Unit documents: 0.01, 0.02 …         |

It is not yet clear which style applies when a Group Administrator or RiQS Administrator imports (§10).

### 6.4 Settings in the review table

| Setting                                     | Rule                                                                                                                                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Approval type                               | Standard, 4-Eye or 6-Eye                                                                                                                                     |
| Interval duration                           | Review interval. Applies to all selected files in a bulk update.                                                                                             |
| Re-approval process duration                | Applies to all selected files in a bulk update.                                                                                                              |
| Signature type                              | SES, AES or QES. For **QES**, the authentication is AutoIdent or VideoIdent.                                                                                 |
| Upload date / uploaded by / uploader e-mail | Kept so the original history is preserved. The **upload date can only be a date in the past**, with no time. It can be changed for one file or many at once. |
| File type                                   | Can only be changed for **PDF** files.                                                                                                                       |

### 6.5 Saving and finishing

- **Save progress** keeps the draft. The user can leave and continue later.
- **Complete migration** creates the documents. It asks for confirmation first.
- Nothing is final until **Complete migration** is confirmed.

---

## 7. Equipment, users and suppliers: rules

### 7.1 What the preview table adds

Some details cannot come from Excel. They are chosen in the preview table:

| Kind      | Chosen in the preview table                                                                                                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Equipment | Location, manufacturer, supplier and a RiQS-Pedia attachment. Optionally the **last maintenance or validation** (responsible person and status). This becomes the **Last Event** in the Equipment module. |
| Users     | Unit, role, language, qualifications and permits, and Configurator permissions.                                                                                                                           |
| Suppliers | Supplier category.                                                                                                                                                                                        |

### 7.2 Rules

- A unit that has used **all its user licences** is marked **"Unit is at full capacity"**. No new user can be added to it. (See the user limit in the Users rules.)
- **Users are updated by user ID.** A user's **unit cannot be changed** in an update import.
- **Bulk update** sets the same value for many rows at once.

---

## 8. Deleting and drafts

- **Delete draft:** a saved import is thrown away. Its files and rows are discarded. **Nothing moves into RIQS.**
- A saved import is listed under **Continue previous imports** with the date it was last saved.
- Completed migrations are not deleted from here. They are managed in the module they were imported to (RiQS-Pedia, Equipment, Users).

---

## 9. Unit scope

- The Interface Manager always works on the **unit selected at the top**.
- Power Users and Management import into their own unit.
- Administrators and Group Administrators import for the units of their organisation or group.
- The RiQS Administrator can import for any unit.

---

## 10. Open questions (for the Product Owner)

1. **Suppliers or contacts:** the current app shows **Suppliers**. The rights sheet and older feature lists say **Contacts**. This document follows the app. Are they the same thing?
2. **Approval after migration:** the feature list says migrated documents are approved automatically and skip the normal approval process. Is this still true?
3. **Google Drive:** older feature lists mention migration from Google Drive. The current start screen only offers Microsoft. Was Google Drive dropped?
4. **Management access:** the rights sheet gives Management all Interface Manager actions. The feature list names only Administrator and Power User for migration and for adding equipment, users and suppliers. This document follows the rights sheet. Please confirm Management should have full access.
5. **Version numbering for Group Administrator and RiQS Administrator:** it is not clear whether 1.00 or 0.01 applies when these roles import documents.

---

## 11. Connected modules

| Module                   | Relation                                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| **RiQS-Pedia**           | Receives all migrated documents, with their version groups, folders and settings.                        |
| **Equipment**            | Receives new and updated equipment, including the last maintenance or validation event.                  |
| **Users**                | Receives new and updated users with their unit, role, language and qualifications. Licence limits apply. |
| **Organisation & units** | The unit's supplier list receives new and updated suppliers under their category.                        |
| **Tutorials & help**     | The Interface Manager has its own help videos and manual.                                                |
