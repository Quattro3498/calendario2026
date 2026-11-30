# Calendario dell'Avvento 2026

Sito pensato per il telefono: dal 1 al 24 dicembre mostra la scatola del giorno,
che si apre su un foglio con l'indovinello o il messaggio.

- **fino al 30 novembre** → solo il regolamento (un foglio chiuso da aprire)
- **dal 1 al 24 dicembre** → la scatola del giorno + menu con i messaggi dei giorni passati
- **dal 25 dicembre** → "È finito! Buon Natale"

La data viene letta dal telefono, nel fuso orario italiano.

## Modificare i testi

Tutti i testi e le date sono in [`lib/contenuti.ts`](lib/contenuti.ts):
regolamento, firma, testo finale e i 24 messaggi.
Una riga vuota dentro un messaggio (`\n\n`) crea un nuovo paragrafo.

## Provarlo in locale

```bash
npm install
npm run dev
```

Poi apri <http://localhost:3000>. Per vedere un giorno qualsiasi aggiungi `?data=` all'indirizzo:

- <http://localhost:3000/?data=2026-11-30> → regolamento
- <http://localhost:3000/?data=2026-12-05> → scatola del 5 dicembre
- <http://localhost:3000/?data=2026-12-25> → schermata finale

## Pubblicarlo su GitHub Pages

1. Crea un repository su GitHub e carica il progetto sul ramo `main`.
2. Nel repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Ad ogni push il workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
   costruisce il sito e lo pubblica su `https://<utente>.github.io/<repository>/`.

Il sito è un export statico (`output: "export"`), quindi funziona anche su Vercel,
Netlify o qualsiasi hosting di file statici: `npm run build` crea la cartella `out/`.

## Da sapere

- Non c'è nessun controllo lato server: i messaggi sono dentro i file del sito e il giorno
  viene deciso dall'orologio del telefono. Chi sa dove guardare (o cambia la data del telefono)
  può leggere gli indovinelli in anticipo. Per un regalo tra due persone va benissimo; se serve
  un blocco vero, serve un piccolo server che consegni solo il messaggio di oggi.
- Il repository, se pubblico, mostra i testi a chiunque. Meglio un repository **privato**
  (GitHub Pages sui repository privati richiede un piano a pagamento; in alternativa Vercel
  funziona anche con i repository privati).
- Le pagine hanno `noindex`: i motori di ricerca non le elencano.
