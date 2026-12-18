"use strict";

const form = document.querySelector("#program-form");
const list = document.querySelector("#program-list");
const status = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
const programs = [];

function renderPrograms() {
  list.replaceChildren();
  const sorted = TVPlanner.sortEntries(programs);

  if (sorted.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Aucun programme ajouté. Saisissez votre propre grille.";
    list.append(empty);
    exportButton.disabled = true;
    return;
  }

  exportButton.disabled = false;
  sorted.forEach((program) => {
    const item = document.createElement("li");
    item.className = "program";

    const details = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = `${program.start}–${program.end} · ${program.title}`;
    const metadata = document.createElement("p");
    metadata.textContent = `${program.date} · ${program.channel}`;
    details.append(heading, metadata);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Retirer";
    remove.setAttribute("aria-label", `Retirer ${program.title}`);
    remove.addEventListener("click", () => {
      programs.splice(programs.indexOf(program), 1);
      status.textContent = "Programme retiré.";
      renderPrograms();
    });

    item.append(details, remove);
    list.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";
  const data = new FormData(form);

  try {
    programs.push(
      TVPlanner.normalizeEntry({
        date: data.get("date"),
        start: data.get("start"),
        end: data.get("end"),
        channel: data.get("channel"),
        title: data.get("title"),
      }),
    );
    form.reset();
    status.textContent = "Programme ajouté à la grille temporaire.";
    renderPrograms();
  } catch (error) {
    status.textContent = error.message;
  }
});

exportButton.addEventListener("click", () => {
  const csv = TVPlanner.toCsv(programs);
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "ma-grille-tv.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Export CSV préparé sur cet appareil.";
});

renderPrograms();
