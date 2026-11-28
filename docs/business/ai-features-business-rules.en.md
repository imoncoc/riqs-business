---
title: AI Features – Business Rules
module: ai-features
language: en
translation-of: ai-features-business-rules.bn.md
sources:
  - RIQS Knowledge Base – AI features (riqs-docs.selisecloud.com/ai-features, last reviewed 2026-10-26)
  - Roles & Rights workbook (where AI rows apply)
updated: 2026-11-28
---

# AI Features – Business Rules

This document holds only the business rules: what AI does in RIQS, who can use it, what it costs, and what limits apply.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

RIQS uses artificial intelligence (AI) for two things:

- **AI translation:** translating text that people wrote (tasks, answers, remarks) into each user's own language.
- **RiQS AI:** an assistant that answers questions about documents in RiQS-Pedia, and shows which documents the answer comes from.

Many RIQS customers have teams who speak different languages. A task written in German may be read by a colleague whose first language is Portuguese. AI translation lets that colleague read the text in their own language.

AI use costs the provider money, so it is measured in **tokens** (small pieces of text). Each organisation buys a token budget as part of its subscription.

There is no separate AI menu. AI appears as buttons inside other modules.

---

## 2. Status at a glance

| Feature                           | Where                                                                     | Status                                                             |
| --------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| AI translation (Translate button) | Monitoring, To-Dos, Training, Process Guide, Forms (Configurator) details | **Live**                                                           |
| RiQS AI chat for documents        | RiQS-Pedia (Ask AI button in the toolbar)                                 | **In progress**: built in the new web app, rollout to be confirmed |
| Ask RiQS AI about a device        | Equipment details (Ask RiQS AI button)                                    | **Planned**: the button is shown but does nothing yet              |
| Token budget and usage            | Organisation and unit subscription pages                                  | **Live**                                                           |

---

## 3. Key terms

| Term                | Meaning                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| **AI translation**  | Automatic translation of text written by people (tasks, answers, remarks) into the reader's language.  |
| **Native language** | The language set as "native language" in the user profile. Translation always goes into this language. |
| **RiQS AI**         | The AI assistant that answers questions about RiQS-Pedia documents.                                    |
| **Sources**         | The documents RiQS AI used for its answer. They are listed under the answer.                           |
| **Token**           | A unit used to measure AI use. Longer texts use more tokens.                                           |
| **Language tokens** | The token budget for AI translation. (Shown as _Translation Tokens_ on the subscription page.)         |
| **Manual tokens**   | The token budget shown on the subscription page for AI (see Open questions).                           |

---

## 4. Roles

| Role                    | What they typically do here                                     |
| ----------------------- | --------------------------------------------------------------- |
| **RiQS Administrator**  | Sets token budgets for offline customers; checks usage.         |
| **Group Administrator** | Uses translation and RiQS AI. Token rights: see Open questions. |
| **Administrator**       | Buys tokens and shares them between units; checks usage.        |
| **Power User**          | Buys extra tokens for the unit; checks the unit's usage.        |
| **Management**          | Uses translation and RiQS AI.                                   |
| **Professional**        | Uses translation and RiQS AI.                                   |

---

## 5. Permissions

✅ = allowed · ❌ = not allowed · _open question_ = not decided yet (see §10).

| Action                                            | RiQS Administrator | Group Administrator | Administrator     | Power User    | Management | Professional |
| ------------------------------------------------- | ------------------ | ------------------- | ----------------- | ------------- | ---------- | ------------ |
| Use Translate on content the user can open        | ✅                 | ✅                  | ✅                | ✅            | ✅         | ✅           |
| Use RiQS AI in RiQS-Pedia (in progress)           | open question      | ✅                  | ✅                | ✅            | ✅         | ✅           |
| See token balance and history of the organisation | ✅                 | open question       | ✅                | ❌            | ❌         | ❌           |
| See token balance and history of the own unit     | ✅                 | open question       | ✅                | ✅            | ❌         | ❌           |
| Buy extra tokens online                           | ❌                 | open question       | ✅ (organisation) | ✅ (own unit) | ❌         | ❌           |
| Set tokens for organisations licensed offline     | ✅                 | ❌                  | ❌                | ❌            | ❌         | ❌           |

Token rights follow the subscription rules. Check them against the subscription page (Subscription & billing).

---

## 6. How AI translation works

```
Open item → Translate → text shown in your language → Translate again → original text
```

- You open a task, To-Do, training, process guide or form that someone wrote in another language.
- You click **Translate**.
- RIQS checks that:
  - you have a **native language** in your profile,
  - the language is **supported**,
  - your unit has **tokens left**,
  - the **subscription is active**.
- The texts on the page are shown in your language. The button is highlighted while the translation is shown.
- Click **Translate** again to go back to the original text.

---

## 7. How RiQS AI works (in progress)

```
RiQS-Pedia → Ask AI → choose documents (optional) → ask → answer with sources
```

- In RiQS-Pedia, the user clicks the AI button in the toolbar. The RiQS AI panel opens.
- Optionally, the user limits the question to certain documents.
- The answer appears word by word.
- Under the answer, **Sources** shows which documents were used.
- Follow-up questions work in the same chat. When the panel closes, the next chat starts fresh.

---

## 8. Rules

### 8.1 Translation

- Translation goes into the **native language** only. If the profile has no native language, the user sees "User native language not found".
- **Supported languages:**
  - English, German, French, Italian, Spanish, Portuguese
  - Russian, Ukrainian, Serbian, Croatian, Albanian, Bulgarian
  - Turkish, Czech, Polish, Romanian, Hungarian
  - Tamil, Tagalog
- **Translations are not saved** into the item. The original text stays as written.
- A translation already made on the page is **reused without using new tokens**.

### 8.2 Tokens

- **No tokens, no translation.** When the budget is used up, the user sees "Token limit exceeded". When the subscription has expired, translation stops too.
- Budgets exist at **organisation and unit** level. The organisation buys tokens and can share them out to units.
- **Low-balance alerts:** the feature list says admins and Power Users get an alert when tokens run low.

### 8.3 RiQS AI

- **Confidentiality rule:** RiQS AI should only use documents the user is allowed to see (see Open questions).
- RiQS AI does **not keep chat history** after the panel is closed.
- Every question and answer is still **logged for usage counting**.

---

## 9. Connected modules

| Module                                                            | Relation                                                                         |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Monitoring, Open Items, Training, Process Guide, Configurator** | Show the Translate button.                                                       |
| **RiQS-Pedia**                                                    | The documents RiQS AI searches.                                                  |
| **Equipment**                                                     | Will get its own Ask RiQS AI button (planned).                                   |
| **Users**                                                         | The native language in the user profile decides the translation language.        |
| **Subscription & billing**                                        | Token budgets and purchases.                                                     |
| **Reports & downloads**                                           | Translated remarks appear in downloaded reports (according to the feature list). |

---

## 10. Open questions (for the Product Owner)

1. **Status of AI translation.** The product list marks AI translation as planned, but the Translate button is live in five modules. Please confirm it is released for customers.
2. **Status of RiQS AI.** RiQS AI is built in RiQS-Pedia. Is it released, and for which customers?
3. **What "Manual tokens" are.** The subscription page shows "Manual Tokens", and RiQS AI chat usage appears to be counted there. Is that the customer-facing name for AI assistant tokens?
4. **RiQS AI and rights.** The feature list says RiQS AI must only use documents the user may see. Please confirm this is enforced, including when no document is selected.
5. **Translation scope.** The feature list also mentions translating remarks in Users, Equipment and Risk Management. The current app shows Translate only in Monitoring, To-Dos, Training, Process Guide and Forms. Are the others still planned?
6. **Equipment AI.** What will Ask RiQS AI do on a device page (for example, answer questions from the device manual)? When is it planned?
7. **Group Administrator and tokens.** The subscription feature list names only the Administrator (organisation) and the Power User (unit). What may a Group Administrator see and buy?
8. **Who may use RiQS AI.** Can every role open it? Does the RiQS Administrator use the customer's tokens when testing?

---

Last reviewed: 2026-10-26
