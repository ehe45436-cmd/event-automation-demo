import fs from "node:fs";

const events = JSON.parse(
  fs.readFileSync("events.json", "utf8")
);

const today = new Date();
today.setHours(0, 0, 0, 0);

const next90Days = new Date(today);
next90Days.setDate(today.getDate() + 90);

const seenIds = new Set();
const duplicates = [];
const validEvents = [];

for (const event of events) {
  if (!event.id || !event.title || !event.date || !event.category || !event.status) {
    console.log(`Invalid event record: ${event.id ?? "Unknown ID"}`);
    continue;
  }

  if (seenIds.has(event.id)) {
    duplicates.push(event.id);
    continue;
  }

  seenIds.add(event.id);

  const eventDate = new Date(`${event.date}T00:00:00`);

  if (Number.isNaN(eventDate.getTime())) {
    console.log(`Invalid date: ${event.id}`);
    continue;
  }

  if (eventDate >= today && eventDate <= next90Days) {
    validEvents.push(event);
  }
}

const categoryCounts = {};

for (const event of validEvents) {
  categoryCounts[event.category] =
    (categoryCounts[event.category] || 0) + 1;
}

const report = {
  generatedAt: new Date().toISOString(),
  totalRecords: events.length,
  upcomingEvents: validEvents.length,
  duplicateIds: duplicates,
  categoryCounts,
  events: validEvents
};

fs.writeFileSync(
  "event-report.json",
  JSON.stringify(report, null, 2)
);

console.log("Event synchronization completed.");
console.log(`Total records: ${events.length}`);
console.log(`Upcoming events: ${validEvents.length}`);
console.log(`Duplicate IDs: ${duplicates.length}`);
console.log("Category summary:", categoryCounts);

if (process.env.GITHUB_STEP_SUMMARY) {
  const summary = [
    "# Event Synchronization Report",
    `- Total records: ${events.length}`,
    `- Upcoming events: ${validEvents.length}`,
    `- Duplicate IDs: ${duplicates.length}`,
    "",
    "## Events by category",
    ...Object.entries(categoryCounts).map(
      ([category, count]) => `- ${category}: ${count}`
    )
  ].join("\n");

  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}
