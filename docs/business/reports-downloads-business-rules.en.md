---
title: Reports & Downloads – Business Rules
module: reports-downloads
language: en
translation-of: reports-downloads-business-rules.bn.md
sources:
  - RIQS Knowledge Base – Reports & downloads (riqs-docs.selisecloud.com/reports-and-downloads, last reviewed 2026-10-26)
  - RIQS Knowledge Base – Downloads (riqs-docs.selisecloud.com/downloads, last reviewed 2026-10-27)
updated: 2026-11-28
---

# Reports & Downloads – Business Rules

This document holds only the business rules: what exists, who can do what, and what happens when.
It does not describe how screens look or where buttons are.

---

## 1. Purpose

Many RIQS pages have a download button: Monitoring, To-Dos, Training, Process Guide, Equipment, Risk Management, Users, RiQS-Pedia, Shift Plan and others. Big reports can take a while to build. So RIQS does not make the user wait on the page. It builds the file **in the background** and puts it in one central list: the **download centre**.

Think of it as a print queue. The user sends the job, carries on working, and picks up the result later.

---

## 2. Key terms

| Term                      | Meaning                                                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Download centre**       | The list on the Downloads page with all the reports the user requested.                                                           |
| **Report request**        | Clicking a download button in a module. RIQS then starts building the file.                                                       |
| **File name**             | The name of the report. Many modules let the user type a name when requesting it.                                                 |
| **Report classification** | The kind of report, for example "Task monitor report", "Training report" or "Risk details report".                                |
| **Report type**           | The file format: Word (docx), Excel (xlsx) or PDF.                                                                                |
| **Report template**       | A reusable layout for a document people fill in (cover page, sections, questions, signatures). Built in the Configurator. See §8. |

---

## 3. Roles

| Role                    | What they typically do here                                                       |
| ----------------------- | --------------------------------------------------------------------------------- |
| **RiQS Administrator**  | Sees the reports of all users in the selected organisation and unit, for support. |
| **Group Administrator** | Downloads the reports they requested.                                             |
| **Administrator**       | Downloads the reports they requested.                                             |
| **Power User**          | Downloads the reports they requested.                                             |
| **Management**          | Downloads the reports they requested.                                             |
| **Professional**        | Downloads the reports they requested, from the modules where they may download.   |

---

## 4. Permissions

✅ = allowed · ❌ = not allowed.

| Action                               | RiQS Admin | Group Admin | Admin | Power User | Management | Professional |
| ------------------------------------ | ---------- | ----------- | ----- | ---------- | ---------- | ------------ |
| Open the download centre             | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See own requested reports            | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| See reports requested by other users | ✅         | ❌          | ❌    | ❌         | ❌         | ❌           |
| Search and filter                    | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Download a completed report          | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |
| Delete a report from the list        | ✅         | ✅          | ✅    | ✅         | ✅         | ✅           |

**Note:** whether a user can _request_ a report depends on the rights of each module. See that module's business rules.

---

## 5. Flow

```
Request in a module → Pending → In progress → Complete (download)   or   Failed
```

1. The user clicks a download button in a module. Some modules ask for a file name or a format first.
2. A new row appears in the download centre with the status **Pending**.
3. RIQS builds the file. The status changes to **In progress**.
4. When the file is ready, the status changes to **Complete** and the download becomes active. If something goes wrong, the status is **Failed**.
5. The user can delete rows they no longer need.

The list shows these columns: **File name**, **Module**, **Report classification**, **Requested date**, **Generated by**, **Report type** and **Status**.

---

## 6. Rules

### 6.1 Access

- **Every role** can open the download centre, search and filter their reports, download them and delete them.
- **Each user sees only the reports they requested.**
- The **RiQS Administrator** can see all reports in the selected organisation and unit, for support.
- The list shows the reports of the **selected unit and organisation**.

### 6.2 Downloading

- Only **finished** reports can be downloaded. The download is disabled until the status is **Complete**.
- Formats: **Word (docx)**, **Excel (xlsx)** and **PDF**, depending on the module.

### 6.3 Dates

- The list opens with a **default date range**: the last 7 days, up to 6 days ahead. The user changes the dates to see older reports.

### 6.4 Filters

- Filter by start date and end date, module, report classification, generated by, report type and status.
- Each active filter is shown as a chip. A chip can be removed on its own, or all can be cleared.

### 6.5 Deleting

- Deleting removes the report **from the list**. It does not come back after reloading.

### 6.6 Modules that send reports here

- Monitoring and To-Dos
- Training, Process Guide and Forms
- Risk Management
- Equipment, including maintenance reports
- Incident Reports
- Units and users
- RiQS-Pedia (overview, approval view, documents, forms)
- Shift Plan (daily and weekly)

---

## 7. Who can do what

Summary table in §4. The detailed workbook rows are on the module pages.

Roles & Rights sheets that hold the detailed rules: "Roles & Rights 1: General" (Organisation, Unit and User, Day Planner, Workflow-Navi, Configurator, Survey, Monitor, Training, Guide, To-Dos and RiQS-Pedia) and "Roles & Rights 2: Reporting" (CIRS, Complaint, Ideas, Feedback, Faults and Hint).

---

## 8. Report templates (short)

A **report template** is a reusable layout for a document that people fill in on screen. RIQS then turns it into a PDF. The same template builder is used in three places:

| Used for                                     | Where it is built        | Special parts                                                      |
| -------------------------------------------- | ------------------------ | ------------------------------------------------------------------ |
| Equipment maintenance and validation reports | Configurator (Equipment) | Assigned unit, header and footer text, optional preparation report |
| Interactive documents                        | RiQS-Pedia               | Header and footer chosen from a list                               |
| Surveys                                      | Surveys                  | Organisation and unit, survey type, comments section               |

A template can have a cover page, a table of contents and sections. A section can hold text, images and tables, system data, questions, and signature or confirmation elements.

When a report is confirmed, the user may be asked to confirm with **two-factor authentication**. The finished report can be previewed and downloaded as a PDF. The details are in the pages of the modules that use the templates. See Configurator.

---

## 9. Open questions (for the Product Owner)

1. **Menu name.** The menu entry is "Downloads". The feature list and the help module call the page "Downloads" too. Which name should customers see? (Some documents use "Reports & downloads".)
2. **"Generated by" filter.** Normal users see only their own reports, so this filter helps only the RiQS Administrator. Should Administrators also see the reports of their team?
3. **Deleted files.** When a report is deleted from the list, is the file also removed from storage?

---

## 10. Connected modules

| Module                                                      | Relation                                                                                                                     |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Every module with a download button**                     | Feeds this list: Monitoring, Open Items, Training, Process Guide, Risk Management, Equipment, Users, RiQS-Pedia, Shift Plan. |
| **Configurator, Interactive documents, Equipment, Surveys** | Use report templates.                                                                                                        |
| **AI features**                                             | Remarks translated with AI also appear in downloaded reports, according to the feature list.                                 |
