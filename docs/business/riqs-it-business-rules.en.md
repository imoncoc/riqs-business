---
title: RiQS IT – Business Rules
module: riqs-it
language: en
translation-of: riqs-it-business-rules.bn.md
sources:
  - RIQS Knowledge Base – RiQS IT (riqs-docs.selisecloud.com/riqs-it, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "RiQS-IT"
  - l3-react-riqs-business/docs/plans/riqs-it-business-rules.md (Angular + React code check, 2026-11-22)
updated: 2026-11-27
---

# RiQS IT – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

RiQS IT is a set of digital sticky notes for short, informal messages.
For example: "Printer toner is ordered", "Team meeting moved to Thursday", or a personal reminder.

It is not the place for formal documents, tasks or audit records.

---

## 2. Key terms

| Term               | Meaning                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| **Note**           | A short message. It can have a title (optional), text, a background colour and files.                  |
| **Personal board** | The user's own board. Only the author sees these notes.                                                |
| **Unit board**     | A board shared by everyone in a unit. All unit members see these notes.                                |
| **Comment**        | A reply on a unit note. Comments can be replied to (Reply).                                            |
| **Pin**            | Fixing a unit note at the top of the board. Nobody can move a pinned note.                             |
| **Order**          | Each note has an order number (`OrderNumber`). Notes are sorted from the highest number to the lowest. |
| **Mention**        | Naming a colleague with `@name` in a note or comment. The mentioned person is notified.                |
| **Unread**         | A unit note written by someone else that the user has not seen yet.                                    |

---

## 3. Roles and permissions (Role permission)

For RiQS IT permissions, the roles fall into three groups:

| Group         | Roles                                            | In short                                                                                            |
| ------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Read only** | RiQS Administrator                               | Reads the unit board; cannot write or change anything.                                              |
| **Moderator** | Power User, Management (Leitung)                 | Everything a member can do, plus tidying the unit board: pin, move and delete other people's notes. |
| **Member**    | Group Administrator, Administrator, Professional | Write, edit, move and delete own notes, and comment.                                                |

> **Important:** Group Administrator and Administrator are generally higher roles than Power User, but in RiQS IT they are **not moderators**. They cannot pin, and cannot delete or move other people's notes.

External users (for example people reporting from outside) do not see RiQS IT at all.

---

## 4. Permissions by role (per the Roles & Rights sheet)

✅ = allowed · ❌ = not allowed

### 4.1 Viewing

| Action                                  | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| --------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Open RiQS IT                            | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See the personal board                  | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See the unit board                      | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See author, date and time of unit notes | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See comments on unit notes              | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |

### 4.2 Personal board

| Action                       | RiQS Admin | All other roles |
| ---------------------------- | ---------- | --------------- |
| Write a note                 | ❌         | ✅              |
| Edit own note                | ❌         | ✅              |
| Delete own note              | ❌         | ✅              |
| Move own note (change order) | ❌         | ✅              |

The personal board never holds anyone else's notes, so "other people's notes" does not apply here.

### 4.3 Unit board

| Action                                   | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ---------------------------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Write a note                             | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Edit own note                            | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Edit **others'** notes                   | ❌         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Delete own note                          | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete **others'** notes                 | ❌         | ❌          | ❌    | ✅         | ✅         | ❌           |
| Move own note (when not pinned)          | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Move **others'** notes (when not pinned) | ❌         | ❌          | ❌    | ✅         | ✅         | ❌           |
| Move a pinned note                       | ❌         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Pin / unpin                              | ❌         | ❌          | ❌    | ✅         | ✅         | ❌           |
| Comment                                  | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Receive notifications                    | ❌         | ✅          | ✅    | ✅         | ✅         | ✅           |

### 4.4 Comments

| Action                   | Who can                                            |
| ------------------------ | -------------------------------------------------- |
| Write a comment or reply | Everyone except RiQS Admin, on unit notes only     |
| Edit a comment           | Only its author                                    |
| Delete own comment       | Its author                                         |
| Delete others' comments  | Power User, Management _(see open questions, §12)_ |

### 4.5 At a glance: what each person gets on a note

| Who                                | Own personal note  | Own unit note                    | Someone else's unit note   |
| ---------------------------------- | ------------------ | -------------------------------- | -------------------------- |
| Power User / Management            | Edit, delete, move | Pin, edit, comment, move, delete | Pin, comment, move, delete |
| Group Admin / Admin / Professional | Edit, delete, move | Edit, comment, move, delete      | **Comment only**           |
| RiQS Administrator                 | –                  | –                                | Nothing (read only)        |

> "Why does a Group Admin sometimes see only Comment, and sometimes Edit + Comment + Delete?" Because permissions depend on **who wrote the note**. On their own note they get everything; on someone else's note, only Comment.

---

## 5. Note lifecycle

```
Write → Save → (unit) colleagues are notified → read / comment / pin / move → delete when no longer needed
```

1. A new note goes onto the board the user is on (personal or unit).
2. A new note lands at the **top** of the board (see the order rules, §7).
3. Notes keep their place, also after logging out.
4. A deleted note is gone for good (§6).

### 5.1 Note content rules

| Item              | Rule                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| Title             | Optional, at most **50 characters**                                                                     |
| Text              | Formatting: bold, italic, underline, left/centre/right alignment, bullet list, numbered list, checklist |
| Paste             | Only plain text is pasted. Outside formatting is dropped.                                               |
| Background colour | One of a fixed set of 20 colours                                                                        |
| Empty note        | At least one of title, text or a file is required                                                       |

### 5.2 Attachments

| Type     | Allowed                                                 | Max size   |
| -------- | ------------------------------------------------------- | ---------- |
| Document | pdf, doc, docx, xls, xlsx, ppt, pptx, txt, zip, rar, 7z | **10 MB**  |
| Image    | png, jpg, jpeg, gif, webp, bmp                          | **100 MB** |

- Files can come from the computer or from the RiQS-Pedia (DMS) library.
- The same file cannot be attached to a note twice. Trying shows "File already attached".
- Files of a type that is not allowed, or that are too large, are rejected.

---

## 6. Deleting

- Deleting always asks for confirmation first: _"Are you sure you want to delete this note? This action cannot be undone."_ Cancel keeps the note.
- A deleted note is removed **for everyone**. There is no "hide only for me" option.
- Deleting a note also removes all its comments.
- Deleting a comment lowers the note's comment count.
- In audit-safe mode, deleting is normally only for the RiQS Administrator (Roles & Rights sheet). RiQS IT lists no exception.
- Whether the backend removes the note completely (hard delete) or only hides it (soft delete) has not been verified (§12).

---

## 7. Pin and order

### 7.1 Pin

- On the **unit board** only, by **Power User and Management** only.
- Pinned notes sit in a separate "Pinned" section at the top of the board.
- **Nobody can move a pinned note**, not even its author.
- Unpinning returns the note to its place according to its order number.

### 7.2 Order number (OrderNumber)

Notes are sorted by order number from **highest to lowest**. On the unit board, pinned notes always come first.

| Event                    | New order number                 |
| ------------------------ | -------------------------------- |
| First note on the board  | 100                              |
| New note (goes on top)   | Highest number on the board + 10 |
| Moved to the very top    | The note right below + 10        |
| Moved to the very bottom | The note right above ÷ 2         |
| Moved between two notes  | Average of the two               |

The new order is saved for everyone and stays the same after a refresh.

---

## 8. Unread notes and notifications

- Notifications come **only from the unit board**. Personal notes never notify anyone.
- When someone writes a unit note, it becomes unread for **everyone else** in the unit, not for the author.
- The unread count shows on the RiQS IT button and on the Unit tab. It counts up to 99, then shows **"99+"**.
- With unread notes, clicking the button opens the Unit tab directly.
- **Opening the unit board counts its notes as read.** Opening, editing or commenting on a note also marks it as read.
- The RiQS Administrator gets no notifications.

---

## 9. Mentions

- Only **active** users of the unit can be mentioned with `@`.
- The mention list shows names only, never e-mail addresses.
- The mentioned person is notified, and the note is highlighted for them.
- Regular users do not see RiQS Administrators in the list, unless that unit is the admin's primary unit.
- A Group Administrator also sees users of their own organisations.
- Admin-level users (RiQS Admin, Admin, Group Admin) mention from their primary unit's list; everyone else from the current unit.

---

## 10. Unit scope (which unit's board)

- The unit board always belongs to the unit the user is **currently working in**.
- Switching unit shows that unit's board.
- New unit notes are saved in the current unit.
- The RiQS Administrator picks a unit and can only read that unit's board.

---

## 11. RiQS Administrator summary

| Can                                 | Cannot                            |
| ----------------------------------- | --------------------------------- |
| Open RiQS IT                        | See the personal board            |
| Pick a unit and read its unit board | Write, edit, move or delete notes |
| See author, date and comments       | Comment                           |
|                                     | Pin                               |
|                                     | Receive notifications             |

---

## 12. Open questions (for the Product Owner)

1. **Deleting other people's comments:** the Roles & Rights sheet does not cover this. This document applies the note rule (Power User and Management). Older technical notes say "Professional and Management". Which is right?
2. **Units that are not the primary unit:** the sheet says author, date and comments are visible "only in the primary unit". What does a user see on the board of another unit?
3. **Admin, Group Admin, Super Power User:** should they also be allowed to pin and delete other people's notes? Today they cannot, while Power User can.
4. **Super Power User + Power User together:** Angular gives no pin/delete permission, React does. Which is right?
5. **Admins' unit scope:** always the primary unit (Angular), or follow the unit switcher (React)?
6. **Deleting:** hard or soft delete? Is a restore needed?
7. **Formatting:** Angular has only text, bullets and checkboxes. Bold, italic, underline or numbered lists made in React are lost when the note is edited in Angular. Which fix: add formatting to Angular, or limit it in React?

---

## 13. Where the rules live in this project

This section is for developers only. This project has no RiQS IT screens yet; the rules exist as code.
Use them when screens are built later.

| Rule                                                        | File                                                                                                  |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Roles and permissions (§3, §4)                              | `src/features/riqs-it/utils/riqs-it-permissions.utils.ts`                                             |
| Order, pin, unread, badge, empty note (§5.1, §7, §8)        | `src/features/riqs-it/utils/riqs-it-notes.utils.ts`                                                   |
| Title limit, order start and step, badge limit, colour list | `src/features/riqs-it/constants/riqs-it.constants.ts`                                                 |
| File types and sizes (§5.2)                                 | `src/features/riqs-it/utils/riqs-it-attachment.utils.ts`, `constants/riqs-it-attachment.constants.ts` |
| Data model for notes, comments and roles                    | `src/features/riqs-it/types/riqs-it.types.ts`                                                         |
| Tests for the rules                                         | `src/tests/features/riqs-it/`                                                                         |
