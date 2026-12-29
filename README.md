# Portfolio di Educazione Civica — Emanuele Bianchi

Sito del percorso di Educazione Civica nel triennio (Istituto Agnelli, Torino),
realizzato con **Svelte 5 & SvelteKit** a partire dalle basi HTML/CSS/JS originali
(`Sito1`, `Sito2`, `Sito3`) e dagli argomenti svolti a scuola.

🌐 **Sito online:** https://emanuelebianchidev.github.io/EducazioneCivica/

## Argomenti

- **3° anno** — Mafia in Italia · Francesca Morvillo · Agende Rosse (Italiano) ·
  Calcolatore di Codice Fiscale (Informatica) · Password Security
  (TPSI e Sistemi)
- **4° anno** — Violenza di genere · "L'amore mio non muore" (Italiano) ·
  Progetto Patente · Il gioco d'azzardo (Informatica) · Prohibitionism ·
  Social and Ethical Problems in IT (Inglese) · Alimentazione
  (Scienze motorie)
- **5° anno** — percorso in corso, argomenti da aggiungere durante l'anno

Ogni argomento ha una foto significativa con didascalia e fonte, e i materiali
originali (relazioni, presentazioni, progetto del codice fiscale) scaricabili.

## Come avviarlo

Serve [Node.js](https://nodejs.org) (versione 20 o superiore).

```bash
npm install     # scarica le dipendenze (solo la prima volta)
npm run dev     # avvia il sito in locale, di solito su http://localhost:5173
```

Altri comandi:

```bash
npm run build   # genera il sito statico nella cartella build/
npm run preview # anteprima della versione buildata
```

## Come modificare i testi

Tutti i contenuti stanno in **un solo file**: `src/lib/data/argomenti.js`.

- Per cambiare un testo, modifica la stringa corrispondente e salva:
  in modalità `dev` la pagina si aggiorna da sola.
- Per **aggiungere un argomento**, copia un blocco argomento esistente dentro
  l'anno giusto e cambia `slug`, `titolo`, `sezioni`, ecc.
  La pagina viene creata automaticamente all'indirizzo `/<anno>/<slug>/`.
- Le riflessioni personali sono bozze da personalizzare con le proprie parole.

## Struttura del progetto

```
src/
  app.html                  pagina HTML di base
  app.css                   colori, tema chiaro/scuro, stili globali
  lib/
    data/argomenti.js       TUTTI i contenuti (anni, argomenti, testi)
    components/
      ArgomentoCard.svelte  scheda di un argomento, riutilizzata ovunque
  routes/
    +layout.svelte          header, menu, tema scuro, footer
    +page.svelte            home (ricerca e filtro argomenti)
    [anno]/+page.svelte     pagina di un anno (terza, quarta, quinta)
    [anno]/[argomento]/     pagina di un singolo argomento
    studente/               profilo dello studente + mappa della scuola
    contatti/               portfolio e GitHub
static/
  materiali/                relazioni, presentazioni e progetto codice fiscale
  images/                   foto degli argomenti (con fonte in didascalia)
  favicon.svg
```

Le route `[anno]` e `[argomento]` sono **dinamiche**: una sola pagina Svelte
genera tutte le pagine degli anni e degli argomenti a partire dai dati.

## Pubblicazione su GitHub Pages

Il sito è statico (`@sveltejs/adapter-static`, tutte le pagine prerenderizzate)
e viene pubblicato automaticamente dal workflow
`.github/workflows/deploy.yml` a ogni push su `main`:
GitHub Actions compila il progetto con `BASE_PATH=/EducazioneCivica`
e lo pubblica su https://emanuelebianchidev.github.io/EducazioneCivica/.

## Note

- Tema chiaro/scuro con salvataggio della preferenza (dalla "modalità PRO" di Sito2).
- Colori rosso/blu ripresi dalla base originale Sito1.
- La relazione sulla violenza di genere è stata ripresa dal materiale originale,
  correggendo la data dell'uccisione delle sorelle Mirabal (25 novembre 1960)
  e l'origine delle scarpe rosse (installazione di Elina Chauvet, Ciudad Juárez).
- Su Windows, la policy "Application Control" può bloccare i binari nativi di
  Rollup/esbuild (`ERR_DLOPEN_FAILED`): per questo `package.json` contiene gli
  `overrides` che usano le versioni WebAssembly (`@rollup/wasm-node` e
  `esbuild-wasm`), senza file nativi. Build e dev restano identici.
