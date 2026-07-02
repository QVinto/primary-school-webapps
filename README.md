# Primary School Webapps – Malá násobilka

Jednoduchá webová aplikácia na precvičenie malej násobilky. Aplikácia beží kompletne v prehliadači, bez backendu alebo build procesu.

## Funkcie

- Výber rozsahu čísel cez formulár priamo na stránke (polia **Od/Do**).
- Animovaný kruh s 12 číslami (1–12) na voľbu základného čísla.
- Náhodné rozloženie príkladov okolo kruhu s prevenciou vzostupného poradia a rotujúcou animáciou.
- Prepínanie zobrazenia výsledkov ako ďalší kruh bubliniek okolo násobku, s jemnou animáciou.
- Štýl vhodný pre deti (1.–4. ročník) aj dospelých, s hravými farbami a „sparkle“ pozadím.

## Použitie

1. Otvorte `index.html` v ľubovoľnom modernom prehliadači.
2. V paneli hore nastavte polia **Od / Do** a kliknite na **Nastav interval** (predvolene 0–12).
3. Kliknite na vybrané číslo vo vnútornom kruhu.
4. Použite tlačidlo **Generuj** na premiešanie príkladov.
5. Tlačidlom **Výsledky** zobrazíte alebo skryjete správne odpovede.

## Štruktúra

```
primary-school-webapps-main/
├── index.html            # HTML šablóna a layout
├── style.css             # Vizuál a rozmiestnenie prvkov
├── script.js             # Herná logika a interakcie
├── package.json          # Meta-informácie + test tooling (devDependencies)
├── playwright.config.js  # Konfigurácia e2e testov (Playwright)
├── scripts/
│   └── static-server.js  # Jednoduchý statický server bez závislostí (pre e2e testy)
├── tests/
│   └── smoke.spec.js     # E2E smoke + regresné testy (Playwright)
├── .github/workflows/    # CI (testy) a deploy na GitHub Pages
└── docs/                 # Dokumentácia projektu
```

## Vývoj

- Žiadne build kroky; stačí otvoriť HTML súbor alebo spustiť ľahký server: `python3 -m http.server` (alebo `npm run serve`).
- Upravte `style.css` pre vzhľad a `script.js` pre logiku.
- Animácie využívajú knižnicu [Anime.js](https://animejs.com) načítanú z CDN (pozri `<script>` v `index.html`).

## Testovanie a CI

```bash
npm install
npx playwright install --with-deps chromium
npm test          # spustí npm run test:e2e
```

- `tests/smoke.spec.js` (Playwright): stránka sa načíta bez console errorov;
  regresný test na opravený bug s nekonečným cyklom (Od = Do = 5, klik na
  číslo v kruhu nesmie appku zaseknúť, výsledky sa vykreslia); orezanie
  (clamp) príliš vysokej hodnoty v poli **Do** na 12.
- `.github/workflows/ci.yml` spúšťa tieto e2e testy na každý push/PR
  (`npm ci` → inštalácia Chromium → `npm run test:e2e`).

## Nasadenie

`.github/workflows/pages.yml` nasadzuje obsah repozitára (statický root)
na GitHub Pages pri každom push do `main`.

## Licencia

Projekt je licencovaný pod MIT (pozri `LICENSE`).
