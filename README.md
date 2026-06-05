# AO1 ülesannete jälgija

Staatiline GitHub Pages rakendus AO1 (EIS arendusosaku) ettevalmistuse kontrollnimekirja haldamiseks. Rakendus on mõeldud kiireks kasutamiseks ilma serverita: märgi ülesandeid tehtuks, lisa märkuseid ja jälgi edenemist.

## Funktsioonid

- Ülesanded on jaotatud sektsioonidesse.
- Iga ülesande saab märkida tehtuks / tagasi avada.
- Iga ülesande juurde saab lisada lühikese märkuse.
- Edenemise kokkuvõte: protsent + tehtud/kokku loendur.
- Filtrid: **Kõik**, **Avatud**, **Tehtud**.
- Olek salvestub brauseri `localStorage`-sse.
- Olekut saab eksportida JSON-failina.
- Olekut saab JSON-failist importida.
- Olekut saab lähtestada kinnitusega.

## Kohalik käivitamine

1. Ava projekti kaust.
2. Ava fail `index.html` otse brauseris (double click või *Open File*).

Build-sammu ega sõltuvusi ei ole. GitHub Pages juurkataloogi `index.html` laadib rakenduse failid `static/app.js` ja `static/styles.css`.

## GitHub Pages deploy

1. Pushi failid `main` harusse.
2. Ava GitHubis: **Settings → Pages**.
3. **Source**: *Deploy from branch*.
4. **Branch**: `main`.
5. **Folder**: `/ (root)`.
6. Salvesta. Mõne hetke pärast on rakendus avalik GitHub Pages URL-il.

## Andmete püsivus ja varundus

- Ülesannete olek ja märkused salvestatakse lokaalselt brauseri `localStorage` võtme alla.
- Soovitav on teha perioodiliselt varukoopia nupuga **Ekspordi JSON**.
- Taastamiseks kasuta **Impordi JSON**.

