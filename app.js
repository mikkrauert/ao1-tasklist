const STORAGE_KEY = 'ao1_task_tracker_state_v1';
const NOTE_MAX_LENGTH = 300;

const CHECKLIST = [
  {
    section: 'Taotleja ja projekti raam',
    tasks: [
      'EMTAK tegevusala: 62101 Programmeerimine',
      'Otsustada, kas taotleja on olemasolev ettevõte või uus juriidiline keha',
      'Kontrollida, et taotleja on selgelt SaaS/digitoote arendaja, mitte rendiettevõte',
      'Kontrollida VKE tingimustele vastavus',
      'Kontrollida VTA / vähese tähtsusega abi jääk',
      'Kinnitada omafinantseeringu valmisolek: 15 000 € + KM rahavoog',
      'Määrata projektijuht',
      'Määrata tehniline vastutaja',
    ],
  },
  {
    section: 'EIS eelkontroll',
    tasks: [
      'Koostada 1–2 lk EIS eelkontrolli memo',
      'Kirjeldada projekt AI tehnoloogilise prototüübina',
      'Välistada sõnastusest rendiveeb, e-pood ja konkreetne rendiäri',
      'Siduda projekt TAIE fookusvaldkonnaga “Digilahendused igas eluvaldkonnas”',
      'Saata EIS konsultandile eelkontrolli küsimus',
      'Küsida, kas projekt sobib arendusosaku alla',
      'Küsida, kas vaja kaks võrreldavat hinnapakkumist',
      'Dokumenteerida EIS vastus',
    ],
  },
  {
    section: 'AO1 sisu lukustamine',
    tasks: [
      'Kinnitada projekti nimi: Loopstock AI Catalog Foundation',
      'Kirjutada probleemipüstitus',
      'Kirjutada tehnoloogiline küsimus',
      'Kinnitada AO1 tulemid',
      'Kinnitada AO1 mõõdikud',
      'Kinnitada, et projekt ei sisalda rendiveebi/e-poe/rutiinse tarkvara arendust',
    ],
  },
  {
    section: 'Lähteülesanne teenusepakkujale',
    tasks: [
      'Koostada lähteülesande mustand',
      'Lisada tööpakett TP1: AI mudelite ja keeletoetuse testimine',
      'Lisada tööpakett TP2: AI arhitektuur ja structured output skeemid',
      'Lisada tööpakett TP3: veebikataloogi crawler/import prototüüp',
      'Lisada tööpakett TP4: CSV/XLSX import ja veerumapping',
      'Lisada tööpakett TP5: AI normaliseerimine, kategooriad, duplikaadid',
      'Lisada tööpakett TP6: Multilingual Catalog Assistant',
      'Lisada tööpakett TP7: AI suggestion / approval layer',
      'Lisada tööpakett TP8: testimine, mõõdikud, dokumentatsioon, demo',
      'Lisada eelarveraam: 50 000 € ilma KM-ta',
      'Lisada nõuded IP üleandmisele',
      'Lisada nõuded teenusepakkuja CV-dele',
    ],
  },
  {
    section: 'Teenusepakkujad',
    tasks: [
      'Koostada 2–3 pakkuja longlist',
      'Kontrollida pakkujate EMTAK/NACE sobivus',
      'Kontrollida, et pakkuja IT tegevusala müügitulu on üle 50 000 €',
      'Kontrollida AI/LLM kompetents',
      'Kontrollida crawling/scraping kompetents',
      'Kontrollida seotud isikute riski puudumine',
    ],
  },
  {
    section: 'Hinnapakkumised',
    tasks: [
      'Saata lähteülesanne pakkujale 1',
      'Saata lähteülesanne pakkujale 2',
      'Vajadusel saata lähteülesanne pakkujale 3',
      'Teha täpsustuskõne pakkujaga 1',
      'Teha täpsustuskõne pakkujaga 2',
      'Saada hinnapakkumine 1',
      'Saada hinnapakkumine 2',
      'Kontrollida, et pakkumised on võrreldavad',
      'Kontrollida, et pakkumised sisaldavad tööpakette, tunde, hinda, ajakava ja CV-sid',
    ],
  },
  {
    section: 'Pakkumiste analüüs',
    tasks: [
      'Koostada pakkumiste võrdlustabel',
      'Valida eelistatud pakkuja',
      'Kui ei valita odavaimat, koostada põhjendus',
      'Kontrollida teenusepakkuja formaalne sobivus',
      'Kontrollida IP tingimused',
      'Salvestada valikuotsus',
    ],
  },
  {
    section: 'Projektiplaan',
    tasks: [
      'Kirjutada ettevõtte kirjeldus',
      'Kirjutada projekti eesmärk',
      'Kirjutada probleemipüstitus',
      'Kirjutada state-of-the-art / konkurentsiosa',
      'Kirjutada TAIE seos',
      'Kirjutada tegevuskava',
      'Kirjutada eelarveosa',
      'Kirjutada meeskonna osa',
      'Kirjutada riskianalüüs',
      'Kirjutada Eesti 2035 / horisontaalsed põhimõtted',
      'Kirjutada jätkutegevused',
    ],
  },
  {
    section: 'Lisadokumendid',
    tasks: [
      'Bilanss viimase kvartali seisuga',
      'Kasumiaruanne viimase kvartali seisuga',
      'Viimane majandusaasta aruanne korras',
      'Omafinantseeringu allika kirjeldus',
      'Taotleja projektijuhi CV',
      'Taotleja tehnilise vastutaja CV',
      'Teenusepakkuja CV-d',
      'Hinnapakkumine 1',
      'Hinnapakkumine 2',
      'Pakkumiste võrdlustabel',
      'Valiku põhjendus',
      'Lähteülesanne',
      'Projektiplaan',
      'Vajadusel volikiri',
      'Vajadusel kontserni skeem',
    ],
  },
  {
    section: 'E-toetuse taotlus',
    tasks: [
      'Avada taotlus e-toetuse keskkonnas',
      'Sisestada taotleja andmed',
      'Sisestada projekti andmed',
      'Sisestada eelarve',
      'Lisada projektiplaan',
      'Lisada lähteülesanne',
      'Lisada hinnapakkumised',
      'Lisada võrdlustabel ja valiku põhjendus',
      'Lisada CV-d',
      'Lisada finantsdokumendid',
      'Teha lõppkontroll',
      'Esitada taotlus',
      'Salvestada esitamise kinnitus',
    ],
  },
  {
    section: 'Pärast esitamist',
    tasks: [
      'Jälgida EIS teavitusi',
      'Vastata täpsustustele',
      'Vajadusel parandada dokumente',
      'Rahuldamise korral lugeda otsus läbi',
      'Sõlmida teenusepakkujaga leping',
      'Avada raamatupidamises projektikood/kulukonto',
      'Käivitada AO1 projekt',
    ],
  },
  {
    section: 'Viimane kontroll enne esitamist',
    tasks: [
      'Projekt ei kõla nagu rendiveeb või e-pood',
      'Projekt ei maini konkreetset rendiäri',
      'Projekt ei rahasta juba tehtud töid',
      'Projekt ei ole rutiinne tarkvaraarendus',
      'Projekt ei ole disainiprojekt',
      'Projekt ei ole ärimudeli nõustamine',
      'Projekt ei ole turu-uuring',
      'Projekt panustab TAIE digilahenduste fookusvaldkonda',
      'Projektil on mõõdetavad tehnilised tulemused',
      'Teenusepakkuja on sobiv',
      'Pakkumised on võrreldavad',
      'Omafinantseering on olemas',
      'Tegevustega ei ole alustatud enne taotluse esitamist',
    ],
  },
];

const normalizedChecklist = CHECKLIST.map((section, sectionIndex) => ({
  ...section,
  sectionId: `s${sectionIndex}`,
  tasks: section.tasks.map((text, taskIndex) => ({
    id: `${sectionIndex}-${taskIndex}`,
    text,
  })),
}));

const flatTasks = normalizedChecklist.flatMap((section) => section.tasks);

const defaultState = Object.fromEntries(
  flatTasks.map((task) => [task.id, { done: task.text === 'EMTAK tegevusala: 62101 Programmeerimine', note: '' }]),
);

let state = loadState();
let activeFilter = 'all';

const checklistEl = document.getElementById('checklist');
const template = document.getElementById('task-template');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return sanitizeState(JSON.parse(raw));
  } catch {
    return structuredClone(defaultState);
  }
}

function sanitizeState(input) {
  const clean = structuredClone(defaultState);
  if (!input || typeof input !== 'object') return clean;

  for (const [id, value] of Object.entries(input)) {
    if (!Object.hasOwn(clean, id) || !value || typeof value !== 'object') continue;
    clean[id] = {
      done: Boolean(value.done),
      note: String(value.note ?? '').slice(0, NOTE_MAX_LENGTH),
    };
  }

  return clean;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  checklistEl.innerHTML = '';
  let visibleCount = 0;

  for (const section of normalizedChecklist) {
    const card = document.createElement('section');
    card.className = 'section-card';

    const heading = document.createElement('h2');
    heading.textContent = section.section;
    card.appendChild(heading);

    const list = document.createElement('div');
    list.className = 'section-list';

    for (const task of section.tasks) {
      const taskState = state[task.id];
      const show =
        activeFilter === 'all' ||
        (activeFilter === 'open' && !taskState.done) ||
        (activeFilter === 'done' && taskState.done);
      if (!show) continue;
      visibleCount += 1;

      const clone = template.content.cloneNode(true);
      const item = clone.querySelector('.task-item');
      const checkbox = clone.querySelector('.task-checkbox');
      const text = clone.querySelector('.task-text');
      const note = clone.querySelector('.task-note');
      const noteLabel = clone.querySelector('.note-title');

      const checkboxId = `check-${task.id}`;
      const noteId = `note-${task.id}`;

      checkbox.id = checkboxId;
      checkbox.checked = taskState.done;
      checkbox.setAttribute('aria-describedby', noteId);

      text.textContent = task.text;
      text.id = `task-text-${task.id}`;
      note.value = taskState.note;
      note.id = noteId;
      note.setAttribute('aria-labelledby', `label-${task.id}`);
      noteLabel.id = `label-${task.id}`;

      if (taskState.done) item.classList.add('done');

      checkbox.addEventListener('change', () => {
        state[task.id].done = checkbox.checked;
        saveState();
        render();
      });

      note.addEventListener('input', () => {
        state[task.id].note = note.value.slice(0, NOTE_MAX_LENGTH);
        saveState();
      });

      list.appendChild(clone);
    }

    if (list.childElementCount > 0) {
      card.appendChild(list);
      checklistEl.appendChild(card);
    }
  }

  renderEmptyState(visibleCount === 0);
  updateProgress();
}

function renderEmptyState(show) {
  const existing = document.getElementById('empty-message');
  if (!show && existing) {
    existing.remove();
    return;
  }
  if (!show || existing) return;

  const p = document.createElement('p');
  p.id = 'empty-message';
  p.className = 'empty-message';
  p.textContent = 'Valitud filtri jaoks ülesandeid ei leitud.';
  checklistEl.appendChild(p);
}

function updateProgress() {
  const all = Object.values(state);
  const done = all.filter((task) => task.done).length;
  const total = all.length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  document.getElementById('progress-percent').textContent = `${percent}%`;
  document.getElementById('progress-count').textContent = `${done}/${total} tehtud`;
}

for (const btn of document.querySelectorAll('.btn-filter')) {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    for (const toggleBtn of document.querySelectorAll('.btn-filter')) {
      toggleBtn.classList.toggle('active', toggleBtn === btn);
    }
    render();
  });
}

document.getElementById('export-btn').addEventListener('click', () => {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'ao1-tasklist-state.json';
  link.click();
  URL.revokeObjectURL(link.href);
});

document.getElementById('import-input').addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const imported = parsed && typeof parsed === 'object' && 'state' in parsed ? parsed.state : parsed;

    state = sanitizeState(imported);
    saveState();
    render();
    alert('Andmed imporditud.');
  } catch {
    alert('JSON import ebaõnnestus. Kontrolli faili sisu.');
  } finally {
    event.target.value = '';
  }
});

document.getElementById('reset-btn').addEventListener('click', () => {
  const confirmed = confirm('Kas oled kindel, et soovid kõik olekud lähtestada?');
  if (!confirmed) return;

  state = structuredClone(defaultState);
  saveState();
  render();
});

render();
