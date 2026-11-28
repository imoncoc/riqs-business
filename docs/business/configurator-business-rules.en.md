---
title: Configurator – Business Rules
module: configurator
language: en
translation-of: configurator-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Configurator (riqs-docs.selisecloud.com/configurator, last reviewed 2026-11-11)
  - RIQS Knowledge Base – Report templates (riqs-docs.selisecloud.com/configurator/report-templates, last reviewed 2026-11-11)
  - RIQS Knowledge Base – Control task templates (riqs-docs.selisecloud.com/configurator/control-task-templates, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Running documents (riqs-docs.selisecloud.com/configurator/running-documents, last reviewed 2026-11-04, status: planned)
  - Roles & Rights workbook, sheet "Configurator" and "RiQS-Pedia"
updated: 2026-11-28
---

# Configurator – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Many RIQS modules need ready-made content:

- a **process guide** needs its steps,
- a **training** needs its questions,
- a **maintenance job** needs a report form,
- a **survey** needs its questionnaire,
- a **control check** needs its list of tasks.

The **Configurator** is where all these **templates** are made, kept and looked after. Think of it as the unit's template cupboard. A template is built once, the people who may use it are chosen, and then the daily modules use it: people follow the guide, take the training, fill in the report, and so on. When something changes, the template is updated here.

Professionals do not use the Configurator. They use only what is built here.

---

## 2. Key terms

| Term                            | Meaning                                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Template / module**           | A reusable layout built here. It is filled many times. Each fill is a separate report, document, response or run.                         |
| **Guide**                       | A step-by-step procedure with sections and tasks. Used in Process Guide and attached to shifts.                                           |
| **Training**                    | A learning unit with multiple-choice questions and a pass mark. Used in Training.                                                         |
| **Monitor (control task list)** | A reusable list of control tasks with a score scale. Used in Monitoring. Older pages also say "control task list".                        |
| **Control task**                | One check in a monitor: a text, an optional keyword, a scale and optional attachments.                                                    |
| **Equipment report**            | A report template filled in during equipment maintenance. Used in Equipment.                                                              |
| **Interactive document**        | A form people fill in online. Stored and approved in RiQS-Pedia.                                                                          |
| **Survey template**             | A questionnaire template. Used in Surveys.                                                                                                |
| **Running document (planned)**  | An interactive document that several people keep adding entries to over time, in one shared open copy. Not in the app yet.                |
| **Sector and Topic**            | Labels that sort guides, trainings and monitors. Both are required.                                                                       |
| **Availability**                | The organisations and units that may use a template. A single unit or all units of an organisation can be chosen.                         |
| **Qualification (pass mark)**   | The pass mark of a training, as a percentage from 0 to 100.                                                                               |
| **Drafted / Published**         | The two states of an equipment report, interactive document or survey template. A draft can still change. A published template is in use. |
| **Version**                     | Each change to a published template creates a new version. Older versions stay viewable.                                                  |
| **Clone**                       | Makes a brand-new, separate template from the current one, with its own version history.                                                  |
| **Section / Element**           | A section holds elements. An element is one building block: text, image, table, question, signature and so on.                            |
| **System data**                 | An element that fills itself in from data already in RIQS (equipment, user, unit, supplier or document history).                          |
| **Deviation**                   | An answer that flags a problem (equipment reports only). Deviations are numbered and collected automatically.                             |
| **Preparation report**          | An optional, simpler equipment report that must be completed before the main report can be generated.                                     |

---

## 3. Tabs of the Configurator

The Configurator has six tabs, one per kind of template:

| Tab                       | Template type                                  | Used in                               |
| ------------------------- | ---------------------------------------------- | ------------------------------------- |
| **Guides**                | Guide                                          | Process Guide, Shift Plan             |
| **Trainings**             | Training                                       | Training                              |
| **Monitor**               | Control task list (monitor)                    | Monitoring                            |
| **Equipment Reports**     | Equipment report                               | Equipment                             |
| **Interactive documents** | Interactive document                           | RiQS-Pedia                            |
| **Survey**                | Survey template                                | Surveys                               |
| **Running Documents**     | Running document (**planned, not in the app**) | RiQS-Pedia and tasks in other modules |

Older documents call the Configurator "Forms" or the "Module creator".

---

## 4. Roles

| Role                    | What they typically do here                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Builds and maintains templates for any organisation. Supports customers. Only role that deletes in audit-safe mode. |
| **Group Administrator** | Builds templates for the organisations of the group and shares them across units.                                   |
| **Administrator**       | Builds templates for the organisation and its units.                                                                |
| **Power User**          | Builds and maintains templates for the own unit only.                                                               |
| **Management**          | Builds and maintains templates for the own unit only.                                                               |
| **Professional**        | Does not open the Configurator. Uses the finished templates in other modules.                                       |

---

## 5. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition · – = not given in the sheet · ↳ = same group as the row above. Deleting in audit-safe mode is normally only for the RiQS Administrator.

### 5.1 Configurator (Roles & Rights sheet)

| Description                                          | Action                                         | RiQS Admin | Group Admin | Admin | Power User         | Management         | Professional |
| ---------------------------------------------------- | ---------------------------------------------- | ---------- | ----------- | ----- | ------------------ | ------------------ | ------------ |
| Access to the Configurator                           | access                                         | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| Actions across units                                 | cross-unit execution                           | ✅         | ✅          | ✅    | ❌                 | ❌                 | ❌           |
| Guides, trainings, control tasks                     | add module                                     | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | copy                                           | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | edit (own modules)                             | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | edit (created by subordinate persons)          | ✅         | ✅          | ✅    | ✅                 | ❌                 | ❌           |
| ↳                                                    | delete own modules (standard)                  | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | delete modules created by others (standard)    | ✅         | ✅          | ✅    | ❌                 | ❌                 | ❌           |
| ↳                                                    | delete (audit version)                         | ✅         | ❌          | ❌    | ❌                 | ❌                 | ❌           |
| ↳                                                    | deactivate                                     | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | create report                                  | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| Equipment reports, interactive documents and surveys | create                                         | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | release draft                                  | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | edit template or draft                         | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | edit a released document (creates new version) | ✅         | ✅          | ✅    | Only at unit level | Only at unit level | ❌           |
| ↳                                                    | preview                                        | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | delete (standard)                              | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | delete (audit version)                         | ✅         | ❌          | ❌    | ❌                 | ❌                 | ❌           |
| ↳                                                    | deactivate                                     | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳                                                    | copy (creates new document)                    | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |
| ↳ Interactive Documents tab only                     | upload to RiQS-Pedia                           | ✅         | ✅          | ✅    | ✅                 | ✅                 | ❌           |

### 5.2 Running documents (RiQS-Pedia and Configurator sheets)

Running documents are **planned**. The rights below are the agreed scope, not live behaviour.

| Description                                                                | RiQS Admin                  | Group Admin   | Admin         | Power User         | Management         | Professional  | Officer (unit) | Officer (org) |
| -------------------------------------------------------------------------- | --------------------------- | ------------- | ------------- | ------------------ | ------------------ | ------------- | -------------- | ------------- |
| Create, edit a draft, release a draft, preview, copy, upload to RiQS-Pedia | ✅                          | ✅            | ✅            | Only at unit level | Only at unit level | ❌            | –              | –             |
| Delete (standard)                                                          | ✅                          | ✅            | ✅            | ✅                 | ✅                 | ❌            | –              | –             |
| Delete (audit version)                                                     | ✅                          | ❌            | ❌            | ❌                 | ❌                 | ❌            | –              | –             |
| Deactivate a template on the Running Documents tab                         | Not available yet (planned) |               |               |                    |                    |               |                |               |
| Open the active instance                                                   | ✅                          | ✅            | ✅            | ✅                 | ✅                 | ✅            | ✅             | ✅            |
| Add an entry, save an entry as a draft                                     | ✅                          | ✅            | ✅            | ✅                 | ✅                 | ✅            | ✅             | ✅            |
| Edit or delete a submitted entry                                           | ❌                          | ❌            | ❌            | ❌                 | ❌                 | ❌            | ❌             | ❌            |
| Inactivate / reactivate an entry (organisation-level document)             | ✅                          | ✅            | ✅            | ❌                 | ❌                 | ❌            | ❌             | ❌            |
| Inactivate / reactivate an entry (unit-level document)                     | ✅                          | ❌            | ❌            | ✅                 | ❌                 | ❌            | ❌             | ❌            |
| Close and start a new instance (organisation-level document)               | ✅                          | ✅            | ✅            | ❌                 | ❌                 | ❌            | ❌             | ✅            |
| Close and start a new instance (unit-level document)                       | ✅                          | ❌            | ❌            | ✅                 | ❌                 | ❌            | ✅             | ❌            |
| Receive "full" notification (organisation-level document)                  | ❌                          | ✅            | ✅            | ❌                 | ❌                 | ❌            | ❌             | ✅            |
| Receive "full" notification (unit-level document)                          | ❌                          | ❌            | ❌            | ✅                 | ❌                 | ❌            | ✅             | ❌            |
| See closed and ended instances                                             | ✅                          | ✅            | ✅            | ✅                 | ✅                 | ✅            | ✅             | ✅            |
| Download a closed instance as PDF                                          | Not confirmed               | Not confirmed | Not confirmed | Not confirmed      | Not confirmed      | Not confirmed | Not confirmed  | Not confirmed |
| Delete an instance (regular version, organisation-level)                   | ✅                          | ✅            | ✅            | ❌                 | ❌                 | ❌            | ❌             | ✅            |
| Delete an instance (regular version, unit-level)                           | ✅                          | ❌            | ❌            | ✅                 | ✅                 | ❌            | ✅             | ❌            |
| Delete an instance (audit-safe mode)                                       | ✅                          | ❌            | ❌            | ❌                 | ❌                 | ❌            | ❌             | ❌            |

### 5.3 Other rules on this page

Not in the workbook. Taken from the feature list and the app.

| Action                                       | RiQS Administrator | Group Administrator | Administrator | Power User | Management | Professional |
| -------------------------------------------- | ------------------ | ------------------- | ------------- | ---------- | ---------- | ------------ |
| Search, filter, preview and download reports | ✅                 | ✅                  | ✅            | ✅         | ✅         | ❌           |

---

## 6. How templates work

### 6.1 Guides, trainings and monitors

1. **Create.** Click Create Guide, Create Training or Create Monitor. Fill in the details and the content.
2. **Share.** Choose the organisations and units that may use it (availability).
3. **Save.** It appears in the list and can be used straight away in the matching module.
4. **Maintain.** Preview, edit, copy, deactivate or delete it from the row menu.

### 6.2 Equipment reports, interactive documents and surveys

```
Drafted → Published → (edit) → new version, old version kept
```

1. **Create.** Click Create Report, Create Document or Create Survey. The builder opens.
2. **Build.** Set the layout (cover page, table of contents, deviation overview). Add sections and elements, then questions.
3. **Save as draft.** The template is Drafted and can still change.
4. **Approve.** Publishing a draft makes it **Published**. It can then be used.
5. **Change later.** Editing a published template and saving it **does not overwrite it**. RIQS creates a **new version** and keeps the old one. Editing a draft just updates it in place.
6. **Clone** starts a new, independent template from an existing one, with its own version history.

Filled-in reports, documents and surveys have their own statuses (for example Pending, Generated, Partially Approved, Approved, Signed). These are described in the modules that use them.

### 6.3 Preview, edit, copy and delete

- **Copy** creates a new, separate template. Report, document and survey templates can be copied only when published, and only if the unit is on the template.
- **Edit** of a published report, document or survey creates a new version.
- **Delete** removes the template, if it is not in use (see §7.3).
- Interactive documents can also be uploaded to RiQS-Pedia from the row menu, but not while they are still drafts.

---

## 7. Rules

### 7.1 General

- The template's **title** and **assigned unit** are always required, on every tab.
- **Power Users and Management** build templates for their own unit only. Only administrator roles can make a template available more widely.
- **Creating guides** depends on the unit: guide creation must be switched on for the unit. RiQS Administrators are not limited by this.
- **Creating monitors** needs the Monitoring module in the unit's package.
- **Field limits:** the Sector is required (up to 100 characters). Titles and descriptions are up to 1,000 characters. A training needs at least one question with a correct answer.

### 7.2 Guides, trainings and monitors: editing

- RiQS Administrators, Group Administrators, Administrators and Power Users can edit templates created by people below them.
- Management can edit only its own.
- **Monitors:** at least one control task. The scale needs **from** smaller than **to**, and **step** greater than 0. End labels are up to 50 characters. Defaults: 0 ("Incomplete") to 100 ("Complete") in steps of 20. Title, sector, topic and task text cannot be only spaces.
- **Monitors:** at least one organisation must be chosen for availability.

### 7.3 Deleting

- **Templates in use cannot be deleted.** A guide, training or monitor that is still used by active guides, trainings or tasks cannot be deleted. Deactivate it instead, or end its use first.
- **Who can delete:** RiQS Administrators, Group Administrators and Administrators can delete any guide, training or monitor. Power Users and Management can delete only the ones they created.
- **Audit-safe mode:** only the RiQS Administrator can delete.
- **Bulk delete:** on Guides, Trainings or Monitor, only templates the user may delete can be ticked.

### 7.4 Equipment reports, interactive documents and surveys: builder rules

- **Rating scale** questions use 3 to 10 stars (default 5). One answer option is created per star.
- **Likert scale:** the statement is required, up to 300 characters. Each option label is up to 70 characters.
- **Changing a question's type** restarts that question empty. Previous options and settings are not kept.
- **Question titles** are required. Every answer option needs a title, and option titles must be unique within the question.
- **Image:** .jpg, .jpeg, .png, .webp or .svg, max 2 MB. A new image replaces the old one.
- **Attachment:** any file type, max 50 MB.
- **External confirmer** needs a valid e-mail address.
- **Rich-text and layout headings:** levels H1 to H5. A deeper level is offered only where a matching heading already exists above it. Headings are numbered automatically.
- **Duplicate** any element except an image. **Delete** an element directly. Sections, the whole template and table rows and columns ask for confirmation.
- **Move** an element to another section. Cover page, table of contents, deviation overview and comments overview cannot be move targets.
- **Unsaved changes:** when creating or cloning, leaving saves the work as a new draft. When editing an existing template, the user chooses between discarding, saving as draft, or publishing.
- **A survey already in use** can be edited, but the app warns that the change applies to every running survey. It cannot be deleted while in use.

### 7.5 Equipment reports: specific rules

- A template can be marked **"Set as preparation report"**. This choice is locked once published.
- If a maintenance has both a preparation and a main report, the **main report cannot be generated until the preparation report is complete**. The finished preparation report then appears read-only inside the main report.
- **Deviations:** answering **No** creates a deviation record. Each one holds a name, a description, whether it is critical, a proposed correction, an event description, remarks and attachments. Deviations are numbered and collected into a deviation overview, which appears by itself when the template has any deviation.

### 7.6 Interactive documents: specific rules

- Header and footer are chosen from a fixed list of fields, not typed.
- A new document is automatically available to every unit its builder can already access. There is no organisation or unit picker when building.
- **Upload to RiQS-Pedia** has its own wizard: version, file, signature type, approval type, re-approval, key words.
- **Signature types:** Simple (SES), Advanced (AES), Qualified (QES). Qualified needs an identity-check method. Advanced and Qualified both turn off the separate two-factor option.
- **Approval types:** Standard, 4-Eyes, 6-Eyes.

### 7.7 Surveys: specific rules

- A **template type** is required: Survey, Report, Attachment or Summary template.
- **Organisation and unit** can be chosen only by RiQS Administrators and Administrators. Everyone else is fixed to what they already have access to.
- **Comments:** an "Enable comments" switch adds a comment log and a "Comment" answer option on Likert questions.
- **Points:** Basic and Advanced points per answer (0 to 5 each). Answers can be marked correct.
- **Follow-up** can jump straight to "End of survey". This is offered only on survey templates.
- **"Show in final report"** decides whether a question's answer appears in the final report.
- **Follow-up and Required:** turning on Follow-up on a question clears "Required" from every question in the template. Turning on "Multiple answers" turns Follow-up off again.

### 7.8 Running documents (planned)

Running documents are **not in the app yet**. The agreed scope is:

- **At least one running section** with at least one question or input element is needed before publishing.
- **Questions only inside running sections.** Headlines, text and images can go inside or outside.
- **One Active instance at a time.** Everyone adds to the same instance, wherever they open it from.
- **Entries are final.** A submitted entry can never be edited or deleted, only inactivated and reactivated. Inactivated entries keep their number, so numbering can skip.
- **Drafts** follow the same rules as a draft of a regular interactive document.
- **Closing is by hand.** RIQS never closes an instance on its own, not even when it is full. Closing does not create a new version.
- **Closing** archives the instance as read-only and inactive, with a name like `File name_{start date}-{end date}`. A new empty Active instance starts straight away.
- **A new version ends the old instance** with the reason "New document version published". Old instances are never moved, changed or deleted.
- **Full** blocks the whole instance when a predefined-row table has no free slot. RiQS-Pedia shows a red **Full** tag and a notification goes to the right officers. The RiQS Administrator does not receive this notification.
- **Drafts reserve slots.** Only the person who saved the draft can free the slot.
- **Inactivated slots stay used.** An inactivated entry does not free its slot.
- **Deactivating a template** on the Running Documents tab is not available yet.
- **No deviations.** Running documents do not support deviations.

---

## 8. Open questions (for the Product Owner)

1. **Management and others' templates.** The feature list says Management can edit content made by Administrators and Power Users. The Roles & Rights sheet says No. This document follows the sheet. Please confirm.
2. **Used templates and deletion.** The feature list mentions deleting a template with active elements "according to the configured deletion logic". The rights sheet says templates in use cannot be deleted. Which rule applies?
3. **"Use template" copies.** Copies of guides made from a template do not appear in the Configurator list. Who should see and clean them up?
4. **Draft state for monitors.** The feature list mentions saving a monitor as a draft. Is there a draft state for control task templates, as there is for reports and surveys?
5. **Monitor edits and schedules.** Does editing a template change control tasks that are already scheduled, or only future schedules?
6. **Summary element.** Is the Summary element offered only on Equipment Reports, or on every tab except Interactive documents? The two sources disagree.
7. **Deviations and faults.** No link between a deviation and a fault report or a To-Do was found. Is one planned?
8. **Preparation report pop-up.** A pop-up that says "complete the preparation report first" exists but is switched off. Should it be turned back on?
9. **Unused "Rating" question type.** A question type separate from "Rating scale" exists but is not offered. Should it be removed or brought back?
10. **Running documents.** Who may download a closed instance as PDF, and does the PDF include inactivated entries? Is the signature flow for entries decided? Is a comment log planned?

---

## 9. Connected modules

| Module                                | Relation                                                                                                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Process Guide, Shift Plan**         | Use the guides. Shifts and checklists can carry guides and forms from here.                                                                            |
| **Training**                          | Uses the trainings.                                                                                                                                    |
| **Monitoring**                        | Uses the monitors (control task lists). Schedules control tasks for units. A To-Do can be created from a control task that shows a problem.            |
| **Equipment**                         | Uses equipment reports during maintenance.                                                                                                             |
| **Interactive documents, RiQS-Pedia** | Interactive documents are built here and uploaded to RiQS-Pedia, where they are stored and approved. Files attached to controls come from the library. |
| **Surveys**                           | Uses survey templates to send out questionnaires and build final reports.                                                                              |
| **Open Items / To-Dos**               | Tasks and checklists can open running documents to add entries.                                                                                        |
| **Organisation & units**              | Unit settings decide which templates can be created.                                                                                                   |
| **Cockpit / Workflow-Navi**           | Shows the "full" notification for running documents.                                                                                                   |
