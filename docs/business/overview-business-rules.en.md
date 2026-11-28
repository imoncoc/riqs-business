---
title: RIQS Overview
module: overview
language: en
translation-of: overview-business-rules.bn.md
sources:
  - RIQS Knowledge Base – What is RIQS? (foundations/what-is-riqs, last reviewed 2026-10-26)
  - RIQS Knowledge Base – Getting started (foundations/getting-started, last reviewed 2026-10-26)
  - RIQS Knowledge Base – Glossary (foundations/glossary, last reviewed 2026-11-04)
  - RIQS Knowledge Base – All modules (modules, last reviewed 2026-10-26)
  - RIQS Knowledge Base – How-to index (how-to, last reviewed 2026-11-04)
  - RIQS Knowledge Base – Downloads (downloads, last reviewed 2026-10-27)
  - RIQS Knowledge Base – Decisions (decisions, last reviewed 2026-11-04)
  - RIQS Knowledge Base – Contributing (contributing)
updated: 2026-11-28
---

# RIQS Overview

The starting point: what RIQS is, how to begin, which modules exist, what the words mean, and the agreed decisions behind all business rules.
Each module has its own business rules page in the left menu.

---

## 1. What is RIQS?

RIQS is a web platform where an organisation runs its daily **quality and risk management in one place**: documents, plans, tasks, checks, incident reports, equipment, training and surveys.

**The problem it solves.** Medical practices, clinics and care facilities must prove that they work safely and to a defined standard. Without one system, this work is spread over Word files and PDFs, paper checklists, wall calendars, spreadsheets and conversations nobody can trace. People don't know which document is the official one, tasks are forgotten, and audits are stressful.

RIQS brings it together, with **clear roles and permissions, approval steps, reminders and a traceable history**.

### 1.1 Areas

| Area             | What it helps with                                                             | Modules                                                                              |
| ---------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Documents        | Official documents, forms and manuals in one library, with approval and access | RiQS-Pedia, Interactive documents                                                    |
| Daily work       | Shifts and absences, step-by-step guides, tasks and control checks             | Shift Plan, Process Guide, Monitoring, Open Items, Cockpit                           |
| Safety & quality | Incidents, complaints, faults and ideas; risks; equipment                      | Incident Reports, Risk Management, Equipment                                         |
| People           | Train staff and collect feedback                                               | Training, Surveys                                                                    |
| Administration   | Organisation, units, users, subscription and data imports                      | Organisation & units, Users, Subscription & billing, Interface Manager, Configurator |

### 1.2 Who uses RIQS

| Who                                                | Typical use                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Staff (Professionals)                              | See shifts and tasks, read documents, fill in forms, report incidents, take trainings and surveys |
| Unit leads (Power Users, Management)               | Plan the unit's work, assign tasks, approve documents, follow up on reports                       |
| Organisation admins (Administrators, Group Admins) | Set up units and users, manage the subscription, set organisation-wide rules                      |
| Officers (e.g. CIRS Officer, Equipment Officer)    | Handle one special area for the unit or organisation                                              |
| RiQS Administrators (platform team)                | Create organisations, support clients, manage the platform                                        |

### 1.3 Core rules

- **Everything belongs to a unit.** A unit is one team or site (for example one practice). Units belong to an organisation.
- **The role decides what a user sees.** Two people can open the same module and see different actions.
- **The subscription decides which modules exist.** A module that is not in the subscription does not appear in the menu.
- **Modules are connected.** For example, a form in RiQS-Pedia can be used in a Process Guide, a shift checklist or an equipment check.
- **Web app first.** These rules describe the web app. The mobile app is out of scope for now.

---

## 2. Getting started

### 2.1 Activating an account

1. An Administrator or Power User creates the user. RIQS sends an **invitation email**.
2. The user opens the link and sets a password. The user is now **active**.
3. If the link has expired or the email did not arrive, a Power User or Administrator **sends the invitation again**.

### 2.2 Logging in

- Log in with **email and password**.
- A forgotten password is reset through **Forgot password** and the email that follows.
- A user with **several units** chooses one when logging in. **Administrators change units** with the unit switcher.

### 2.3 What the screen shows

| Part          | Rule                                                              |
| ------------- | ----------------------------------------------------------------- |
| Left menu     | Shows only the modules the **subscription and role** allow        |
| Unit name     | The unit the user is working in                                   |
| Language      | Switches the app language. Menu labels follow the chosen language |
| Profile       | The user's own details and password                               |
| Organisation  | The organisation the unit belongs to                              |
| Round buttons | RiQS IT notes and the help panel                                  |

- **Professionals see a shorter menu.** Only **Administrators** see My Organization.

### 2.4 Suggested first week

| If you are…                              | Read first                                                                    |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| A staff member                           | Cockpit → Shift Plan → RiQS-Pedia → Incident Reports                          |
| A unit lead                              | All of the above, plus Users, Process Guide, Monitoring                       |
| An admin                                 | How RIQS is organised → Organisation & units → Users → Subscription & billing |
| A new team member (dev, QA, BA, support) | This overview, then All modules, then the modules you will work on            |

---

## 3. All modules

The **subscription** decides which modules an organisation has; the **role** decides what a user can do in each one.

| Group            | Module                 | In one sentence                                        | Menu                                            |
| ---------------- | ---------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Administration   | Organisation & units   | Set up the organisation, its units and their settings  | [Organization](/organization) / [Units](/units) |
| Administration   | Users                  | Invite people, give them roles, manage their access    | [Users](/organization/users)                    |
| Administration   | Subscription & billing | Licences, storage, AI tokens, payment and invoices     | [Price Config](/price-config)                   |
| Administration   | Configurator           | Build the templates other modules use                  | [Configurator](/configurator)                   |
| Administration   | Interface Manager      | Import data in bulk, e.g. from Excel                   | [Interface manager](/interface-manager)         |
| Documents        | RiQS-Pedia (DMS)       | The document library, with approval and access control | [RiQS-Pedia](/riqs-pedia)                       |
| Documents        | Interactive documents  | Forms filled in online, with a traceable record        | [Interactive Documents](/interactive-documents) |
| Daily work       | Cockpit                | Personal overview of everything that needs you         | [Workflow-Navi](/workflow-navi)                 |
| Daily work       | Shift Plan             | Who works when, absences and daily tasks               | [Day Planner](/day-planner)                     |
| Daily work       | Process Guide          | Step-by-step guides for how work is done               | [Guide](/guide)                                 |
| Daily work       | Monitoring             | Control tasks and due dates                            | [Monitor](/monitor)                             |
| Daily work       | Open Items             | Assign, complete and follow up tasks                   | [ToDos](/tasks)                                 |
| Safety & quality | Incident Reports       | CIRS, complaints, ideas, feedback, faults and hints    | [Reporting](/reporting)                         |
| Safety & quality | Risk Management        | Find, assess and reduce risks                          | [Risk-Management](/risk-management)             |
| Safety & quality | Equipment              | Register devices and plan their maintenance            | [Equipment](/equipment)                         |
| People           | Training               | Create trainings, assign them, track completion        | [Training](/training)                           |
| People           | Surveys                | Create surveys, collect answers, see results           | [Surveys](/surveys)                             |
| Other            | Reports & downloads    | Requested reports and exported files                   | [Downloads](/downloads)                         |
| Other            | RiQS IT                | Shared whiteboard and notes                            | [RiQS IT](/riqs-it)                             |
| Other            | AI features            | Translation and chat (partly planned)                  | [AI Features](/ai-features)                     |
| Other            | Tutorials & help       | Tutorials, manuals and version information             | [Handbook](/handbook)                           |

---

## 4. Glossary

### 4.1 Same thing, different names

RIQS has grown over the years, so some things have more than one name.

| You may see                    | It means            |
| ------------------------------ | ------------------- |
| Client                         | Unit                |
| DMS, Document Manager, Library | RiQS-Pedia          |
| Workflow-Navi                  | Cockpit             |
| To-Do, To-Do's                 | Open Items          |
| Forms, Module creator          | Configurator        |
| Day Planner, Day Planning      | Shift Plan          |
| Monitor, Task monitor          | Monitoring          |
| Reporting, Reporting module    | Incident Reports    |
| Fault group                    | Malfunction group   |
| Employee A                     | Professional (role) |
| Leitung                        | Management (role)   |
| "Audit save" version           | Audit-safe mode     |

### 4.2 Terms

| Term                        | Meaning                                                                                                                          | Module                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Absence type                | A kind of absence such as "Holiday", for one unit or the whole organisation                                                      | Shift Plan               |
| Active / Inactive           | Inactive items are switched off but kept, hidden from normal lists, and can usually be reactivated                               | All                      |
| Alternatively Done          | A To-Do completed, but not exactly as asked ("with deviations")                                                                  | Open Items               |
| Approval principle          | How many people approve a document: Standard (1), 4 eyes (2), 6 eyes (3)                                                         | RiQS-Pedia               |
| Assessment (risk)           | One rating of a risk: impact × probability, plus a verdict                                                                       | Risk Management          |
| Attached to                 | The places in other modules where a library file is used                                                                         | RiQS-Pedia               |
| Audit-safe mode             | A unit setting for customers who must keep a full record. Deleting is blocked for almost everyone; items are deactivated instead | How RIQS is organised    |
| Auditor                     | Function role that reviews a survey certification package                                                                        | Surveys                  |
| Authorised users            | How many users may be active at once: twice the number of paid full-time users                                                   | Subscription & billing   |
| Certification package       | A main survey plus sub-surveys, with optional audit and committee decision                                                       | Surveys                  |
| Checklist                   | A reusable list of everyday tasks, scheduled in the Shift Plan                                                                   | Shift Plan               |
| CIRS                        | Critical Incident Reporting System: reporting things that went wrong, or almost did                                              | Incident Reports         |
| Cirrnet                     | Swiss national network for anonymous critical incident reports; a unit can forward CIRS reports to it                            | Organisation & units     |
| Clone                       | Copy settings (categories, contacts, groups) from one unit to another                                                            | Organisation & units     |
| Collaborative guide         | A guide all assigned people complete together as one copy                                                                        | Process Guide            |
| Committee                   | Function role that makes the final Certify / Decline decision on a certification package                                         | Surveys                  |
| Conflict                    | A planning problem RIQS detects, e.g. a shift with nobody assigned                                                               | Shift Plan               |
| Control task                | One check in Monitoring, answered on the scheduled day with a score                                                              | Monitoring               |
| Cover page                  | A page added to every library file: version, approvers, signatures                                                               | RiQS-Pedia               |
| Custom package              | A special subscription price made in Price Config and shared as a link                                                           | Subscription & billing   |
| Deviation                   | A "not OK" answer in a form; deviations are numbered and listed                                                                  | Interactive documents    |
| Download centre             | The page where requested report files are built and downloaded                                                                   | Reports & downloads      |
| Draft                       | Saved but not finished; can still be changed                                                                                     | All                      |
| E-signature                 | Electronic signature: Simple (SES), Advanced (AES) or Qualified (QES)                                                            | Interactive documents    |
| Entry (running document)    | One submitted set of answers, with name, date and time. Final once submitted                                                     | Running documents        |
| Equipment Manager           | The person responsible for one specific device                                                                                   | Equipment                |
| Equipment Officer           | Function role that looks after all equipment of a unit or organisation                                                           | Equipment                |
| External reporting office   | An outside contact (e.g. an ombudsperson) who receives CIRS or hint reports by email                                             | Incident Reports         |
| External user               | Someone without a login who acts through an emailed link, e.g. a technician or survey participant                                | Equipment, Surveys       |
| Fulfilment level            | A score in percent: the pass mark of a training, or the result of a control task                                                 | Training, Monitoring     |
| Full (running document)     | No free slot left in the predefined-row table; no more entries until it is closed                                                | Running documents        |
| Full-time users             | The number of users the organisation pays for (minimum 5)                                                                        | Subscription & billing   |
| Function role               | Extra rights for one area (e.g. CIRS Officer), given on top of a main role                                                       | Roles & permissions      |
| Group                       | Several organisations managed together by a Group Administrator                                                                  | How RIQS is organised    |
| Guide                       | A step-by-step checklist built in the Configurator and assigned in Process Guide                                                 | Process Guide            |
| Individual guide            | A guide where each assigned person completes their own copy                                                                      | Process Guide            |
| Instance (running document) | One open "logbook"; only one is Active at a time, closed ones stay read-only                                                     | Running documents        |
| Interactive document        | An online form built in the Configurator and stored in RiQS-Pedia                                                                | Interactive documents    |
| Malfunction group           | A category for fault reports, e.g. "IT" or "Medical devices"                                                                     | Incident Reports         |
| Measure (risk)              | The strategy for a risk: avoid, mitigate, monitor or accept                                                                      | Risk Management          |
| Officer                     | A person with a function role for one area                                                                                       | Roles & permissions      |
| Orderer                     | The person who gave a task                                                                                                       | Cockpit                  |
| Organisation                | The customer company; holds the subscription and the units                                                                       | How RIQS is organised    |
| Organisation level          | Content or settings that apply to all units of the organisation                                                                  | How RIQS is organised    |
| Person in Charge            | Checks a To-Do and can accept an "Alternatively Done" result                                                                     | Open Items               |
| Primary unit                | The user's main unit, opened after login                                                                                         | Users                    |
| Read confirmation           | Proof that a person opened and confirmed a shared document                                                                       | RiQS-Pedia               |
| Re-approval                 | A repeat approval of a document after a set number of months                                                                     | RiQS-Pedia               |
| Reporting level             | How a report type is organised: Organisational, Unit with insight, or Unit without insight                                       | Incident Reports         |
| Response                    | One filled copy of a form                                                                                                        | Interactive documents    |
| Risk Owner                  | The person responsible for a risk                                                                                                | Risk Management          |
| RiQS AI                     | AI assistant that answers questions about library documents                                                                      | AI features              |
| RiQS-Pedia Officer          | Function role that approves and manages library content                                                                          | RiQS-Pedia               |
| Running document            | An interactive document that several people add entries to, as one shared copy (planned)                                         | Running documents        |
| Secret folder / file        | A restricted library item of one unit, shown with a lock                                                                         | RiQS-Pedia               |
| Special shift               | A one-off task in the Shift Plan, e.g. a maintenance appointment                                                                 | Shift Plan               |
| Standard guide              | A guide template that users start themselves                                                                                     | Process Guide            |
| Template                    | A reusable model built in the Configurator, or an organisation document handed to units                                          | Configurator, RiQS-Pedia |
| Token                       | A unit that measures AI use: translation tokens and manual tokens                                                                | AI features              |
| Unit                        | A team, site or practice inside an organisation; almost all daily work happens here                                              | How RIQS is organised    |
| Unit switcher               | The control administrators use to change units                                                                                   | How RIQS is organised    |
| Validation                  | A planned check that a device still works as required                                                                            | Equipment                |
| Version                     | Each approved change to a document or template gets a new version number                                                         | RiQS-Pedia               |
| Viewer / Editor             | The two access levels when sharing a library file                                                                                | RiQS-Pedia               |

> **Note:** the Glossary says "only a risk owner can approve" a risk. The Risk Management rules (Roles & Rights sheet) say Administrator, Power User and Management approve. The sheet wins (decision D-3, §7).

---

## 5. How-to index

Every module page in the knowledge base has "How to …" tasks, each with **who can do it**. In this app the "who can do it" part is in the permission tables of each module's business rules page.

| Area             | Module                 | Main tasks                                                                                                                   |
| ---------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Getting set up   | Organisation & units   | Create an organisation or unit, edit branding, external reporting office, clone settings, Cirrnet, delete a unit             |
| Getting set up   | Users                  | Invite, resend activation, set password, change roles or email, activate / deactivate, delete, export list                   |
| Getting set up   | Subscription & billing | Online signup, invoices, buy extras, share storage and tokens with units, business year, mark paid, set prices               |
| Getting set up   | Configurator           | Create guides, trainings, monitors, report / document / survey templates; preview, copy, delete; running documents (planned) |
| Getting set up   | Interface Manager      | Migrate documents (SharePoint, OneDrive, computer), group versions, import equipment, users, suppliers                       |
| Documents        | RiQS-Pedia             | Folders, upload, approve, share, new version, templates, read confirmations, approvers, deactivate / delete                  |
| Documents        | Interactive documents  | Build, upload, PDF forms, fill, sign, see responses, fill a form attached to a task                                          |
| Daily work       | Cockpit                | See and do your work, documents, search, unit's open work, delete from overview                                              |
| Daily work       | Shift Plan             | Shifts, special shifts, absences and approval, checklists, conflicts                                                         |
| Daily work       | Process Guide          | Assign, standard guides, complete, follow up and report, deactivate / delete                                                 |
| Daily work       | Monitoring             | Schedule, answer, change answer, review results, stop a schedule, create a To-Do                                             |
| Daily work       | Open Items             | Create, complete, check responses, edit / deactivate / delete, report                                                        |
| Safety & quality | Incident Reports       | Create, process, deactivate, appoint officers, set up a unit; per type: CIRS, complaints, ideas, feedback, faults, hints     |
| Safety & quality | Risk Management        | Create, assess, create To-Dos, approve, copy / deactivate / delete, reports                                                  |
| Safety & quality | Equipment              | Locations, equipment, maintenance and validation, officers and managers, QR code, faults                                     |
| People           | Training               | Create, assign, take, follow progress, report, edit / delete                                                                 |
| People           | Surveys                | General surveys, certification packages, share, fill, auditor review, committee decision, results                            |
| Other            | Reports & downloads    | Request, download, search, delete                                                                                            |
| Other            | RiQS IT                | Open, write, comment, pin, move or delete notes                                                                              |
| Other            | AI features            | Translate content, ask RiQS AI (in progress), check or buy tokens                                                            |
| Other            | Tutorials & help       | Module help, video tutorials, manuals, version                                                                               |

---

## 6. Downloads

The permission tables in every business rules page follow two Excel workbooks.

| File                            | What is in it                                                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Roles & Rights 1: General**   | Organisation, Unit and User, Day Planner, Workflow-Navi, Configurator, Survey, Monitor, Training, Guide, To-Dos, RiQS-Pedia |
| **Roles & Rights 2: Reporting** | CIRS, Complaint, Ideas, Feedback, Faults, Hint                                                                              |

- These workbooks are the **source of truth for permissions** (D-3, D-8).
- The files themselves are on the knowledge base Downloads page; this app does not host them.

---

## 7. Decisions

The agreed choices behind the business rules, so nobody has to ask the same question twice.

- A new decision is added **at the top**. A row is **never deleted**. If a decision changes, a new one is added and the old one is marked "Replaced by D-x".

| ID  | Date       | Decision                                                                                                                                                                                        | Why                                                                      | Status |
| --- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------ |
| D-9 | 2026-11-04 | **Running documents** follow the scope of 12.08.2026 (details below).                                                                                                                           | The Roles & Rights workbook had no rows for running documents.           | Active |
| D-8 | 2026-10-27 | The Roles & Rights workbooks (General, Reporting) are the permission source. They are published on Downloads and the permission tables are kept in line with them.                              | Everyone can check each table against the original.                      | Active |
| D-7 | 2026-10-27 | The knowledge base is hosted on Azure Static Web Apps and deployed on every merge to main.                                                                                                      | GitHub Pages could not be switched on.                                   | Active |
| D-6 | 2026-10-27 | Pages without agreed content are created with **Status: Will be added later** instead of being left out.                                                                                        | Readers see the full map of RIQS, and gaps are visible.                  | Active |
| D-5 | 2026-10-27 | The knowledge base lives in the organisation repository: docs in `docs/`, design prototypes in `design/`.                                                                                       | One shared place for the whole team.                                     | Active |
| D-4 | 2026-10-26 | Screenshots come from the test system with test accounts. Module screens show the **Power User** view, administration screens the **Administrator** view. Emails and phone numbers are blurred. | Power User is closest to what most users see; clients can open the site. | Active |
| D-3 | 2026-10-26 | The **Roles & Rights sheets are the source of truth** for permissions. They win over the feature list. Where the app differs, the gap is tracked and fixed in the app later.                    | The sheets are the agreed target.                                        | Active |
| D-2 | 2026-10-26 | Pages use the **names shown on screen** (Day Planner, Monitor, ToDos) and the business word **unit** (not "client").                                                                            | Readers must find what they read.                                        | Active |
| D-1 | 2026-10-26 | Audience is the internal team and clients. **No repository, code, API or ticket names** in page text. The mobile app is out of scope. The React web app is the current app.                     | Business docs, not technical docs.                                       | Active |

### 7.1 D-9 in detail: running documents

- "Admins" in the scope means **Group Administrator and Administrator**.
- **Building and publishing** follow the rights for interactive documents. **Adding entries** follows the rights for filling a form.
- The **RiQS Administrator** has the same rights as on other RiQS-Pedia files, and **gets no notifications**.
- On unit-level documents, only **Power Users and unit-level RiQS-Pedia Officers** close instances.
- **Everyone who can open** a running document sees all its entries.
- **"Archive" means inactive.**
- Drafts follow the rules of other drafts. **Only the author** can free a reserved entry slot.
- Instances are deleted with the same rights as other RiQS-Pedia files. **Entries cannot be deleted.**
- Templates can be deleted in the Configurator; deactivating them there comes later.
- **Deviations are not supported.**
- Open points are marked "not confirmed" in the workbook.

---

## 8. Contributing: how business rules are written

These rules apply to every business rules page, in the knowledge base and in this app.

### 8.1 Writing rules

- **Plain language.** Short sentences, one idea per sentence. Explain a special word the first time, or add it to the Glossary.
- **Write for the user, not the code.** No repositories, code, APIs, database names or ticket numbers.
- **Use the names on screen.** Buttons and menus in bold, exactly as shown.
- **Tables** for "who can do what"; **numbered steps** for "how to do it".
- **Be honest.** If something is planned, say so. If behaviour is unclear, put it under **Open questions**, not as a guess.
- **Keep pages short:** about 10 minutes of reading. Split longer pages.
- **Same layout everywhere.**

### 8.2 Where permissions come from

- The **Roles & Rights sheets** are the source of truth. They win over the feature list.
- Pages describe the **intended rule from the sheets**. If the app behaves differently, that is not written on the page; it goes to an internal gap list.

### 8.3 Role names

- **Main roles:** RiQS Administrator · Group Administrator · Administrator · Power User · Management · Professional.
- **Function roles** (on top of a main role): CIRS Officer, Complaint Officer, Ideas Officer, Feedback Officer, Fault Officer, Hint Officer, Equipment Officer, RiQS-Pedia Officer, Auditor, Committee, Unit Manager, Organisation Manager.
- Always write **unit**, never "client" (except in the Glossary).

### 8.4 Page layout

Every module page has these parts, in this order:

1. Purpose (in one sentence, menu, status: Live / In progress / Planned)
2. Key terms
3. Who uses it (roles)
4. How it works (flow and statuses)
5. Rules to know
6. Who can do what (permission table: ✅ / ❌ / condition)
7. Connected modules
8. Open questions

### 8.5 Changing a page

- Keep the same layout and update the **last reviewed** date.
- A new feature is also added to **All modules** (§3) and the **How-to index** (§5); new words to the **Glossary** (§4).
- Content that is not agreed yet gets a page with **Status: Will be added later** (D-6).
- Screenshots come only from the test system, with personal data blurred (D-4).

---

## 9. Open questions (for the Product Owner)

1. **Who approves a risk?** The Glossary says only the risk owner; the Roles & Rights sheet says Administrator, Power User and Management. Following D-3, the sheet is used. Should the Glossary be corrected?
2. **Mobile app:** out of scope (D-1). When will its rules be documented?
