/*
 * CONTENUTI DEL CALENDARIO — qui si modificano testi e date.
 * Le righe vuote nei testi (\n\n) creano nuovi paragrafi.
 */
export interface Giorno {
  titolo: string;
  testo: string;
}

export interface Calendario {
  inizio: string;
  fine: string;
  regolamento: string[];
  firmaRegolamento: string;
  testoFinale: string;
  giorni: Giorno[];
}

export const CALENDARIO: Calendario = {
  // Date (formato AAAA-MM-GG, fuso orario Italia)
  inizio: "2026-12-01",   // da questo giorno compaiono le scatole
  fine:   "2026-12-24",   // ultimo giorno con una scatola
  // dal giorno dopo 'fine' (25/12) compare la schermata finale

  regolamento: [
    "Ciao Amore mio, ecco il tuo calendario dell'Avvento 2026!",
    "Devi aspettare fino al 01 dicembre per iniziare ad aprire i tuoi fantastici regalini.",
    "Spero tanto ti piacciano, ti amo ❤️"
  ],
  firmaRegolamento: "-il tuo tato",   // allineata a destra sotto il regolamento

  testoFinale: "Il calendario è concluso. Grazie per aver giocato con noi!",

  // Un elemento per giorno: indice 0 = 1 dicembre, ..., indice 23 = 24 dicembre
  giorni: [
    // 1
    { titolo: "Primo indovinello",
      testo: "Buon primo dicembre! Si comincia.\n\nCon questo regalino puoi decorarci la stanza, a te piacerà, a tua madre un po' meno.\n\nCos'è?" },
    // 2
    { titolo: "Indovinello",
      testo: "Sono tutte d'oro ma non valgono tantissimo.\n\nCosa sono?" },
    // 3
    { titolo: "Indovinello",
      testo: "Il suo nome in tedesco e vuol dire «bambini».\n\nCosa sono?" },
    // 4
    { titolo: "Indovinello",
      testo: "Dato che hai rotto tutti i portachiavi, ora ne avrai uno ancora più bello.\n\n" },
    // 5
    { titolo: "Indovinello",
      testo: "Li puoi sia mangiare che attaccare all'albero.\n\nCosa sono?" },
    // 6
    { titolo: "Indovinello",
      testo: "Quando li mangi fanno il rumore dei popcorn nel microonde, ma in miniatura e senza microonde.\n\nCosa sono?" },
    // 7
    { titolo: "Indovinello",
      testo: "Un altro pezzo per decorare camera tua. E' un po' basso ma non lo prendere in giro." },
    // 8
    { titolo: "Indovinello",
      testo: "Ogni tanto le si può trovare nella tua borsa, anche se è più probabile trovarne solo gli involucri.\n\nCosa sono?" },
    // 9
    { titolo: "Indovinello",
      testo: "Tu conosci........l'uomo focaccina????\n\n" },
    // 10
    { titolo: "Indovinello",
      testo: "Ippopotami ma in miniatura (buonissimi)." },
    // 11
    { titolo: "Indovinello",
      testo: "Tornano per un bis, ma in versione diversa.\n\n" },
    // 12
    { titolo: "Indovinello",
      testo: "La miglior bevanda invernale. Dove l'abbiamo bevuta l'ultima volta? Te lo ricordi?\n\n" },
    // 13
    { titolo: "Indovinello",
      testo: "Questo è un mix spaziale tra 2 cose che hai già ricevuto." },
    // 14
    { titolo: "Indovinello",
      testo: "Li hai già ma questi sono moooolto piu belli.\n\n" },
    // 15
    { titolo: "Indovinello",
      testo: "Piccoli, rotondi e sempre in gruppo, ognuno di un colore diverso.\n\nCosa sono?" },
    // 16
    { titolo: "Indovinello",
      testo: "Babbo Natale in un formato bellissimo." },
    // 17
    { titolo: "Indovinello",
      testo: "Le trovi alla fine dell'arcobaleno insieme ad un leprecauno (spero tu sappia cos'è).\n\nCosa sono?" },
    // 18
    { titolo: "Indovinello",
      testo: "Ippopotami ma in miniatura (buonissimi)." },
    // 19
    { titolo: "Indovinello",
      testo: "Si dice che quando trova la persona giusta le regala un sassolino.\n\nChi è?" },
    // 20
    { titolo: "Domanda di controllo",
      testo: "Oggi niente indovinello, solo una domanda: quanti bastoncini hai ricevuto in questo calendario, compreso questo?\n\nSe rispondi giusto ti spetta un bacio." },
    // 21
    { titolo: "Indovinello",
      testo: "Sulla confezione c'è un bambino, ma in realtà li mangiano sempre i grandi.\n\nCosa sono?" },
    // 22
    { titolo: "Indovinello",
      testo: "Babbo Natale è tornato a trovarti. Ha controllato la lista dei buoni e ci sei, anche se scritta a matita.\n\nTi consiglio di non fare niente di strano fino a Natale." },
    // 23
    { titolo: "Comunicazione di servizio",
      testo: "Terza volta che ti do dei soldi in questo calendario e per la terza volta non ci puoi comprare niente. Il cambio con l'euro è pessimo, ma almeno sono buoni.\n\nDomani è la Vigilia: ti aspetta l'ultima scatola (la piu bella)." },
    // 24
    { titolo: "Vigilia di Natale",
      testo: "Questa cosa sono circa 3 mesi che la cerchi ma senza successo, ho deciso di farla io. \n\nApri prima il sacchetto 24+1 e poi il sacchetto 24.\n\nQuesto era l'ultimo regalino del calendario. Spero ti sia piaciuto: è stato impegnativo pensarli uno per uno. Buon Natale, ti amo ❤️\n\n-il tuo tato" }
  ]
};
