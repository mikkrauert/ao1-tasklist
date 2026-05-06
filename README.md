# AO1 Tasklist

Staatiline GitHub Pages tööriist Loopstock AO1 arendusosaku ettevalmistuse jälgimiseks.

## Mida tööriist teeb?

- Kuvab AO1 ettevalmistuse checklisti 12 sektsioonina.
- Võimaldab ülesandeid tehtuks märkida.
- Võimaldab iga ülesande juurde märkuse lisada.
- Arvutab progressi protsendi ja tehtud/kokku loenduri.
- Filtrid: kõik, tegemata, tehtud.
- Ekspordib seisu JSON failina.
- Impordib varasema JSON seisu tagasi.
- Reset kustutab brauserisse salvestatud seisu.

## Kuidas lokaalselt kasutada?

Ava `index.html` brauseris.

Backend'i, andmebaasi, build step'i ega sõltuvusi ei ole.

## GitHub Pages deploy

1. Mine repo seadetes: `Settings → Pages`.
2. Source: `Deploy from branch`.
3. Branch: `main`.
4. Folder: `/root`.
5. Salvesta.

GitHub loob Pages lingi mõne hetke pärast.

## Andmete salvestamine

Tööriist salvestab linnukesed ja märkused sinu brauseri `localStorage`isse.

See tähendab:

- refreshi järel andmed säilivad;
- teises brauseris või seadmes neid automaatselt ei ole;
- varundamiseks kasuta `Ekspordi JSON`;
- teises seadmes jätkamiseks kasuta `Impordi JSON`.

## Projekti fookus

AO1 projekt on `Loopstock AI Catalog Foundation` — AI-põhine kataloogimigratsiooni ja tooteandmete struktureerimise prototüüp.

Projekt ei ole rendiäri, rendiveebi, e-poe ega konkreetse kliendikeskkonna arendus.
