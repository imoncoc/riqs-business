---
title: Tutorials, Handbook & About – Business Rules
module: tutorials-and-help
language: en
translation-of: tutorials-help-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Tutorials, Handbook and About (riqs-docs.selisecloud.com/tutorials-and-help, last reviewed 2026-10-26)
  - Roles & Rights workbook (the sheets do not cover the Handbook menu)
updated: 2026-11-28
---

# Tutorials, Handbook & About – Business Rules

This document holds only the business rules: what help exists, who manages it, and which limits apply.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

When users are unsure how a module works, they should not need to leave RIQS or call support. Each module therefore has its own help:

- a **video tutorial** (one or more short videos), and
- a **manual** (a PDF document, also called the handbook).

Users open this help on the page they are working on. A help panel opens with the videos and the manual for that module, in **English or German**.

Administrators manage this content in the **Handbook** menu. There they upload, replace and delete videos and manuals for each module and language.

The **About** page shows which version of RIQS is in use. It also shows the copyright and the provider (SELISE).

---

## 2. Key terms

| Term                  | Meaning                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Help panel**        | The panel that opens from the help button on a module page. It shows Video Tutorial and Documentation.     |
| **Video tutorial**    | A short video that explains a module. A module can have several videos, each with a title and description. |
| **Manual / Handbook** | A PDF guide for a module. There is one manual per module and language.                                     |
| **Tutorial language** | The language of the help content: English (EN) or German (DE).                                             |

---

## 3. Roles

| Role                    | What they typically do here                                                    |
| ----------------------- | ------------------------------------------------------------------------------ |
| **RiQS Administrator**  | Uploads and maintains videos and manuals for all modules in the Handbook menu. |
| **Group Administrator** | Watches videos and reads manuals.                                              |
| **Administrator**       | Watches videos and reads manuals. May manage content (see Open questions).     |
| **Power User**          | Watches videos and reads manuals.                                              |
| **Management**          | Watches videos and reads manuals.                                              |
| **Professional**        | Watches videos and reads manuals.                                              |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · _open question_ = not decided yet (see §8).

| Action                                     | RiQS Administrator | Group Administrator | Administrator | Power User    | Management | Professional |
| ------------------------------------------ | ------------------ | ------------------- | ------------- | ------------- | ---------- | ------------ |
| Open help (videos, manual) on module pages | ✅                 | ✅                  | ✅            | ✅            | ✅         | ✅           |
| Open About                                 | ✅                 | ✅                  | ✅            | ✅            | ✅         | ✅           |
| Open the Handbook menu                     | ✅                 | open question       | open question | open question | ❌         | ❌           |
| Add, edit, delete videos                   | ✅                 | open question       | open question | open question | ❌         | ❌           |
| Upload, replace, delete manuals            | ✅                 | open question       | open question | open question | ❌         | ❌           |

---

## 5. Flow

```
Admin uploads video / manual per module and language → users open help on the module page → watch or read
```

- The help panel knows which module the user is in and shows that module's content.
- In the panel the user can switch to the help of another module, change the **Tutorial language**, open a video full screen, or open the manual.
- If a module has no content yet, the panel shows the **general introduction** instead.

Modules with their own help content:

- Cockpit, Monitoring, Training, Shift Plan, To-Dos, Process Guide, Forms
- Risk Management, Equipment, RiQS-Pedia, Surveys
- Incident reports (CIRS, hints, ideas, employee feedback, complaints, faults)
- Organisations, Units, Users
- Downloads, Interface Manager, RiQS IT

---

## 6. Rules

### 6.1 Manuals

- **PDF only**, maximum **10 MB**.
- **One manual per module and language.** Uploading again **replaces** the old manual. Deleting removes it.

### 6.2 Videos

- **Formats:** MP4, 3GP, AVI, WEBM, GIF or MPEG-4.
- **Maximum 500 MB** each.
- A module can have **several videos per language**. Each video needs a **title**.
- Editing a video changes its title and description. Deleting removes it from the module's playlist for that language.

### 6.3 Languages

- Help content exists in **English and German** only.
- The help panel's language choice only changes the **help content**, not the language of RIQS.

### 6.4 Visibility

- **About** is always visible to every user, whatever their role.
- Help on module pages is visible to every role that can open the module.

---

## 7. Who can do what

Summary in §4. The Handbook rows are _open question_ for every role except the RiQS Administrator, because the Roles & Rights sheets do not cover this menu.

---

## 8. Open questions (for the Product Owner)

1. **Who manages help content?** The Roles & Rights sheets do not cover the Handbook menu. Which roles should manage videos and manuals: RiQS Administrator only, or also Group Administrator, Administrator or Power User? Can customers upload their own content, or does it apply to all customers?
2. **Start-up introduction.** The previous app showed an introduction tutorial after login, which users could hide. The new app does not show it yet. Is it still wanted?
3. **Other languages.** Help content exists only in English and German. Are French, Italian or other languages planned?

---

Last reviewed: 2026-10-26
