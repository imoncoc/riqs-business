---
title: Users – Business Rules
module: users
language: en
translation-of: users-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Users (riqs-docs.selisecloud.com/users, last reviewed 2026-10-27)
  - Roles & Rights workbook, sheet "Org-Unit-User"
updated: 2026-11-28
---

# Users – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Every person who works with RIQS needs a **user account**. The account says:

- who the person is (name, e-mail, professional details),
- which **units** they work in,
- which **role** they have in each unit.

The role decides what they can see and do in RIQS (see the Roles & permissions rules in each module).

Think of it as the staff list and the key cabinet of a practice. The list says who works where. The keys say which doors each person may open. **Deactivating** a user takes back the keys without removing the person from the records.

A user is **invited by e-mail**. The invited person sets their own password with the link in the e-mail. Only then can they log in. Each unit has a **maximum number of active users**, set by the subscription (see Subscription & billing).

---

## 2. Key terms

| Term                            | Meaning                                                                                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Role**                        | What a user may do: RiQS Administrator, Group Administrator, Administrator, Power User, Management or Professional.                            |
| **Function role**               | An extra job on top of the role, for example CIRS Officer or Equipment Officer. It is given inside the module concerned, not in the user form. |
| **Primary unit**                | The user's main unit. RIQS opens it after login.                                                                                               |
| **Other units**                 | Further units the user may work in, each with its own role.                                                                                    |
| **Active / Inactive**           | Only active users can log in. Only active users count against the unit's user limit.                                                           |
| **Activation e-mail**           | The invitation e-mail with a link to set a password. Shown as "Send activation e-mail" or "Resend activation e-mail".                          |
| **Group admin**                 | A user who manages several organisations. Set with "Assign as group admin".                                                                    |
| **Administrator for all units** | A user who is Administrator of all units of the chosen organisation(s). Set with the "Same for all department" tick box.                       |
| **Audit-safe mode**             | A unit setting where data can hardly be deleted. See Organisation & units.                                                                     |

---

## 3. Roles

| Role                    | What they typically do here                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Manages any user, including administrators, in any organisation. The only role that deletes activated users in audit-safe units.             |
| **Group Administrator** | Manages users of all organisations in the group. Can make other users group admins.                                                          |
| **Administrator**       | Manages users of the own organisation. Can give users several units, make users Administrator and delete users. Can change e-mail addresses. |
| **Power User**          | Invites and maintains users of the own unit, activates and deactivates them, makes users Power User of the own unit.                         |
| **Management**          | Invites and maintains users of the own unit, activates and deactivates them.                                                                 |
| **Professional**        | Looks up colleagues. Keeps own profile and password up to date.                                                                              |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition · – = not given in the sheet · ↳ = same group as the row above.

### 4.1 Roles & Rights sheet

| Description                                                                   | Action                  | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ----------------------------------------------------------------------------- | ----------------------- | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Purchase of user licences                                                     | licences                | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Create and invite users, edit user data, edit and manage the data of the unit | create                  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| ↳                                                                             | view                    | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| ↳                                                                             | edit                    | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| ↳                                                                             | activate & deactivate   | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |
| Change own password                                                           | edit                    | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Determine an administrator (must be a Power User)                             | determine Administrator | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Can see (group) admins on the list (outside the primary unit)                 | visible                 | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Initial activation of another user                                            | activate                | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Determine a Power User                                                        | determine Power User    | ✅         | ✅          | ✅    | ✅         | ❌         | ❌           |
| Determine a Power User with access to several units                           | determine Power User    | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Determine the CIRS officer (organisation level)                               | CIRS officer            | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete in the regular version                                                 | delete                  | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete in audit-safe mode, as long as the user is not activated               | delete                  | ✅         | ✅          | ✅    | ❌         | ❌         | ❌           |
| Delete in audit-safe mode, after activation                                   | delete                  | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Create and export reports and lists                                           | export                  | ✅         | ✅          | ✅    | ✅         | ✅         | ❌           |

### 4.2 Other rules on this page

Not in the workbook. Taken from the feature list and the app.

| Action                                   | RiQS Administrator | Group Administrator | Administrator | Power User | Management   | Professional |
| ---------------------------------------- | ------------------ | ------------------- | ------------- | ---------- | ------------ | ------------ |
| See Last Login, creation date and status | ✅                 | ✅                  | ✅            | ✅         | ✅           | ❌           |
| Change a user's e-mail address           | ✅                 | ✅                  | ✅            | ✅         | ✅ (see §12) | ❌           |
| Resend the activation e-mail             | ✅                 | ✅                  | ✅            | ✅         | ✅           | ❌           |
| Make a user Group Administrator          | ✅                 | ✅                  | ❌            | ❌         | ❌           | ❌           |

---

## 5. Lifecycle

```
Invited (inactive, e-mail not verified) → Password set (e-mail verified) → Active ⇄ Inactive → (Deleted)
```

1. **Create.** An authorised user fills in the Add User form: personal details, contact details, professional details, organisation, units and roles.
2. **Invite.** RIQS sends an activation e-mail to the new user, **as long as the unit has a free place**.
3. **Activate.** The user opens the link and sets a password. The e-mail is now verified and the user is active.
4. **Work.** The user logs in and lands in the **primary unit**.
5. **Change.** Admins edit details, add units, change roles or change the e-mail address.
6. **Deactivate.** Switch the status off. The user can no longer log in, but all their records stay. The place in the unit becomes free.
7. **Delete (rare).** Removes the user account. In audit-safe units this is restricted (see §9).

The user list shows Name, Unit (primary and other units), Role and Designation. For admins it also shows Last Login, Date of Creation and Status.

---

## 6. Adding, inviting and activating

- **Required fields:** first name, last name (max 25 characters each), display name, e-mail and date of birth.
- **Optional fields:** salutation, gender, nationality, languages, photo, phone, academic title, workload, GLN, ZSR, K and Ku numbers, qualifications and remarks. The date of joining is optional and stays empty unless entered.
- **Step 2 (organisational):** organisation, primary unit, role in that unit, designation, date of joining, business phone and extension.
- **User can create process guide:** only for Power User or Management in units that use the Process Guide.
- **E-mail must be unique.** RIQS checks it while the user types.
- **Result of a successful create:** the user appears in the list as **inactive** and receives the activation e-mail.
- **Resend:** the button is disabled if the user has already set a password or if the unit is full.
- **Expired link:** the user sees a message, and an admin must resend the e-mail.

### 6.1 User limit

- Each unit has a **maximum number of active ("authorised") users**, set by the subscription.
- **Only active users count.** Inactive users do not count.
- A user created in a **full unit stays inactive** and cannot be activated until a place is free.
- A badge warns when the unit has reached its limit, for example "Active user limit reached (10/10)".

---

## 7. Editing, roles and units

### 7.1 Several units

- **Only RiQS Administrators, Group Administrators and Administrators** can give a user more than one unit.
- Users of several units who are not admins **choose the unit at login**.
- Admins **always start in their primary unit**, and use the Unit Switcher to change unit.

### 7.2 Who can give which role

| Role being given                        | Who may give it                                                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Administrator                           | RiQS Administrators, Group Administrators and Administrators. The new Administrator must be a Power User. |
| Power User in one unit                  | The above, and Power Users.                                                                               |
| Power User with access to several units | RiQS Administrators, Group Administrators and Administrators only.                                        |
| CIRS Officer at organisation level      | RiQS Administrators, Group Administrators and Administrators only.                                        |

### 7.3 Who can edit whom

- Only **RiQS Administrators** can edit RiQS Administrators.
- Only **Administrators and RiQS Administrators** can edit an Administrator.
- A **Group Administrator** cannot edit another Group Administrator who works in different organisations.

### 7.4 Group admins

- Power Users, Management and Professionals **do not see Group Administrators** in the user list or in downloaded lists.

---

## 8. Activating and deactivating

- **Activate:** a user can be switched on only if they have set their password **and** the unit has a free place.
- **Deactivate:** the user can no longer log in. All their records stay. The place in the unit becomes free.
- **Initial activation of another user** (setting their password for them) is only for RiQS Administrators, Group Administrators and Administrators, and is not possible while the unit is full.

---

## 9. Deleting

- **Who may delete:** RiQS Administrators, Group Administrators and Administrators (regular version).
- **Cannot be deleted:** the **Organisation Admin** and **Deputy Admin** of an organisation (the app shows "Cannot delete an organization admin user"), and **RiQS system administrators**.
- **Audit-safe units:**
  - A user who has **never been activated** may be deleted by RiQS Administrators, Group Administrators and Administrators.
  - After activation, **only the RiQS Administrator** may delete.
  - Otherwise, **deactivate** instead.
- If a user deletes **themselves**, they are logged out.

---

## 10. Lists, search and export

- **Search** by name in the user list.
- **Filter** by organisation, unit, name, role, designation, creation date range or status (All, Active, Inactive).
- **Export** creates an Excel file of the list. It runs in the background and appears in the user's downloads.
- **Professionals** cannot export.
- **Hidden group admins:** Power Users, Management and Professionals do not see Group Administrators in the list or in exports (see §7.4).

---

## 11. Own profile and password

- Every user can open their **profile** and update their general and professional information, and their photo.
- **Password rules** (as shown on the profile): at least 8 characters, upper- and lower-case letters, a number and a special character.
- Changing your own password is allowed for every role.
- Some changes to your own account apply only after you **log out and in again**.

---

## 12. Open questions (for the Product Owner)

1. **Changing e-mail by Management.** The Roles & Rights sheet lets Management edit user data, which includes the e-mail address. The feature list says only "Power User or above" may change a user's e-mail. This document follows the sheet. Please confirm.
2. **Date of joining in exports.** The downloaded user list shows **01.01.1970** for users without a date of joining. This is a known issue found in testing. It should be empty. Please confirm the expected behaviour.
3. **Password rules.** The profile page asks for a special character, but the activation page does not. Should the rules be the same everywhere?
4. **Duplicate row in the sheet.** The "Create and export reports and lists" row appears twice in the Roles & Rights sheet. This document lists it once. Please confirm nothing is missing from the sheet.

---

## 13. Connected modules

| Module                      | Relation                                                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Organisation & units**    | Users belong to units. The unit's number of full-time users decides the user limit.                                         |
| **Subscription & billing**  | Buying more users raises the limit.                                                                                         |
| **Roles & permissions**     | What each role may do in every module.                                                                                      |
| **Function roles**          | CIRS Officer, Equipment Officer and others are given in the modules themselves, for example Incident Reports and Equipment. |
| **Trainings and Equipment** | The user's qualifications are used there.                                                                                   |
