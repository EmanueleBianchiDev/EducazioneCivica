// ============================================================
// CONTENUTI DEL SITO
// Tutti i testi del portfolio stanno in questo file:
// per modificare una pagina basta cambiare il testo qui sotto,
// senza toccare i componenti Svelte.
// I testi sono scritti in prima persona, come li racconterei
// ora che sono in quinta ripensando al percorso del triennio.
// ============================================================

export const studente = {
	nome: 'Emanuele Bianchi',
	scuola: 'Istituto Internazionale Salesiano Edoardo Agnelli',
	citta: 'Torino',
	indirizzo: 'Istituto Tecnico — Informatica',
	portfolio: 'https://emanuelebianchidev.github.io/Portfolio/',
	github: 'https://github.com/EmanueleBianchiDev'
};

export const anni = [
	{
		slug: 'terza',
		numero: '3°',
		titolo: 'Terzo anno',
		tema: 'Legalità, mafia e cittadinanza digitale',
		descrizione:
			'In terza è iniziato il mio percorso di Educazione Civica. Con Italiano abbiamo affrontato il tema della mafia: le sue origini, la figura di Francesca Morvillo e gli incontri con il movimento Agende Rosse. Con Informatica, invece, ho realizzato un programma in C per calcolare il codice fiscale e, con TPSI e Sistemi, ho lavorato sulla sicurezza delle password. Ripensandoci ora che sono in quinta, è stato l’anno in cui ho capito che la legalità non è un argomento da libro, ma qualcosa che riguarda la vita di tutti i giorni.',
		argomenti: [
			{
				slug: 'mafia-in-italia',
				icona: '🕊️',
				materia: 'Italiano',
				titolo: 'Mafia in Italia',
				sottotitolo: 'Le origini della mafia e le organizzazioni criminali',
				descrizione:
					'In terza, con la professoressa di Italiano, abbiamo iniziato un percorso sulla mafia partendo dalle sue origini, per capire come è nata, come funziona e come si può contrastare.',
				concetti: ['Origini della mafia', 'Cosa Nostra', '’Ndrangheta', 'Camorra', 'Omertà', 'Antimafia'],
				immagine: {
					src: '/images/mafia-in-italia.jpg',
					alt: 'Murale di Giovanni Falcone e Paolo Borsellino a Palermo',
					didascalia: 'Il murale dedicato a Giovanni Falcone e Paolo Borsellino a Palermo.',
					fonte: 'Presidenza del Consiglio dei Ministri',
					fonteUrl:
						'https://www.sitiarcheologici.palazzochigi.it/www.ministroperilsud.gov.it/ottobre2022/www.ministroperilsud.gov.it/media/2261/falcone_borsellino_murales.jpeg'
				},
				sezioni: [
					{
						titolo: 'Le origini della mafia',
						paragrafi: [
							'Il percorso è iniziato con un video sulle origini della mafia. Ho scoperto che la mafia non è nata da un giorno all’altro: affonda le radici nella Sicilia dell’Ottocento, in un contesto in cui lo Stato era debole e lontano, e gruppi di uomini armati offrivano “protezione” ai proprietari terrieri in cambio di favori e denaro. Da lì, col tempo, queste bande si sono organizzate fino a diventare vere e proprie strutture di potere.',
							'Capire le origini mi ha aiutato a capire anche il presente: la mafia si è sempre insinuata dove lo Stato non arrivava, sfruttando la paura e i bisogni delle persone.'
						]
					},
					{
						titolo: 'Le principali organizzazioni',
						paragrafi: [
							'In Italia esistono diverse organizzazioni mafiose: Cosa Nostra in Sicilia, la ’ndrangheta in Calabria, la camorra in Campania e la Sacra Corona Unita in Puglia. Ognuna ha una propria struttura, ma tutte si basano su violenza, intimidazione e controllo del territorio.',
							'Le mafie guadagnano con attività illegali come il traffico di droga, l’estorsione (il cosiddetto “pizzo”), l’usura e l’infiltrazione negli appalti pubblici. Spesso investono i soldi sporchi in attività apparentemente legali, danneggiando l’economia onesta e chi lavora rispettando le regole.'
						]
					},
					{
						titolo: 'Come funziona la mafia',
						paragrafi: [
							'La mafia si regge su due pilastri: la paura e il silenzio. L’omertà, cioè la regola di non parlare con le forze dell’ordine, protegge i mafiosi e rende difficile scoprirli. Per questo è fondamentale che i cittadini collaborino con lo Stato e denuncino, anche se so che nella realtà non è sempre facile.',
							'Le organizzazioni sono strutturate in modo gerarchico, con capi, affiliati e regole interne molto rigide. Chi entra nella mafia difficilmente può uscirne, e chi tradisce rischia la vita.'
						]
					},
					{
						titolo: 'La lotta alla mafia',
						paragrafi: [
							'Lo Stato contrasta la mafia con leggi specifiche, come l’articolo 416-bis del codice penale, che punisce l’associazione di tipo mafioso, e con strumenti come la confisca dei beni: le proprietà dei mafiosi vengono tolte loro e riutilizzate per scopi sociali, per esempio da cooperative e associazioni.',
							'Magistrati come Giovanni Falcone e Paolo Borsellino hanno cambiato il modo di indagare sulla mafia, dimostrando che Cosa Nostra era un’organizzazione unica e gerarchica. Il loro lavoro, pagato con la vita nelle stragi del 1992, ha permesso grandi processi come il maxiprocesso di Palermo.',
							'Anche noi cittadini abbiamo un ruolo: associazioni come Libera, fondata da don Luigi Ciotti, gestiscono i beni confiscati e promuovono l’educazione alla legalità nelle scuole, proprio come è successo a noi con gli incontri delle Agende Rosse.'
						]
					}
				],
				riflessione:
					'Studiare la mafia mi ha fatto capire che non è un problema lontano o solo del Sud: le organizzazioni mafiose sono presenti anche al Nord, qui in Piemonte, e cercano di infiltrarsi nell’economia. La risposta più forte resta la cultura della legalità, che comincia proprio da noi studenti.',
				collegamenti: [
					{
						etichetta: 'Video visto in classe: le origini della mafia',
						href: 'https://www.youtubeeducation.com/watch?v=35YFemxSwVs'
					}
				]
			},
			{
				slug: 'francesca-morvillo',
				icona: '⭐',
				materia: 'Italiano',
				titolo: 'Francesca Morvillo',
				sottotitolo: '“Il mio silenzio è una stella” di Sabrina Pisu',
				descrizione:
					'Attraverso il libro di Sabrina Pisu ho conosciuto Francesca Morvillo, la giudice uccisa nella strage di Capaci, troppo spesso ricordata solo come “la moglie di Falcone”.',
				concetti: ['Francesca Morvillo', 'Strage di Capaci', 'Tribunale dei minorenni', 'Memoria'],
				immagine: {
					src: '/images/francesca-morvillo.jpg',
					alt: 'Francesca Morvillo e Giovanni Falcone in toga durante un processo',
					didascalia: 'Francesca Morvillo e Giovanni Falcone, entrambi magistrati, in toga.',
					fonte: 'Storica National Geographic',
					fonteUrl: 'https://www.storicang.it/a/quando-uccisero-giovanni-falcone-il-giudice-intellettuale_15207'
				},
				sezioni: [
					{
						titolo: 'Non solo “la moglie di Falcone”',
						paragrafi: [
							'Prima di questo lavoro, di Francesca Morvillo sapevo solo che era la moglie di Giovanni Falcone e che era morta con lui nella strage di Capaci, il 23 maggio 1992. Con il libro “Il mio silenzio è una stella” di Sabrina Pisu ho scoperto che era prima di tutto una magistrata di grande valore: l’unica giudice donna uccisa dalla mafia in Italia.',
							'Per oltre sedici anni ha lavorato come sostituto procuratore al Tribunale per i minorenni di Palermo, cercando di recuperare i ragazzi finiti nel carcere minorile, molti dei quali figli di mafiosi. Il suo obiettivo non era solo punire, ma dare a quei ragazzi una possibilità diversa da quella che la mafia aveva scelto per loro.'
						]
					},
					{
						titolo: 'Una giudice coraggiosa',
						paragrafi: [
							'Successivamente Morvillo ha seguito processi importanti contro la mafia, come quello a carico di Vito Ciancimino, ex sindaco di Palermo legato a Cosa Nostra. Sapeva bene i rischi che correva, sia per il suo lavoro sia per quello del marito, ma non ha mai fatto un passo indietro.',
							'Il titolo del libro mi ha colpito molto: Francesca era una persona riservata, che preferiva i fatti alle parole. Il suo “silenzio” non era debolezza, ma impegno quotidiano: una luce discreta che, come una stella, continua a indicare la strada anche dopo la sua morte.'
						]
					},
					{
						titolo: 'Perché ricordarla',
						paragrafi: [
							'La storia di Francesca Morvillo mi ha insegnato che dietro le grandi stragi ci sono persone con una vita, un lavoro e delle idee, e che spesso le donne vengono ricordate solo come mogli o madri di qualcuno. Ridarle il suo nome e il suo ruolo è già un atto di giustizia e di memoria.'
						]
					}
				],
				riflessione:
					'Questo argomento mi ha fatto riflettere su come raccontiamo la storia: per anni Francesca Morvillo è stata quasi invisibile, schiacciata dalla definizione di “moglie di”. Ora che sono in quinta capisco che conoscere queste storie serve anche a questo: a restituire dignità a chi ha servito lo Stato fino in fondo.',
				collegamenti: [
					{
						etichetta: 'Video visto in classe sulla giudice Morvillo',
						href: 'https://www.youtube.com/watch?v=xCkwu6R7fdg'
					}
				]
			},
			{
				slug: 'agende-rosse',
				icona: '📕',
				materia: 'Italiano',
				titolo: 'Agende Rosse',
				sottotitolo: 'Il ricordo di Paolo Borsellino e l’azione civile',
				descrizione:
					'In terza abbiamo incontrato il movimento Agende Rosse e ho scritto una relazione su Paolo Borsellino e sulla sua agenda scomparsa dopo la strage di via D’Amelio.',
				concetti: ['Paolo Borsellino', 'Giovanni Domè', 'Memoria attiva', 'Verità e giustizia'],
				immagine: {
					src: '/images/agende-rosse.webp',
					alt: 'Manifestazione del movimento Agende Rosse con le agende rosse alzate',
					didascalia: 'Una manifestazione del movimento Agende Rosse: le agende alzate sono il simbolo della richiesta di verità.',
					fonte: 'Vita.it',
					fonteUrl: 'https://www.vita.it/tag/scuola/page/34/'
				},
				sezioni: [
					{
						titolo: 'L’incontro a scuola',
						paragrafi: [
							'Durante un’iniziativa scolastica sulla legalità abbiamo esaminato il tema delle Agende Rosse, connesso alla figura del giudice Paolo Borsellino e alla sua battaglia contro la mafia. L’attività si è svolta in aula, attraverso materiali audiovisivi, testimonianze e l’intervento di Giovanni Domè, educatore e attivista del movimento.',
							'Domè ci ha parlato con grande passione della figura di Borsellino, del clima di paura che si respirava a Palermo negli anni Novanta e dell’importanza di non restare indifferenti. Ci ha spiegato che ancora oggi è necessario alimentare la memoria nelle scuole, tra i giovani, perché la mafia non si combatte solo con la repressione, ma anche con la cultura, la conoscenza e l’esempio.'
						]
					},
					{
						titolo: 'L’agenda scomparsa',
						paragrafi: [
							'L’espressione “Agende Rosse” si riferisce all’agenda personale di Paolo Borsellino, scomparsa dopo l’attentato del 19 luglio 1992 in via D’Amelio, a Palermo, in cui persero la vita il giudice e cinque agenti della sua scorta. L’agenda conteneva annotazioni importanti relative a indagini complesse, e la sua scomparsa è diventata un simbolo delle verità ancora nascoste.',
							'Borsellino è stato un giudice coerente e coraggioso, fedele ai suoi ideali fino alla fine. La sua morte non è stata inutile: ha lasciato un’eredità morale che ha spinto molti, specialmente i giovani, a impegnarsi per la verità e la legalità. Fondamentale è anche il ruolo del movimento Agende Rosse, fondato dal fratello Salvatore, che promuove manifestazioni e incontri per tenere vivo il ricordo di Paolo e pretendere giustizia.'
						]
					},
					{
						titolo: 'Considerazioni personali',
						paragrafi: [
							'Questo incontro mi ha toccato nel profondo. Non si è trattato solo di imparare un pezzo della storia d’Italia, ma di capire che la legalità è una responsabilità di tutti. Le parole di Giovanni Domè mi hanno colpito: lui non era solo un testimone, ma una persona che vive ancora oggi la memoria come una missione educativa.',
							'La vicenda dell’agenda rossa mi ha sconvolto: sapere che dopo così tanti anni non è stata ancora ritrovata, e che ci sono ancora molte verità da svelare, fa capire quanto sia difficile ma essenziale il cammino verso la giustizia. Adesso so che ricordare non è sufficiente: bisogna anche parlare, studiare, scegliere da che parte schierarsi.'
						]
					}
				],
				riflessione:
					'Tirando le somme, posso dire che l’esperienza con le Agende Rosse mi ha davvero aperto gli occhi su cosa significhi essere un cittadino attivo. Ho capito che tenere vivo il ricordo di chi è stato ucciso dalla mafia, come Falcone e Borsellino, richiede impegno, costanza e informazione. Come diceva Salvatore Borsellino: “La verità è come l’acqua: può essere nascosta, ma prima o poi viene fuori.”',
				materiali: [
					{ etichetta: 'La mia relazione (PDF)', href: '/materiali/Bianchi_AgendeRosse.pdf' },
					{ etichetta: 'La mia relazione (Word)', href: '/materiali/Bianchi_AgendeRosse.docx' }
				]
			},
			{
				slug: 'codice-fiscale',
				icona: '🧾',
				materia: 'Informatica',
				titolo: 'Calcolatore di Codice Fiscale',
				sottotitolo: 'Un programma in C per la cittadinanza digitale',
				descrizione:
					'In terza, in Informatica, ho realizzato un programma in linguaggio C che calcola il codice fiscale a partire dai dati anagrafici, con tanto di pagina web di presentazione.',
				concetti: ['Linguaggio C', 'Funzioni e puntatori', 'File', 'Cittadinanza digitale'],
				immagine: {
					src: '/images/codice-fiscale.jpg',
					alt: 'Tessera sanitaria italiana con il codice fiscale',
					didascalia: 'La tessera sanitaria, su cui è riportato il codice fiscale: l’immagine che ho usato nella pagina web del progetto.',
					fonte: 'Materiale del mio progetto'
				},
				sezioni: [
					{
						titolo: 'Il progetto',
						paragrafi: [
							'Nell’anno scolastico 2024-2025, in Informatica, abbiamo studiato le basi del linguaggio C arrivando a puntatori e file. Per mettere in pratica quello che avevamo imparato, ho sviluppato un progetto di Educazione Civica: un calcolatore di codice fiscale.',
							'Il codice fiscale è il codice che identifica in modo univoco ogni persona nei rapporti con gli enti e le amministrazioni pubbliche: per le persone fisiche è composto da 16 caratteri alfanumerici e viene attribuito alla nascita. È lo stesso codice che troviamo sulla tessera sanitaria e che usiamo per quasi tutti i servizi pubblici.'
						]
					},
					{
						titolo: 'Come ho realizzato il programma',
						paragrafi: [
							'Per rendere il programma ordinato ho diviso il lavoro in funzioni, ognuna con un compito preciso: estrarre le consonanti e le vocali da nome e cognome, calcolare l’anno, il mese e il giorno di nascita in codice, cercare il codice catastale del comune in un file di testo (comuni.txt) e infine calcolare la lettera di controllo, l’ultimo carattere del codice fiscale.',
							'Ho usato anche i puntatori, che all’inizio mi sembravano l’argomento più difficile di Informatica, per gestire i dati nelle funzioni. Oltre al programma in C ho creato una pagina web di presentazione del progetto, con la spiegazione di cos’è il codice fiscale e di come viene creato.'
						]
					},
					{
						titolo: 'Il legame con l’Educazione Civica',
						paragrafi: [
							'Questo progetto mi ha fatto capire che l’informatica e la cittadinanza sono collegate: dietro un semplice codice di 16 caratteri c’è il funzionamento dello Stato, dai servizi sanitari alle tasse. Saper usare la tecnologia per capire e semplificare questi meccanismi è parte dell’essere cittadini digitali consapevoli.'
						]
					}
				],
				riflessione:
					'Ripensandoci ora che sono in quinta, questo è stato uno dei primi progetti “veri” che ho realizzato: un programma che risolve un problema concreto della vita quotidiana. Mi ha insegnato che programmare non significa solo scrivere codice, ma capire le regole di un sistema e tradurle in un algoritmo.',
				materiali: [
					{
						etichetta: 'Scarica il progetto (programma C + pagina web)',
						href: '/materiali/Progetto_Codice_Fiscale.zip'
					}
				]
			}
,
			{
				slug: 'password-security',
				icona: '🔐',
				materia: 'TPSI e Sistemi',
				titolo: 'Password Security',
				sottotitolo: 'Proteggere i propri account (slide e relazione)',
				descrizione:
					'In terza, in TPSI e Sistemi, ho lavorato sulla sicurezza delle password, con slide e relazione: come vengono attaccati gli account e come difendersi.',
				concetti: ['Password', 'Autenticazione a due fattori', 'Phishing', 'Password manager', 'Privacy'],
				immagine: {
					src: '/images/password-security.png',
					alt: 'Illustrazione di una password protetta da un lucchetto',
					didascalia: 'Una password è la chiave dei nostri account: se è debole o riutilizzata, la porta resta aperta.',
					fonte: 'Wikimedia Commons',
					fonteUrl: 'https://en.wikibooks.org/wiki/File:Password.svg'
				},
				sezioni: [
					{
						titolo: 'Il lavoro svolto',
						paragrafi: [
							'In terza, in TPSI e Sistemi, ho approfondito la sicurezza delle password preparando slide e una relazione. Prima di quel lavoro usavo password simili per quasi tutti gli account, come fanno in tanti: è comodo, ma è proprio l’errore più pericoloso.',
							'Ho studiato come avvengono gli attacchi più comuni: gli attacchi a dizionario e a forza bruta, che provano milioni di combinazioni; il credential stuffing, che riutilizza password rubate da altri siti; e il phishing, che non attacca il computer ma la persona, convincendola a consegnare le proprie credenziali.'
						]
					},
					{
						titolo: 'Come proteggersi',
						paragrafi: [
							'Le difese sono semplici ma vanno applicate tutte: password lunghe e diverse per ogni servizio, meglio se sono frasi; un password manager per non doverle ricordare tutte; e soprattutto l’autenticazione a due fattori, che aggiunge un secondo controllo anche se la password viene rubata.',
							'La parte tecnica è solo metà del problema: l’altra metà siamo noi. Controllare l’indirizzo di chi ci scrive, non cliccare link sospetti e non inserire credenziali da pagine raggiunte tramite messaggi sono abitudini di cittadinanza digitale.'
						]
					}
				],
				riflessione:
					'Da quel lavoro ho cambiato le mie abitudini: password diverse, gestore di password e due fattori sugli account importanti. Ora che sono in quinta capisco che la sicurezza informatica non è solo una materia tecnica: è il modo in cui proteggiamo la nostra identità, i nostri dati e la nostra vita online.'
			}
		]
	},
	{
		slug: 'quarta',
		numero: '4°',
		titolo: 'Quarto anno',
		tema: 'Diritti, rispetto e nuove dipendenze',
		descrizione:
			'In quarta il percorso si è spostato sui diritti delle persone e sui problemi della società di oggi: la violenza di genere in Italiano, il libro “L’amore mio non muore” di Roberto Saviano, i progetti Patente e Ludopatia in Informatica, il proibizionismo e i problemi sociali ed etici dell’informatica in Inglese e l’alimentazione in Scienze motorie. È stato l’anno in cui ho capito che l’Educazione Civica parla di cose che succedono intorno a noi, ogni giorno.',
		argomenti: [
			{
				slug: 'violenza-di-genere',
				icona: '👠',
				materia: 'Italiano',
				titolo: 'Violenza di genere',
				sottotitolo: 'Femminicidi e violenza sulle donne',
				descrizione:
					'In quarta ho preparato una relazione e una presentazione sulla violenza sulle donne: le sorelle Mirabal, la giornata del 25 novembre, i simboli della memoria e le leggi italiane.',
				concetti: ['25 novembre', 'Sorelle Mirabal', 'Femminicidio', 'Codice Rosso', '1522'],
				immagine: {
					src: '/images/violenza-di-genere.jpg',
					alt: 'Panchina rossa con rose e un paio di scarpe rosse',
					didascalia: 'Una panchina rossa con le scarpe rosse: i simboli contro la violenza sulle donne.',
					fonte: 'Giornale SM',
					fonteUrl:
						'https://giornalesm.com/misano-adriatico-giornata-internazionale-per-leliminazione-della-violenza-contro-le-donne-da-domani-tre-giornate-ricche-di-appuntamenti/'
				},
				sezioni: [
					{
						titolo: 'Introduzione',
						paragrafi: [
							'La violenza sulle donne è un problema molto grave che esiste da tanto tempo e che ancora oggi succede spesso, anche vicino a noi. Non riguarda solo le botte, ma anche le minacce, gli stupri, le offese e il controllo psicologico: forme di violenza che a volte sono più difficili da riconoscere, ma non per questo meno gravi.'
						]
					},
					{
						titolo: 'Il 25 novembre e le sorelle Mirabal',
						paragrafi: [
							'Il 25 novembre ricorda un fatto successo nel 1960 nella Repubblica Dominicana, durante la dittatura di Trujillo. In quel periodo tre sorelle, chiamate sorelle Mirabal, iniziarono a protestare contro la dittatura e ottennero molto seguito. Per questo il dittatore mandò dei sicari a ucciderle, il 25 novembre 1960. Una quarta sorella si salvò e dopo la loro morte continuò a portare avanti la loro memoria.',
							'Nel 1999 l’ONU ha scelto il 25 novembre come Giornata internazionale per l’eliminazione della violenza contro le donne. Anche l’Unione Europea, con la Convenzione di Istanbul del 2011, si è impegnata a prevenire e combattere la violenza contro le donne.'
						]
					},
					{
						titolo: 'I simboli',
						paragrafi: [
							'Un simbolo importante è la panchina rossa, che rappresenta il sangue e il vuoto lasciato dalle donne uccise: è un luogo di riflessione che oggi si trova in molte città e anche nelle scuole.',
							'Un altro simbolo sono le scarpe rosse: l’idea nasce in Messico, a Ciudad Juárez, con l’installazione “Zapatos Rojos” dell’artista Elina Chauvet, che espose tante paia di scarpe rosse per ricordare le vittime di femminicidio. In Italia esiste anche il numero antiviolenza 1522, gratuito e attivo 24 ore su 24, a cui le vittime possono rivolgersi per chiedere aiuto.'
						]
					},
					{
						titolo: 'Il femminicidio e le leggi',
						paragrafi: [
							'Il termine femminicidio serve a distinguere questi omicidi dagli altri, perché spesso avvengono per motivi di possesso o gelosia, da parte di partner o ex partner. Dal 2013 le pene in Italia sono diventate più severe.',
							'In Italia esiste il Codice Rosso, la legge del 2019 che permette di intervenire rapidamente dopo la denuncia e di proteggere la donna, per esempio con l’allontanamento dell’aggressore e il braccialetto elettronico.'
						]
					},
					{
						titolo: 'Conclusione',
						paragrafi: [
							'Prima degli anni Settanta lo stupro era considerato solo un reato contro la morale e spesso la colpa ricadeva sulla donna. Oggi le cose stanno cambiando, ma è importante continuare a parlarne per combattere la violenza e promuovere il rispetto.',
							'Questo argomento è importante per l’Educazione Civica perché ci aiuta a capire i diritti delle persone e il rispetto tra uomini e donne, a partire dalle relazioni che viviamo ogni giorno.'
						]
					}
				],
				riflessione:
					'Preparando questa relazione ho capito che la violenza di genere non è un fatto privato, ma un problema di tutta la società. Parlarne a scuola serve a riconoscere i segnali di pericolo, anche quelli che sembrano “normali” come il controllo del telefono o la gelosia eccessiva, e a costruire relazioni basate sul rispetto.',
				materiali: [
					{ etichetta: 'Presentazione PDF', href: '/materiali/Violenza_di_Genere.pdf' },
					{ etichetta: 'Presentazione PowerPoint', href: '/materiali/Violenza_di_Genere.pptx' }
				],
				fonti: [
					'Wikipedia — violenza sulle donne e sorelle Mirabal',
					'Sito dell’ONU',
					'Spiegazioni e appunti dati in classe dall’insegnante'
				]
			},
			{
				slug: 'amore-mio-non-muore',
				icona: '📖',
				materia: 'Italiano',
				titolo: '“L’amore mio non muore”',
				sottotitolo: 'Roberto Saviano e la storia di Rossella Casini',
				descrizione:
					'In quarta, in Italiano, abbiamo affrontato “L’amore mio non muore” di Roberto Saviano: la storia vera di Rossella Casini, vittima della ’ndrangheta.',
				concetti: ['Roberto Saviano', 'Rossella Casini', '’Ndrangheta', 'Violenza di genere', 'Memoria'],
				immagine: {
					src: '/images/amore-mio-non-muore.jpg',
					alt: 'Copertina del libro “L’amore mio non muore” di Roberto Saviano, con il volto di Rossella Casini',
					didascalia: 'La copertina del libro: il volto di Rossella Casini, dalla foto del suo libretto universitario.',
					fonte: 'Un libro tira l’altro',
					fonteUrl: 'https://www.unlibrotiralaltroovveroilpassaparoladeilibri.it/lamore-mio-non-muore-roberto-saviano/'
				},
				sezioni: [
					{
						titolo: 'La storia di Rossella Casini',
						paragrafi: [
							'In quarta, in Italiano, abbiamo affrontato “L’amore mio non muore”, il romanzo di Roberto Saviano uscito nel 2025. Racconta la storia vera di Rossella Casini, una studentessa fiorentina di poco più di vent’anni che alla fine degli anni Settanta si innamora di Francesco, uno studente calabrese la cui famiglia è legata a una potente cosca della Piana di Gioia Tauro.',
							'Quando Rossella capisce in che mondo è finita, trova il coraggio di denunciare. Il 22 febbraio 1981 scompare e non viene più ritrovata: lo Stato la riconosce come vittima della ’ndrangheta, ma il suo corpo non è mai stato ritrovato.'
						]
					},
					{
						titolo: 'Perché si collega alla violenza di genere',
						paragrafi: [
							'Questo libro si lega al lavoro sulla violenza di genere: Rossella non è solo una vittima di mafia, è una giovane donna che ha pagato con la vita il tentativo di liberarsi da un legame che la stava distruggendo. Saviano la racconta senza ridurla a un nome in un elenco: le restituisce la sua età, i suoi sogni e il suo coraggio.',
							'Mi ha colpito che di lei resti quasi solo una foto, quella del libretto universitario, che è diventata la copertina del libro. Raccontare la sua storia, quarant’anni dopo, è un modo per non farla sparire una seconda volta.'
						]
					}
				],
				riflessione:
					'In terza avevo conosciuto le vittime di mafia attraverso Falcone, Borsellino e Francesca Morvillo. Con Rossella Casini ho capito che la mafia distrugge anche vite “normali”, lontane dai tribunali e dai giornali. Ora che sono in quinta, per me la memoria non è solo ricordare i nomi famosi: è dare un volto e una storia anche a chi rischiava di essere dimenticato.',
				collegamenti: [
					{
						etichetta: 'Il libro sul sito Einaudi',
						href: 'https://www.einaudi.it/catalogo-libri/narrativa-italiana/narrativa-italiana-contemporanea/lamore-mio-non-muore-roberto-saviano-9788806265175/'
					}
				]
			},
			{
				slug: 'progetto-patente',
				icona: '🚗',
				materia: 'Informatica',
				titolo: 'Progetto Patente in Python',
				sottotitolo: 'Un simulatore per esercitarsi con i quiz della patente',
				descrizione:
					'In quarta, in Informatica, ho realizzato in Python un simulatore per esercitarsi con i quiz dell’esame di teoria della patente.',
				concetti: ['Python', 'Educazione stradale', 'Sicurezza', 'Quiz patente'],
				immagine: {
					src: '/images/progetto-patente.jpg',
					alt: 'Un allievo alla guida durante una lezione, con l’istruttore accanto',
					didascalia: 'Dietro la patente non c’è solo un esame: ci sono regole che proteggono chi sta sulla strada.',
					fonte: 'Bayut',
					fonteUrl: 'https://www.bayut.com/mybayut/ar/%D8%A7%D8%B3%D8%AA%D8%A8%D8%AF%D8%A7%D9%84-%D8%B1%D8%AE%D8%B5%D8%A9-%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D8%AF%D8%A9-%D8%A7%D8%A8%D9%88%D8%B8%D8%A8%D9%8A/'
				},
				sezioni: [
					{
						titolo: 'Il progetto',
						paragrafi: [
							'In quarta, in Informatica, ho realizzato in Python un simulatore per esercitarsi con i quiz della patente di guida. L’idea era usare la programmazione per uno strumento utile davvero: rispondere alle domande, correggere gli errori e ripassare le regole del Codice della Strada.',
							'Rispetto al programma in C del codice fiscale, qui il linguaggio era nuovo e il progetto più vicino alla vita di tutti i giorni: la patente è qualcosa che prima o poi riguarda quasi tutti noi studenti.'
						]
					},
					{
						titolo: 'Il legame con l’Educazione Civica',
						paragrafi: [
							'Le regole della strada sono Educazione Civica in pratica: limiti di velocità, precedenze e divieti non sono burocrazia, sono il modo in cui ci proteggiamo a vicenda. Ogni anno in Italia molte persone muoiono in incidenti stradali, spesso per distrazione, velocità o uso del telefono alla guida.',
							'Prepararsi bene alla teoria significa arrivare alla guida con la testa giusta: conoscere le regole è il primo passo per rispettarle quando si è davvero al volante.'
						]
					}
				],
				riflessione:
					'Ora che sono in quinta e la patente è diventata un obiettivo concreto anche per me, questo progetto mi sembra ancora più sensato: la tecnologia può aiutarci a studiare meglio, ma la responsabilità sulla strada resta nostra.',
				collegamenti: [
					{
						etichetta: 'Repository GitHub del simulatore',
						href: 'https://github.com/EmanueleBianchiDev/Simulatore-Patente-Python'
					}
				]
			},
			{
				slug: 'gioco-dazzardo',
				icona: '🎰',
				materia: 'Informatica',
				titolo: 'Il gioco d’azzardo',
				sottotitolo: 'L’architettura della dipendenza',
				descrizione:
					'In quarta, in Informatica, ho realizzato con i miei compagni una presentazione sulla ludopatia: i meccanismi psicologici e tecnologici che trasformano il gioco in dipendenza.',
				concetti: ['Ludopatia', 'Dopamina', 'Rinforzo intermittente', 'Gioco online', 'Prevenzione'],
				immagine: {
					src: '/images/gioco-dazzardo.jpg',
					alt: 'Slot machine illuminate in una sala giochi',
					didascalia: 'Le slot machine: luci, suoni e vincite imprevedibili sono progettati per tenere agganciato il giocatore.',
					fonte: 'Cittadinanzattiva',
					fonteUrl: 'https://www.cittadinanzattiva.it/notizie/archivio.html?start=775'
				},
				sezioni: [
					{
						titolo: 'Il lavoro di gruppo',
						paragrafi: [
							'In quarta, in Informatica, ho lavorato con Rachele Branda, Gabriele Savio e Jacopo Pandini a una presentazione intitolata “L’architettura della dipendenza: oltre la superficie”. L’obiettivo era capire perché il gioco d’azzardo può diventare una vera dipendenza, la ludopatia, e perché oggi, con smartphone e app, è ancora più pericoloso.',
							'All’inizio pensavo che chi gioca troppo lo facesse solo per i soldi. Studiando l’argomento ho scoperto che dietro ci sono meccanismi precisi, psicologici e tecnologici, progettati apposta per farci continuare a giocare.'
						]
					},
					{
						titolo: 'L’illusione del controllo e la dopamina',
						paragrafi: [
							'Il giocatore patologico si convince di poter controllare il caso: la “quasi vincita” viene interpretata come un segnale che la vincita è vicina, e la fallacia del giocatore fa credere che dopo tante perdite “debba” uscire il numero giusto. Matematicamente è falso: ogni giocata è indipendente dalle altre.',
							'A livello cerebrale, il gioco attiva la dopamina, il neurotrasmettitore del piacere e della motivazione, in modo simile a una droga. Il meccanismo chiave è il rinforzo intermittente: le vincite arrivano in modo imprevedibile, e proprio l’attesa del risultato tiene il cervello agganciato, più della vincita stessa.'
						]
					},
					{
						titolo: 'Chasing, debiti e famiglia',
						paragrafi: [
							'Un fenomeno tipico è il “chasing”, la rincorsa delle perdite: il giocatore continua a giocare per recuperare i soldi persi, entrando in una spirale di debiti in cui il denaro perde il suo valore reale e diventa solo “carburante” per continuare.',
							'La ludopatia non distrugge solo il giocatore, ma l’intera famiglia: bugie, furti e manipolazioni rompono la fiducia, e spesso i familiari che coprono i debiti diventano, senza volerlo, complici della dipendenza.'
						]
					},
					{
						titolo: 'Dal gioco fisico all’online',
						paragrafi: [
							'La parte più vicina a noi studenti è il gioco online: è invisibile, sempre accessibile dallo smartphone e senza il freno sociale di una sala slot. Le app usano algoritmi e big data per capire i momenti di vulnerabilità e inviare bonus gratuiti proprio allora, mentre la gamificazione dei videogiochi abitua anche i minorenni a meccanismi simili a quelli delle slot.',
							'Anche i casinò fisici sono progettati con la stessa logica: niente finestre e niente orologi, per far perdere il senso del tempo; suoni e luci festosi che registrano ogni piccola vincita come un segnale positivo; fiches al posto dei soldi veri, per far dimenticare il valore reale di ciò che si sta perdendo.'
						]
					},
					{
						titolo: 'Uscirne è possibile',
						paragrafi: [
							'La riabilitazione non significa solo smettere di giocare, ma ricostruire una vita senza il bisogno del “picco di adrenalina”: riempire il tempo, affidare temporaneamente le proprie finanze a una persona di fiducia e lavorare su autostima, senso di colpa e vergogna. In Italia esiste anche il Telefono Verde contro il gioco d’azzardo, 800 558822, gratuito e anonimo.'
						]
					}
				],
				riflessione:
					'Questo lavoro mi ha aperto gli occhi: la ludopatia è una tempesta perfetta tra biologia, psicologia e design predatorio. Ora che sono in quinta, quando vedo pubblicità di scommesse o bonus “gratuiti” sui social, so riconoscere i meccanismi che ci sono dietro. Per me questa è cittadinanza digitale: capire come la tecnologia cerca di influenzarci, per non farci usare da lei.',
				materiali: [
					{
						etichetta: 'Presentazione del gruppo (PowerPoint)',
						href: '/materiali/Gioco_d_Azzardo.pptx'
					}
				]
			},
			{
				slug: 'prohibitionism',
				icona: '🍸',
				materia: 'Inglese',
				titolo: 'Prohibitionism',
				sottotitolo: 'Il proibizionismo negli USA (lavoro di inglese)',
				descrizione:
					'In quarta, in Inglese, ho svolto un lavoro sul proibizionismo negli Stati Uniti: gli speakeasy, i gangster come Al Capone e “Il Grande Gatsby”.',
				concetti: ['Prohibition', 'Speakeasy', 'Al Capone', 'The Great Gatsby'],
				immagine: {
					src: '/images/prohibitionism.jpg',
					alt: 'Fotografia d’epoca di Al Capone',
					didascalia: 'Al Capone, il gangster più famoso dell’era del proibizionismo.',
					fonte: 'The Mob Museum',
					fonteUrl: 'https://prohibition.themobmuseum.org/'
				},
				sezioni: [
					{
						titolo: 'Introduction',
						paragrafi: [
							'In 1920, the USA made a law. The law said no alcohol. People call this time Prohibition. The law made some people happy, but many people broke it.',
							'Nel 1920 gli USA approvarono una legge che vietava l’alcol: è il periodo del proibizionismo. La legge rese felici alcune persone, ma molti la violarono.'
						]
					},
					{
						titolo: 'Speakeasies and parties',
						paragrafi: [
							'Many people opened secret bars called speakeasies. People went there to drink alcohol and dance. The police tried to stop them, but it was hard.',
							'Molte persone aprirono bar segreti, gli speakeasy, dove si beveva e si ballava. La polizia cercava di fermarli, ma era difficile.'
						]
					},
					{
						titolo: 'Gangsters',
						paragrafi: [
							'Some people made money with illegal alcohol: they were gangsters. One famous gangster was Al Capone. Gangsters fought for power and made cities dangerous.',
							'Alcune persone guadagnavano con l’alcol illegale: i gangster, come il famoso Al Capone. Si combattevano per il potere e rendevano le città pericolose. Questo mi ha ricordato il percorso sulla mafia fatto in terza: quando un’attività viene vietata ma la domanda resta, la criminalità organizzata è pronta a prendersi quel mercato.'
						]
					},
					{
						titolo: 'End of Prohibition',
						paragrafi: [
							'Prohibition finished in 1933. People wanted alcohol back, so the USA made a new law. People could drink again, but with rules.',
							'Il proibizionismo finì nel 1933: gli USA approvarono una nuova legge e si poté bere di nuovo, ma con delle regole.'
						]
					},
					{
						titolo: 'The Great Gatsby',
						paragrafi: [
							'The book “The Great Gatsby” shows this time: people drink and party a lot. It is a rich world, but with many problems. The book is about dreams and money, not just alcohol.',
							'Il libro “Il Grande Gatsby” mostra quel periodo: feste e alcol in un mondo ricco ma pieno di problemi. Parla di sogni e denaro, non solo di alcol.'
						]
					}
				],
				riflessione:
					'Il proibizionismo mi ha insegnato che una legge, da sola, non basta: se i cittadini non la condividono, nasce un mercato illegale che arricchisce i criminali. È una lezione ancora attuale, e si collega a tutto il percorso sulla legalità iniziato in terza.',
				fonti: [
					'Wikipedia — Prohibition negli Stati Uniti, Al Capone, Great Gatsby',
					'Appunti di storia in classe',
					'Brevi articoli storici online'
				]
			}
,
			{
				slug: 'social-ethical-problems-it',
				icona: '🌐',
				materia: 'Inglese',
				titolo: 'Social and Ethical Problems in IT',
				sottotitolo: 'I problemi sociali ed etici dell’informatica (lavoro di inglese)',
				descrizione:
					'In quarta, in Inglese, ho affrontato i problemi sociali ed etici legati alla tecnologia: privacy, sorveglianza, dipendenza dai social e intelligenza artificiale.',
				concetti: ['Privacy', 'Surveillance', 'Social media', 'Artificial intelligence', 'Digital divide'],
				immagine: {
					src: '/images/social-ethical-it.jpg',
					alt: 'Una telecamera di sorveglianza',
					didascalia: 'Tra sicurezza e privacy: quanto controllo siamo disposti ad accettare?',
					fonte: 'Wikimedia Commons',
					fonteUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Segurtasun-kamera.jpg/960px-Segurtasun-kamera.jpg'
				},
				sezioni: [
					{
						titolo: 'Technology changes society',
						paragrafi: [
							'In quarta, in Inglese, abbiamo affrontato i “social and ethical problems” dell’informatica: i problemi che la tecnologia crea nella società e le scelte morali che ci chiede di fare.',
							'Technology is not neutral: every app, platform and algorithm has effects on people’s lives. The question is not only “can we build it?”, but also “should we build it, and how?”.'
						]
					},
					{
						titolo: 'Privacy e sorveglianza',
						paragrafi: [
							'Il tema che mi ha colpito di più è la privacy. Ogni giorno lasciamo dati ovunque: posizione, ricerche, foto, abitudini. Le aziende li usano per la pubblicità mirata e gli Stati per la sicurezza, ma il confine tra protezione e sorveglianza è sottile.',
							'Si collega al lavoro sulla sicurezza delle password fatto in terza: proteggere i propri account è importante, ma non basta se poi regaliamo i nostri dati senza leggere cosa accettiamo.'
						]
					},
					{
						titolo: 'Social, dipendenza e intelligenza artificiale',
						paragrafi: [
							'Altri problemi affrontati sono la dipendenza dai social network, progettati per tenerci incollati allo schermo, la disinformazione che si diffonde più veloce delle notizie vere e il divario digitale tra chi ha accesso alla tecnologia e chi no.',
							'E poi l’intelligenza artificiale: può aiutare in medicina, scuola e lavoro, ma solleva domande su posti di lavoro, responsabilità degli errori e contenuti falsi sempre più realistici.'
						]
					}
				],
				riflessione:
					'Questo lavoro mi ha fatto vedere l’informatica da un altro punto di vista: non solo come materia tecnica, ma come forza che cambia la società. Ora che sono in quinta e voglio lavorare in questo campo, penso che un buon informatico debba chiedersi anche quali conseguenze hanno le cose che costruisce.'
			},
			{
				slug: 'alimentazione',
				icona: '🥗',
				materia: 'Scienze motorie',
				titolo: 'Alimentazione',
				sottotitolo: 'Mangiare bene per stare bene',
				descrizione:
					'In quarta, in Scienze motorie, abbiamo affrontato il tema dell’alimentazione: nutrienti, dieta equilibrata e rapporto tra cibo, sport e salute.',
				concetti: ['Nutrienti', 'Dieta mediterranea', 'Sport', 'Salute', 'Prevenzione'],
				immagine: {
					src: '/images/alimentazione.jpg',
					alt: 'Alimenti tipici della dieta mediterranea: pesce, verdure, frutta e cereali',
					didascalia: 'La dieta mediterranea: varietà, stagionalità e prodotti semplici.',
					fonte: 'LiveWell Magazine',
					fonteUrl: 'https://livewellmagazine.org/author/amelie/page/50/'
				},
				sezioni: [
					{
						titolo: 'I nutrienti',
						paragrafi: [
							'In quarta, in Scienze motorie, abbiamo studiato l’alimentazione partendo dai nutrienti: carboidrati, proteine e grassi ci danno energia e materiali per costruire il corpo, mentre vitamine, sali minerali e acqua regolano tutte le funzioni vitali.',
							'Nessun alimento da solo basta: una dieta equilibrata deve contenere tutti i nutrienti nelle giuste proporzioni, come mostra la piramide alimentare.'
						]
					},
					{
						titolo: 'Cibo, sport e salute',
						paragrafi: [
							'Il legame con lo sport è diretto: chi si allena ha bisogno di più energia, di proteine per i muscoli e di idratazione costante. Ma vale anche al contrario: mangiare male, con troppi zuccheri, grassi e cibi ultra-processati, aumenta il rischio di obesità, diabete e malattie cardiovascolari.',
							'La dieta mediterranea, tipica dell’Italia, è considerata uno dei modelli alimentari più sani: cereali, legumi, verdura, frutta, olio d’oliva e pesce, con poca carne rossa.'
						]
					}
				],
				riflessione:
					'Per me questo argomento è Educazione Civica perché la salute è un diritto, ma anche una responsabilità: verso noi stessi e verso il sistema sanitario di tutti. Ora che sono in quinta, tra scuola e attività da animatore, cerco di stare più attento a cosa mangio: l’energia per fare tutto viene anche da lì.'
			}
		]
	},
	{
		slug: 'quinta',
		numero: '5°',
		titolo: 'Quinto anno',
		tema: 'Percorso in corso',
		descrizione:
			'Sono in quinta e il percorso di Educazione Civica di quest’anno è ancora in corso: gli argomenti svolti verranno aggiunti in questa sezione man mano che li affronteremo in classe, in vista dell’Esame di Stato.',
		argomenti: []
	}
];

// ---------- Funzioni di aiuto usate dalle pagine ----------

export function trovaAnno(slug) {
	return anni.find((anno) => anno.slug === slug);
}

export function trovaArgomento(slugAnno, slugArgomento) {
	const anno = trovaAnno(slugAnno);
	if (!anno) return undefined;
	const argomento = anno.argomenti.find((a) => a.slug === slugArgomento);
	return argomento ? { anno, argomento } : undefined;
}

export const tuttiGliArgomenti = anni.flatMap((anno) =>
	anno.argomenti.map((argomento) => ({ anno, argomento }))
);
