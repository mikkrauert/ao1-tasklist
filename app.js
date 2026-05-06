const STORAGE_KEY = "loopstock_ao1_tasklist_v1";

const defaultSections = [
  {
    title: "1. Taotleja ja projekti raam",
    tasks: [
      "EMTAK tegevusala: 62101 Programmeerimine",
      "Otsustada, kas taotleja on olemasolev ettevõte või uus juriidiline keha",
      "Kontrollida, et taotleja on selgelt SaaS/digitoote arendaja, mitte rendiettevõte",
      "Kontrollida VKE tingimustele vastavus",
      "Kontrollida VTA / vähese tähtsusega abi jääk",
      "Kinnitada omafinantseeringu valmisolek: 15 000 € + KM rahavoog",
      "Määrata projektijuht",
      "Määrata tehniline vastutaja"
    ]
  },
  {
    title: "2. EIS eelkontroll",
    tasks: [
      "Koostada 1–2 lk EIS eelkontrolli memo",
      "Kirjeldada projekt AI tehnoloogilise prototüübina",
      "Välistada sõnastusest rendiveeb, e-pood ja konkreetne rendiäri",
      "Siduda projekt TAIE fookusvaldkonnaga “Digilahendused igas eluvaldkonnas”",
      "Saata EIS konsultandile eelkontrolli küsimus",
      "Küsida, kas projekt sobib arendusosaku alla",
      "Küsida, kas vaja kaks võrreldavat hinnapakkumist",
      "Dokumenteerida EIS vastus"
    ]
  },
  {
    title: "3. AO1 sisu lukustamine",
    tasks: [
      "Kinnitada projekti nimi: Loopstock AI Catalog Foundation",
      "Kirjutada probleemipüstitus",
      "Kirjutada tehnoloogiline küsimus",
      "Kinnitada AO1 tulemid",
      "Kinnitada AO1 mõõdikud",
      "Kinnitada, et projekt ei sisalda rendiveebi/e-poe/rutiinse tarkvara arendust"
    ]
  },
  {
    title: "4. Lähteülesanne teenusepakkujale",
    tasks: [
      "Koostada lähteülesande mustand",
      "Lisada tööpakett TP1: AI mudelite ja keeletoetuse testimine",
      "Lisada tööpakett TP2: AI arhitektuur ja structured output skeemid",
      "Lisada tööpakett TP3: veebikataloogi crawler/import prototüüp",
      "Lisada tööpakett TP4: CSV/XLSX import ja veerumapping",
      "Lisada tööpakett TP5: AI normaliseerimine, kategooriad, duplikaadid",
      "Lisada tööpakett TP6: Multilingual Catalog Assistant",
      "Lisada tööpakett TP7: AI suggestion / approval layer",
      "Lisada tööpakett TP8: testimine, mõõdikud, dokumentatsioon, demo",
      "Lisada eelarveraam: 50 000 € ilma KM-ta",
      "Lisada nõuded IP üleandmisele",
      "Lisada nõuded teenusepakkuja CV-dele"
    ]
  },
  {
    title: "5. Teenusepakkujad",
    tasks: [
      "Koostada 2–3 pakkuja longlist",
      "Kontrollida pakkujate EMTAK/NACE sobivus",
      "Kontrollida, et pakkuja IT tegevusala müügitulu on üle 50 000 €",
      "Kontrollida AI/LLM kompetents",
      "Kontrollida crawling/scraping kompetents",
      "Kontrollida seotud isikute riski puudumine"
    ]
  },
  {
    title: "6. Hinnapakkumised",
    tasks: [
      "Saata lähteülesanne pakkujale 1",
      "Saata lähteülesanne pakkujale 2",
      "Vajadusel saata lähteülesanne pakkujale 3",
      "Teha täpsustuskõne pakkujaga 1",
      "Teha täpsustuskõne pakkujaga 2",
      "Saada hinnapakkumine 1",
      "Saada hinnapakkumine 2",
      "Kontrollida, et pakkumised on võrreldavad",
      "Kontrollida, et pakkumised sisaldavad tööpakette, tunde, hinda, ajakava ja CV-sid"
    ]
  },
  {
    title: "7. Pakkumiste analüüs",
    tasks: [
      "Koostada pakkumiste võrdlustabel",
      "Valida eelistatud pakkuja",
      "Kui ei valita odavaimat, koostada põhjendus",
      "Kontrollida teenusepakkuja formaalne sobivus",
      "Kontrollida IP tingimused",
      "Salvestada valikuotsus"
    ]
  },
  {
    title: "8. Projektiplaan",
    tasks: [
      "Kirjutada ettevõtte kirjeldus",
      "Kirjutada projekti eesmärk",
      "Kirjutada probleemipüstitus",
      "Kirjutada state-of-the-art / konkurentsiosa",
      "Kirjutada TAIE seos",
      "Kirjutada tegevuskava",
      "Kirjutada eelarveosa",
      "Kirjutada meeskonna osa",
      "Kirjutada riskianalüüs",
      "Kirjutada Eesti 2035 / horisontaalsed põhimõtted",
      "Kirjutada jätkutegevused"
    ]
  },
  {
    title: "9. Lisadokumendid",
    tasks: [
      "Bilanss viimase kvartali seisuga",
      "Kasumiaruanne viimase kvartali seisuga",
      "Viimane majandusaasta aruanne korras",
      "Omafinantseeringu allika kirjeldus",
      "Taotleja projektijuhi CV",
      "Taotleja tehnilise vastutaja CV",
      "Teenusepakkuja CV-d",
      "Hinnapakkumine 1",
      "Hinnapakkumine 2",
      "Pakkumiste võrdlustabel",
      "Valiku põhjendus",
      "Lähteülesanne",
      "Projektiplaan",
      "Vajadusel volikiri",
      "Vajadusel kontserni skeem"
    ]
  },
  {
    title: "10. E-toetuse taotlus",
    tasks: [
      "Avada taotlus e-toetuse keskkonnas",
      "Sisestada taotleja andmed",
      "Sisestada projekti andmed",
      "Sisestada eelarve",
      "Lisada projektiplaan",
      "Lisada lähteülesanne",
      "Lisada hinnapakkumised",
      "Lisada võrdlustabel ja valiku põhjendus",
      "Lisada CV-d",
      "Lisada finantsdokumendid",
      "Teha lõppkontroll",
      "Esitada taotlus",
      "Salvestada esitamise kinnitus"
    ]
  },
  {
    title: "11. Pärast esitamist",
    tasks: [
      "Jälgida EIS teavitusi",
      "Vastata täpsustustele",
      "Vajadusel parandada dokumente",
      "Rahuldamise korral lugeda otsus läbi",
      "Sõlmida teenusepakkujaga leping",
      "Avada raamatupidamises projektikood/kulukonto",
      "Käivitada AO1 projekt"
    ]
  },
  {
    title: "12. Viimane kontroll enne esitamist",
    tasks: [
      "Projekt ei kõla nagu rendiveeb või e-pood",
      "Projekt ei maini konkreetset rendiäri",
      "Projekt ei rahasta juba tehtud töid",
      "Projekt ei ole rutiinne tarkvaraarendus",
      "Projekt ei ole disainiprojekt",
      "Projekt ei ole ärimudeli nõustamine",
      "Projekt ei ole turu-uuring",
      "Projekt panustab TAIE digilahenduste fookusvaldkonda",
      "Projektil on mõõdetavad tehnilised tulemused",
      "Teenusepakkuja on sobiv",
      "Pakkumised on võrreldavad",
      "Omafinantseering on olemas",
      "Tegevustega ei ole alustatud enne taotluse esitamist"
    ]
  }
];

let state = loadState();
let currentFilter = "all";

function makeInitialState() {
  return defaultSections.map((section, sectionIndex) => ({
    id: `s${sectionIndex + 1}`,
    title: section.title,
    collapsed: false,
    tasks: section.tasks.map((text, taskIndex) => ({
      id: `s${sectionIndex + 1}t${taskIndex + 1}`,
      text,
      done: text === "EMTAK tegevusala: 62101 Programmeerimine",
      note: ""
    }))
  }));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeInitialState();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : makeInitialState();
  } catch {
    return makeInitialState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function allTasks() {
  return state.flatMap((section) => section.tasks);
}

function updateProgress() {
  const tasks = allTasks();
  const done = tasks.filter((task) => task.done).length;
  const total = tasks.length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressCount").textContent = `${done} / ${total} tehtud`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

function isVisible(task) {
  if (currentFilter === "done") return task.done;
  if (currentFilter === "open") return !task.done;
  return true;
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";

  state.forEach((section) => {
    const visibleTasks = section.tasks.filter(isVisible);
    if (currentFilter !== "all" && visibleTasks.length === 0) return;

    const doneCount = section.tasks.filter((task) => task.done).length;
    const sectionEl = document.createElement("section");
    sectionEl.className = "section";

    const header = document.createElement("button");
    header.className = "section-header";
    header.type = "button";
    header.innerHTML = `<h2>${escapeHtml(section.title)}</h2><span class="section-meta">${doneCount} / ${section.tasks.length} tehtud ${section.collapsed ? "▸" : "▾"}</span>`;
    header.addEventListener("click", () => {
      section.collapsed = !section.collapsed;
      saveState();
      render();
    });
    sectionEl.appendChild(header);

    if (!section.collapsed) {
      const tasksEl = document.createElement("div");
      tasksEl.className = "tasks";

      if (visibleTasks.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = "Selles filtris pole ülesandeid.";
        tasksEl.appendChild(empty);
      }

      visibleTasks.forEach((task) => {
        const taskEl = document.createElement("div");
        taskEl.className = "task";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "check";
        checkbox.checked = task.done;
        checkbox.setAttribute("aria-label", task.text);
        checkbox.addEventListener("change", () => {
          task.done = checkbox.checked;
          saveState();
          render();
        });

        const content = document.createElement("div");
        const title = document.createElement("div");
        title.className = `task-title${task.done ? " done" : ""}`;
        title.textContent = task.text;

        const note = document.createElement("textarea");
        note.className = "note";
        note.placeholder = "Märkus / täpsustus...";
        note.value = task.note || "";
        note.addEventListener("input", (event) => {
          task.note = event.target.value;
          saveState();
        });

        content.appendChild(title);
        content.appendChild(note);
        taskEl.appendChild(checkbox);
        taskEl.appendChild(content);
        tasksEl.appendChild(taskEl);
      });

      sectionEl.appendChild(tasksEl);
    }

    app.appendChild(sectionEl);
  });

  updateProgress();
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  render();
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ao1-tasklist-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed)) throw new Error("Invalid format");
      state = parsed;
      saveState();
      render();
      alert("Import tehtud.");
    } catch {
      alert("Import ebaõnnestus. Kontrolli JSON faili formaati.");
    }
  };
  reader.readAsText(file);
}

function resetState() {
  if (!confirm("Kas oled kindel? See kustutab kõik linnukesed ja märkused selles brauseris.")) return;
  state = makeInitialState();
  saveState();
  render();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.getElementById("exportBtn").addEventListener("click", exportJson);
document.getElementById("resetBtn").addEventListener("click", resetState);
document.getElementById("importFile").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) importJson(file);
  event.target.value = "";
});

render();
