"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeEntry, sortEntries, toCsv } = require("../src/planner.js");

test("validates and trims a manually entered programme", () => {
  assert.deepEqual(
    normalizeEntry({
      date: "2026-12-18",
      start: "20:00",
      end: "21:30",
      channel: "  Canal Exemple ",
      title: "  Emission test ",
    }),
    {
      date: "2026-12-18",
      start: "20:00",
      end: "21:30",
      channel: "Canal Exemple",
      title: "Emission test",
    },
  );
});

test("rejects missing labels and invalid or overnight time ranges", () => {
  assert.throws(
    () => normalizeEntry({ date: "2026-12-18", start: "22:00", end: "21:00", channel: "A", title: "B" }),
    /après le début/,
  );
  assert.throws(
    () => normalizeEntry({ date: "2026-12-18", start: "20:00", end: "21:00", channel: "", title: "B" }),
    /obligatoires/,
  );
  assert.throws(
    () => normalizeEntry({ date: "2026-02-30", start: "20:00", end: "21:00", channel: "A", title: "B" }),
    /date valide/,
  );
  assert.throws(
    () => normalizeEntry({ date: "2026-12-18", start: "25:00", end: "26:00", channel: "A", title: "B" }),
    /heure .* valide/,
  );
});

test("sorts entries by date and start time without mutating the input", () => {
  const entries = [
    { date: "2026-12-19", start: "09:00" },
    { date: "2026-12-18", start: "21:00" },
    { date: "2026-12-18", start: "19:00" },
  ];
  assert.deepEqual(sortEntries(entries).map((entry) => entry.start), ["19:00", "21:00", "09:00"]);
  assert.equal(entries[0].date, "2026-12-19");
});

test("exports quoted UTF-8 CSV and neutralizes spreadsheet formulas", () => {
  const csv = toCsv([
    { date: "2026-12-18", start: "20:00", end: "21:00", channel: "Canal, 1", title: '=HYPERLINK("x","y")' },
  ]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"Canal, 1"/);
  assert.match(csv, /"'=HYPERLINK\(""x"",""y""\)"/);
});
