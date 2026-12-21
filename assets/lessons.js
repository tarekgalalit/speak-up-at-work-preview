/* Lesson content for the preview player, taken from the scripts in "English for the ride: course build".
   A cue shows from its time (seconds) until the next cue.
   role: 'd' driver, 'p' passenger. big: the large on-screen text. cue: a short line under it.
   sub: the Italian AI-voice line, also shown as a subtitle. count: a 5-second "your turn" bar. */
window.SU_LESSONS = {
  0: {
    parts: [
      { t: 0, en: 'Hello from Tarek', it: 'Ciao da Tarek' },
      { t: 6, en: 'What you will learn', it: 'Cosa impari' },
      { t: 23, en: 'Watch only when parked', it: 'Guarda solo a macchina ferma' },
      { t: 30, en: 'Three safety phrases', it: 'Tre frasi di sicurezza' },
      { t: 58, en: "Let's start", it: 'Si parte' }
    ],
    cues: [
      { t: 0, big: "Hi, I'm Tarek.<br>Welcome to <em>English for the ride.</em>" },
      { t: 6, big: 'From the greeting to the payment.', sub: "In questo corso impari l'inglese che serve davvero in taxi: frasi brevi, dal saluto al pagamento." },
      { t: 15, big: 'Watch · Repeat · Speak', sub: 'Ogni lezione dura circa 8 minuti. Guardi, ripeti ad alta voce e poi parli tu.' },
      { t: 23, big: 'Only when parked.', sub: 'Importante: guarda le lezioni solo a macchina ferma, mai mentre guidi.' },
      { t: 30, big: 'Three safety phrases', sub: 'Prima, tre frasi di sicurezza. Ti salvano quando non capisci.' },
      { t: 35, big: 'Sorry, can you <em>repeat</em>?', sub: 'Scusi, può ripetere?' },
      { t: 39, big: 'Sorry, can you <em>repeat</em>?', cue: 'Ripeti', count: true },
      { t: 43, big: 'Can you <em>show</em> me?', sub: "Me lo può mostrare? Per esempio, l'indirizzo sul telefono." },
      { t: 47, big: 'Can you <em>show</em> me?', cue: 'Ripeti', count: true },
      { t: 51, big: '<em>Slowly</em>, please.', sub: 'Più lentamente, per favore.' },
      { t: 54, big: '<em>Slowly</em>, please.', cue: 'Ripeti', count: true },
      { t: 58, big: "Let's start!", sub: "Lezione 1: l'accoglienza." }
    ],
    phrases: [
      { en: 'Sorry, can you repeat?', it: 'Scusi, può ripetere?' },
      { en: 'Can you show me?', it: 'Me lo può mostrare?' },
      { en: 'Slowly, please.', it: 'Più lentamente, per favore.' }
    ],
    card: ['Sorry, can you repeat?', 'Can you show me?', 'Slowly, please.'],
    check: [
      { en: 'I said all three phrases out loud', it: 'Ho detto le tre frasi ad alta voce' },
      { en: 'I know when to use each one', it: 'So quando usare ognuna' }
    ]
  },

  1: {
    parts: [
      { t: 0, en: 'The scene', it: 'La scena' },
      { t: 20, en: 'Today', it: 'Oggi' },
      { t: 35, en: 'Key phrases', it: 'Frasi chiave' },
      { t: 185, en: 'Pattern: Are you ___?', it: 'Schema: Are you ___?' },
      { t: 225, en: 'Listen', it: 'Ascolta' },
      { t: 265, en: 'The dialogue + polite tip', it: 'Il dialogo + tocco gentile' },
      { t: 340, en: 'Your turn', it: 'Tocca a te' },
      { t: 425, en: 'Wrap-up', it: 'Riepilogo' }
    ],
    cues: [
      { t: 0, role: 'd', big: 'Hello! Are you Mr. Smith?' },
      { t: 4, role: 'p', big: "Yes, that's me." },
      { t: 7, role: 'd', big: 'Let me help you with your bags. How many bags?' },
      { t: 12, role: 'p', big: 'Just two, thanks.' },
      { t: 15, role: 'd', big: 'Okay. Please, get in.' },
      { t: 18, role: 'p', big: 'Thank you!' },
      { t: 20, big: 'Lesson 1<br><em>Welcome aboard</em>', sub: 'Oggi impari quattro frasi per accogliere il passeggero. Una buona accoglienza mette il cliente subito a suo agio.' },
      { t: 35, big: 'Hello, are you <em>Mr / Ms</em> …?', cue: 'Mr = "mister" · Ms = "miz"' },
      { t: 45, big: 'Hello, are you <em>Mr / Ms</em> …?', cue: 'Cosa vuol dire?' },
      { t: 48, big: 'Hello, are you <em>Mr / Ms</em> …?', sub: 'Buongiorno, è lei il signor Smith? Mr per un uomo, Ms per una donna.' },
      { t: 57, big: 'Hello, are you <em>Mr / Ms</em> …?', cue: 'Ripeti', count: true },
      { t: 63, big: 'Let me <em>help</em> you with your <em>bags</em>.' },
      { t: 72, big: 'Let me <em>help</em> you with your <em>bags</em>.', cue: 'Cosa vuol dire?' },
      { t: 75, big: 'Let me <em>help</em> you with your <em>bags</em>.', sub: "Lasci che l'aiuti con i bagagli." },
      { t: 80, big: 'Let me <em>help</em> you with your <em>bags</em>.', cue: 'Ripeti', count: true },
      { t: 86, big: 'bags ✓ &nbsp; bags-e ✗', sub: 'Il consiglio di oggi: non aggiungere una vocale alla fine. Bags, non bags-e.' },
      { t: 105, big: 'How many <em>bags</em>?' },
      { t: 112, big: 'How many <em>bags</em>?', cue: 'Cosa vuol dire?' },
      { t: 115, big: 'How many <em>bags</em>?', sub: 'Quanti bagagli?' },
      { t: 118, big: 'How many <em>bags</em>?', cue: 'Ripeti', count: true },
      { t: 125, big: '<em>Please</em>, get in.' },
      { t: 132, big: '<em>Please</em>, get in.', cue: 'Cosa vuol dire?' },
      { t: 135, big: '<em>Please</em>, get in.', sub: 'Prego, salga.' },
      { t: 138, big: '<em>Please</em>, get in.', cue: 'Ripeti', count: true },
      { t: 150, big: 'Sorry, can you repeat?', cue: 'Frase di sicurezza', sub: 'Non hai capito? Usa la frase di sicurezza.' },
      { t: 185, big: 'Are you <em>___</em>?', sub: 'Una frase, tanti nomi. Cambia solo il nome.' },
      { t: 192, big: 'Are you <em>Mr. Smith</em>?' },
      { t: 196, big: 'Are you <em>Ms. Garcia</em>?', cue: 'Adesso tu', count: true, sub: 'Adesso tu: Ms. Garcia.' },
      { t: 206, big: 'Are you <em>Mr. Chen</em>?', cue: 'Adesso tu', count: true, sub: 'Mr. Chen.' },
      { t: 216, big: 'Are you <em>Ms. Rossi</em>?', cue: 'Adesso tu', count: true, sub: 'Ms. Rossi.' },
      { t: 225, big: 'How many bags?', sub: 'Hai chiesto: How many bags? Ascolta la risposta e trova il numero.' },
      { t: 233, role: 'p', big: 'Just one.', cue: '… → 1' },
      { t: 240, role: 'p', big: 'Two big ones and a small one.', cue: '… → 3' },
      { t: 249, role: 'p', big: 'No bags, thanks.', cue: '… → 0' },
      { t: 257, big: 'Listen for the number.', sub: 'I passeggeri rispondono in tanti modi. Ascolta il numero.' },
      { t: 265, role: 'd', big: 'Hello! Are you Mr. Smith?', sub: 'Ascolta tutto il dialogo.' },
      { t: 290, role: 'p', big: "Yes, that's me.", cue: 'Tocca a te: Let me ___', count: true, sub: "Adesso le frasi dell'autista scompaiono. Dille tu, ad alta voce." },
      { t: 320, big: '✓ <em>Please</em>, get in.<br>✗ Get in!', sub: 'Il tocco gentile: in inglese please fa la differenza. Please, get in suona gentile. Solo Get in! sembra un ordine.' },
      { t: 340, big: 'Ms. Brown · 3 bags', cue: 'Nuovo passeggero', sub: 'Nuovo passeggero: Ms. Brown, tre bagagli. Tu sei l\'autista. Parla ad alta voce nelle pause.' },
      { t: 350, role: 'd', big: '…', cue: 'Tocca a te: inizia tu', count: true },
      { t: 355, role: 'p', big: "Yes, I'm Ms. Brown.", cue: 'Tocca a te', count: true },
      { t: 365, role: 'p', big: "Three bags, sorry, they're heavy!", cue: 'Tocca a te', count: true },
      { t: 375, role: 'p', big: 'Thanks!' },
      { t: 380, role: 'd', big: 'Hello, are you Ms. Brown? · Let me help you with your bags. How many bags? · Okay. Please, get in.', cue: 'Il modello' },
      { t: 400, big: 'Dopo il video: registra le 3 frasi.', sub: 'Dopo il video: apri il registratore vocale del telefono e registra queste tre frasi. Poi riascoltati e controlla.' },
      { t: 425, big: 'Hello, are you Mr / Ms …? · Let me help you with your bags. · How many bags? · Please, get in.' },
      { t: 445, big: 'Next: Lesson 2<br><em>Where to?</em>', sub: "Nella prossima lezione: chiedere e controllare l'indirizzo." }
    ],
    phrases: [
      { en: 'Hello, are you Mr / Ms …?', say: 'Hello, are you Mister Smith?', it: 'Buongiorno, è lei il signor / la signora …?' },
      { en: 'Let me help you with your bags.', it: "Lasci che l'aiuti con i bagagli." },
      { en: 'How many bags?', it: 'Quanti bagagli?' },
      { en: 'Please, get in.', it: 'Prego, salga.' }
    ],
    pattern: { frame: 'Are you ___?', swaps: ['Ms. Garcia', 'Mr. Chen', 'Ms. Rossi'], say: 'Are you Ms. Garcia? Are you Mister Chen? Are you Ms. Rossi?' },
    sound: { en: '"Bags", not "bags-e": no extra vowel at the end.', it: '"Bags", non "bags-e": nessuna vocale in più alla fine.' },
    polite: { en: '"Please, get in" sounds kind. "Get in!" sounds like an order.', it: '"Please, get in" suona gentile. "Get in!" sembra un ordine.' },
    card: ['Hello, are you Ms. Brown?', 'Let me help you with your bags. How many bags?', 'Okay. Please, get in.'],
    check: [
      { en: 'I said the name', it: 'Ho detto il nome' },
      { en: 'I said "bags" with no extra vowel', it: 'Ho detto "bags" senza vocale finale' },
      { en: 'I said "please"', it: 'Ho detto please' }
    ]
  },

  2: {
    parts: [
      { t: 0, en: 'Remember?', it: 'Ricordi?' },
      { t: 20, en: 'The scene', it: 'La scena' },
      { t: 40, en: 'Today', it: 'Oggi' },
      { t: 55, en: 'Key phrases', it: 'Frasi chiave' },
      { t: 185, en: 'Pattern: Can you show me the ___?', it: 'Schema: Can you show me the ___?' },
      { t: 225, en: 'Listen', it: 'Ascolta' },
      { t: 270, en: 'The dialogue + polite tip', it: 'Il dialogo + tocco gentile' },
      { t: 345, en: 'Your turn', it: 'Tocca a te' },
      { t: 435, en: 'Wrap-up', it: 'Riepilogo' }
    ],
    cues: [
      { t: 0, big: '2 suitcases', cue: 'Cosa dici?', count: true, sub: 'Ricordi? Il passeggero arriva con due valigie. Cosa dici?' },
      { t: 8, big: 'Let me help you with your bags.' },
      { t: 11, role: 'p', big: 'Thank you!', cue: 'Cosa dici?', count: true },
      { t: 17, big: 'Please, get in.' },
      { t: 20, role: 'd', big: 'Hello! Where are you going?' },
      { t: 23, role: 'p', big: 'Via Torino, number twelve, please.' },
      { t: 27, role: 'd', big: 'Sorry? Can you show me the address?' },
      { t: 31, role: 'p', big: 'Sure, here.', cue: 'Via Torino 12' },
      { t: 34, role: 'd', big: 'Via Torino 12. Is it this one?' },
      { t: 37, role: 'p', big: "Yes, that's it!" },
      { t: 40, big: 'Lesson 2<br><em>Where to?</em>', sub: 'I turisti pronunciano male i nomi italiani. Oggi impari a chiedere la destinazione e a controllarla, così non sbagli strada.' },
      { t: 55, big: '<em>Where</em> are you going?' },
      { t: 63, big: '<em>Where</em> are you going?', cue: 'Cosa vuol dire?' },
      { t: 66, big: '<em>Where</em> are you going?', sub: 'Dove va?' },
      { t: 69, big: '<em>Where</em> are you going?', cue: 'Ripeti', count: true },
      { t: 76, big: 'Can you <em>show</em> me the <em>address</em>?' },
      { t: 86, big: 'Can you <em>show</em> me the <em>address</em>?', cue: 'Cosa vuol dire?' },
      { t: 89, big: 'Can you <em>show</em> me the <em>address</em>?', sub: "Mi può mostrare l'indirizzo? Usala sempre se il nome non è chiaro." },
      { t: 97, big: 'Can you <em>show</em> me the <em>address</em>?', cue: 'Ripeti', count: true },
      { t: 104, big: 'Is it <em>this</em> one?' },
      { t: 111, big: 'Is it <em>this</em> one?', cue: 'Cosa vuol dire?' },
      { t: 114, big: 'Is it <em>this</em> one?', sub: "È questo? Lo dici mentre mostri la mappa o ripeti l'indirizzo." },
      { t: 121, big: 'Is it <em>this</em> one?', cue: 'Ripeti', count: true },
      { t: 128, big: 'this ✓ &nbsp; dis ✗', sub: 'Il consiglio di oggi: in this, la lingua tocca i denti. This, non dis.' },
      { t: 150, big: 'Sorry, can you repeat? · Can you show me?', cue: 'Frasi di sicurezza', sub: 'Le frasi di sicurezza funzionano benissimo con gli indirizzi.' },
      { t: 185, big: 'Can you show me the <em>___</em>?', sub: "Una frase, tante cose. Cambia solo l'ultima parola." },
      { t: 192, big: 'Can you show me the <em>address</em>?' },
      { t: 196, big: 'Can you show me the <em>map</em>?', cue: 'Adesso tu', count: true, sub: 'Adesso tu: map.' },
      { t: 206, big: 'Can you show me the <em>hotel name</em>?', cue: 'Adesso tu', count: true, sub: 'Hotel name.' },
      { t: 216, big: 'Can you show me the <em>street</em>?', cue: 'Adesso tu', count: true, sub: 'Street.' },
      { t: 225, big: 'Where are you going?', sub: 'Hai chiesto: Where are you going? Ascolta e trova la destinazione.' },
      { t: 233, role: 'p', big: 'Central Station, please.', cue: '… → Stazione Centrale' },
      { t: 240, role: 'p', big: 'To the Duomo.', cue: '… → Duomo' },
      { t: 246, role: 'p', big: "This place. It's on my phone.", cue: '… → Can you show me the address?' },
      { t: 255, big: 'On my phone?', sub: "Se senti on my phone, chiedi di vedere l'indirizzo." },
      { t: 270, role: 'd', big: 'Hello! Where are you going?', sub: 'Ascolta tutto il dialogo.' },
      { t: 295, role: 'p', big: 'Via Torino, number twelve, please.', cue: 'Tocca a te: Sorry? Can you ___?', count: true, sub: "Adesso le frasi dell'autista scompaiono. Dille tu, ad alta voce." },
      { t: 325, big: '✓ Sorry?<br>✗ What?', sub: 'Il tocco gentile: se non capisci, dì Sorry?, non What?. In inglese What? da solo suona brusco.' },
      { t: 345, big: 'Hotel Primavera · Via Dante 5', cue: 'Nuovo passeggero', sub: "Nuovo passeggero. Ha l'indirizzo dell'hotel sul telefono. Tu sei l'autista. Parla nelle pause." },
      { t: 355, role: 'd', big: '…', cue: 'Tocca a te: Hello! Where…?', count: true },
      { t: 360, role: 'p', big: "Hi! The Hotel Prima… Primavera? It's on my phone.", cue: 'Tocca a te', count: true },
      { t: 370, role: 'p', big: 'Here you go.', cue: 'Tocca a te', count: true },
      { t: 380, role: 'p', big: "Yes, that's right.", cue: 'Tocca a te: Please, get in.', count: true },
      { t: 390, role: 'd', big: 'Hello! Where are you going? · Sorry? Can you show me the address? · Via Dante 5. Is it this one? · Okay. Please, get in.', cue: 'Il modello' },
      { t: 410, big: 'Dopo il video: registra le 4 frasi.', sub: 'Dopo il video: registra queste quattro frasi con il telefono, poi riascoltati e controlla.' },
      { t: 435, big: 'Where are you going? · Can you show me the address? · Is it this one?' },
      { t: 455, big: 'Next: Lesson 3<br><em>Airports and time</em>', sub: 'Nella prossima lezione: aeroporti, terminal e quanto dura la corsa.' }
    ],
    phrases: [
      { en: 'Where are you going?', it: 'Dove va?' },
      { en: 'Can you show me the address?', it: "Mi può mostrare l'indirizzo?" },
      { en: 'Is it this one?', it: 'È questo?' }
    ],
    pattern: { frame: 'Can you show me the ___?', swaps: ['address', 'map', 'hotel name', 'street'], say: 'Can you show me the map? Can you show me the hotel name? Can you show me the street?' },
    sound: { en: '"This", not "dis": the tongue touches your teeth.', it: '"This", non "dis": la lingua tocca i denti.' },
    polite: { en: 'Say "Sorry?", not "What?". On its own, "What?" sounds rude.', it: 'Dì "Sorry?", non "What?". Da solo, "What?" suona brusco.' },
    card: ['Hello! Where are you going?', 'Sorry? Can you show me the address?', 'Via Dante 5. Is it this one?', 'Okay. Please, get in.'],
    check: [
      { en: 'I checked the address', it: "Ho controllato l'indirizzo" },
      { en: 'I said "this" with my tongue on my teeth', it: 'Ho detto "this" con la lingua tra i denti' },
      { en: 'I said "Sorry?", not "What?"', it: 'Ho detto Sorry?, non What?' }
    ]
  }
};
