# Scheduled Event Data Automation

An independent automation demo built with **Node.js and GitHub Actions** to validate, filter, and generate reports from event data automatically.

## Project Overview

This project demonstrates how event records can be processed through a scheduled GitHub Actions workflow without requiring manual execution.

It uses sample JSON event data to demonstrate data validation, duplicate ID detection, upcoming-event filtering, and automated reporting.

## Key Features

- **Scheduled Execution:** Automatically runs every Monday at 12:00 UTC.
- **Manual Execution:** Supports manual workflow triggering through GitHub Actions.
- **Data Validation:** Checks required fields in event records.
- **Duplicate Detection:** Identifies duplicate event IDs.
- **Date Filtering:** Filters events occurring within the next 90 days.
- **Category Reporting:** Generates event counts by category.
- **Automated Reports:** Creates a JSON report after each successful execution.
- **Artifact Storage:** Uploads the generated report to GitHub Actions for 7 days.

## Technologies Used

- Node.js 22
- JavaScript
- GitHub Actions
- JSON
- GitHub Actions Artifacts

## Project Structure

```text
event-automation-demo/
│
├── .github/
│   └── workflows/
│       └── event-sync.yml
│
├── events.json
├── event-sync.mjs
└── README.md
```

## How It Works

1. GitHub Actions starts the workflow manually or according to its weekly schedule.
2. The repository is checked out and Node.js is configured.
3. The script reads event records from `events.json`.
4. Required fields and event dates are validated.
5. Duplicate event IDs are detected.
6. Upcoming events within the next 90 days are filtered.
7. A category-wise summary is generated.
8. The automation creates `event-report.json`.
9. GitHub Actions uploads the report as an artifact.

## Sample Execution Results

| Metric | Result |
|---|---:|
| Total records | 10 |
| Upcoming events | 10 |
| Duplicate IDs | 0 |
| Community | 3 |
| Sports & Fitness | 2 |
| Family & Kids | 2 |
| Entertainment | 2 |
| Fundraiser | 1 |

*Results from a successful test execution.*

## How to Run

1. Clone or download this repository.
2. Ensure Node.js 22 or later is installed.
3. Run:

```bash
node event-sync.mjs
```

The script generates `event-report.json` in the repository directory.

Alternatively, open the repository's **Actions** tab and manually run the **Event Data Sync** workflow.

## Project Scope

This is an independent demonstration using fictional event records stored in a JSON file.

It demonstrates scheduled data processing and reporting. It does not currently connect to external event websites, APIs, databases, or a live CMS.

---

**Built as a portfolio demonstration of workflow automation, JavaScript data processing, and GitHub Actions.**
