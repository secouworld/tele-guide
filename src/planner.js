(function (root, factory) {
  const planner = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = planner;
  } else {
    root.TVPlanner = planner;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  function normalizeEntry(entry) {
    const normalized = {
      date: String(entry.date || "").trim(),
      start: String(entry.start || "").trim(),
      end: String(entry.end || "").trim(),
      channel: String(entry.channel || "").trim(),
      title: String(entry.title || "").trim(),
    };

    const date = new Date(`${normalized.date}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(normalized.date) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== normalized.date
    ) {
      throw new Error("Indiquez une date valide.");
    }
    const validTime = (time) => {
      if (!/^\d{2}:\d{2}$/.test(time)) return false;
      const [hours, minutes] = time.split(":").map(Number);
      return hours <= 23 && minutes <= 59;
    };
    if (!validTime(normalized.start) || !validTime(normalized.end)) {
      throw new Error("Indiquez une heure de début et de fin valide.");
    }
    if (normalized.end <= normalized.start) {
      throw new Error("La fin doit être après le début, le même jour.");
    }
    if (!normalized.channel || !normalized.title) {
      throw new Error("La chaîne et le titre sont obligatoires.");
    }

    return normalized;
  }

  function sortEntries(entries) {
    return [...entries].sort((a, b) =>
      `${a.date}T${a.start}`.localeCompare(`${b.date}T${b.start}`),
    );
  }

  function safeCsvValue(value) {
    const text = String(value ?? "");
    const safeText = /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function toCsv(entries) {
    const rows = [
      ["Date", "Début", "Fin", "Chaîne", "Programme"],
      ...sortEntries(entries).map((entry) => [
        entry.date,
        entry.start,
        entry.end,
        entry.channel,
        entry.title,
      ]),
    ];
    return `\uFEFF${rows.map((row) => row.map(safeCsvValue).join(",")).join("\r\n")}\r\n`;
  }

  return { normalizeEntry, sortEntries, toCsv };
});
