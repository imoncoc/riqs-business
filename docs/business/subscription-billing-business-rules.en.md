---
title: Subscription & Billing – Business Rules
module: subscription-and-billing
language: en
translation-of: subscription-billing-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Subscription & billing (riqs-docs.selisecloud.com/subscription-and-billing, last reviewed 2026-10-26)
  - Roles & Rights workbook (where billing rows apply)
updated: 2026-11-28
---

# Subscription & Billing – Business Rules

This document holds only the business rules: what is sold, who can buy and change it, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Every organisation that uses RIQS has a subscription. It works like a phone contract: you choose a package (here, a number of users), you can add extras (storage, AI tokens, electronic signatures), and you pay for a period, usually one year. Before the period ends, RIQS reminds the organisation to renew.

The subscription belongs to the **organisation**. The organisation can share its storage and tokens out to its **units**, or allow units to buy extras themselves.

There are two ways to become a customer:

- **Online signup:** the customer picks a package on the RIQS pricing page, pays online, and then creates the organisation with its Admin and Deputy Admin.
- **By invoice:** a RiQS Administrator creates the organisation for the customer (see Organisation & units). The customer pays an invoice. These organisations are called **offline**.

The RiQS Administrator sets all prices in **Price Config**. Every subscription screen takes its prices from there.

---

## 2. Key terms

| Term                               | Meaning                                                                                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Full-time users**                | The number of users the organisation pays for. Minimum 5. Priced per user and month.                                                    |
| **Authorised users**               | The number of people who may be active at the same time: twice the number of full-time users (5 full-time users = 10 authorised users). |
| **Storage**                        | Space for files in RiQS-Pedia. 0.5 GB per full-time user is included; more can be bought.                                               |
| **AI tokens**                      | Credit for AI features. Two kinds: **Translation Tokens** (languages) and **Manual Tokens** (equipment manual AI). Bought in millions.  |
| **E-signatures**                   | Electronic signatures: Simple (SES), Advanced (AES), Qualified (QES), plus authentication for QES (AutoIdent or VideoIdent).            |
| **Online Payment / By Invoice**    | The two payment methods. By Invoice = "offline".                                                                                        |
| **Business year**                  | The organisation's financial year. Renewals can be aligned to it.                                                                       |
| **Estimated bill**                 | The live price summary shown while a package or extras are chosen.                                                                      |
| **Custom package**                 | A special price (discount) for a number of users, made in Price Config and shared with a customer as a link.                            |
| **Additional purchase permission** | Organisation setting: units may buy extras themselves.                                                                                  |
| **Allocation**                     | Organisation setting: the organisation shares its tokens and capacity out to units.                                                     |

---

## 3. Roles

| Role                                  | What they typically do here                                                                                                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **RiQS Administrator**                | Sets prices and custom packages, creates invoice customers, marks invoices as paid, unpaid or trial, updates offline organisations.                                            |
| **Group Administrator**               | Creates organisations online, views billing, buys user licences, updates and renews subscriptions of the group's organisations, buys and assigns tokens and storage for units. |
| **Administrator**                     | Views billing, buys user licences, updates and renews the own organisation's subscription, buys and assigns tokens and storage for units.                                      |
| **Organisation Admin / Deputy Admin** | The named billing contacts. They can always view billing.                                                                                                                      |
| **Power User**                        | Sees the unit's billing details. Buys extras for the unit only if an admin has released this.                                                                                  |
| **Management, Professional**          | Not involved.                                                                                                                                                                  |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed · text = allowed only under that condition.

| Action                                                      | RiQS Administrator | Group Administrator | Administrator | Power User                     | Management | Professional |
| ----------------------------------------------------------- | ------------------ | ------------------- | ------------- | ------------------------------ | ---------- | ------------ |
| See organisation billing                                    | ✅                 | ✅                  | ✅            | ❌ ¹                           | ❌ ¹       | ❌ ¹         |
| Create organisation online                                  | ✅                 | ✅                  | ❌            | ❌                             | ❌         | ❌           |
| Buy user licences, update / renew organisation subscription | ✅                 | ✅                  | ✅            | ❌                             | ❌         | ❌           |
| See unit billing details                                    | ✅                 | ✅                  | ✅            | ✅                             | ❌         | ❌           |
| Buy and assign extra storage and tokens for a unit          | ✅ ²               | ✅ ²                | ✅ ²          | only if released by an admin ² | ❌         | ❌           |
| Mark invoice paid / unpaid / trial                          | ✅                 | ❌                  | ❌            | ❌                             | ❌         | ❌           |
| Update offline organisation directly                        | ✅                 | ❌                  | ❌            | ❌                             | ❌         | ❌           |
| Set prices and custom packages (Price Config)               | ✅                 | ❌                  | ❌            | ❌                             | ❌         | ❌           |

¹ Unless the person is the organisation's named Admin or Deputy Admin.
² Only for yearly subscriptions. Assigning from the organisation's balance needs _Organisation allocates tokens and capacity to units_. Buying at unit level by a Power User needs _Unit has additional purchase permission_.

---

## 5. Flow

```
Choose package → Pay (online) or receive invoice → Active → Update (add more) → Reminders → Renew
```

- **Choose.** Pick the number of full-time users, the period and any extras. The estimated bill shows the price, VAT and total.
- **Pay.** Online: the customer is sent to the payment page and returned. If payment fails, a failure result is shown. By invoice: RIQS creates an invoice, and the RiQS Administrator later marks it paid.
- **Active.** The organisation and its units can use what was bought. Billing details show the current package, billing period, expiry date, billing contact, payment method and billing history (invoices).
- **Update.** During the period, users, storage, tokens or signatures can be added. The customer pays only for the rest of the period.
- **Reminders.** For yearly subscriptions RIQS sends reminders 90, 60, 30 and 15 days before expiry. For shorter periods, 14 days before.
- **Renew.** Renewal starts the next period. Any credit is applied to the next cycle.

**Invoice statuses** (by-invoice customers): Not paid → Paid, or Trial Period. Only the RiQS Administrator changes them.

---

## 6. Rules

### 6.1 Users

- **Minimum 5** full-time users and **maximum 500** per organisation in the app.
- Online customers with **more than 200 users** are asked to contact RIQS.
- Only **active** users count. Inactive users do not use up a place. When a unit is full, new users stay inactive.

### 6.2 Storage and tokens

- **Included storage:** 0.5 GB per full-time user (5 users = 2.5 GB).
- **Minimum token purchase:** 5 million tokens.
- **Limits are enforced:** when storage is used up, uploads to RiQS-Pedia are blocked; when tokens run out, translations stop.
- Admins get alerts when storage or tokens run low.

### 6.3 Who sees billing

- The **Organisation Admin and Deputy Admin** always can.
- **RiQS Administrators, Group Administrators and Administrators** can too.
- An organisation needs **both an Admin and a Deputy Admin** before it can be updated or renewed.

### 6.4 Units

- Unit updates are only possible for **yearly** subscriptions.
- RiQS Administrators, Group Administrators and Administrators buy and assign storage and tokens for units.
- Power Users do this only when an admin has released it (_Unit has additional purchase permission_).
- A unit on the **regular** version can switch to **audit-safe** later if needed.

### 6.5 Offline and online organisations

- **Offline (by invoice):** the RiQS Administrator can update users and tokens directly.
- **Online:** the organisation's admins update through online payment.

### 6.6 Notices and notifications

- **Renewal reminders** before expiry (see §5).
- **Email** is sent when an extra purchase is made at organisation or unit level.
- **Notice period:** 90 days before renewal (feature list).

### 6.7 Planned, not live

- **Billing groups** (Administrators may only buy categories the organisation allows) are built but not switched on.

---

## 7. Who can do what

Summary in §4. The detailed rules for each action are in §6.

---

## 8. Open questions (for the Product Owner)

1. **Prices.** The feature list names CHF 9 per 0.5 GB per month for storage and CHF 4 per 1 million tokens. Prices now come from Price Config. Are these numbers still valid, or should they be removed from the wiki?
2. **Number of reminders.** The feature list says three reminder emails before renewal. The system plans four for yearly subscriptions (90, 60, 30, 15 days) and one for shorter ones (14 days). Which is right?
3. **Low balance alerts.** At what level of storage or tokens are alerts sent, and to whom? Not found in the app.
4. **Billing groups and purchase permissions.** A newer model, where Administrators may only buy allowed categories, is built but switched off. When will it go live, and does it replace "additional purchase permission"?
5. **Online signup in the new app.** The online signup pages (choose package, pay, create organisation and admins) exist only in the previous app version. Will they move to the new app?
6. **Admin and Deputy Admin for invoice customers.** For online signup they are entered at signup. How are they set for organisations created by the RiQS Administrator?
7. **Maximum users.** The app allows up to 500 users per organisation; the pricing table has steps up to 3,000. What is the real maximum?

---

## 9. Connected modules

| Module                    | Relation                                                                     |
| ------------------------- | ---------------------------------------------------------------------------- |
| **Organisation & units**  | The subscription belongs to the organisation; units receive a share.         |
| **Users**                 | The number of authorised users limits how many users can be active.          |
| **RiQS-Pedia (DMS)**      | Uses storage.                                                                |
| **AI features**           | Translation uses translation tokens; equipment manual AI uses manual tokens. |
| **Interactive documents** | Uses e-signatures.                                                           |
