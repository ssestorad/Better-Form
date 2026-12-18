import type { ContentLocale } from "../types";

export const EXERCISES: ContentLocale["exercises"] = {
	"bench-press": {
		"name": "Bench press",
		"about": "Un esercizio fondamentale di spinta per la parte superiore del corpo. Fa lavorare principalmente il petto, con l'aiuto dei tricipiti e della parte anteriore delle spalle.",
		"how": [
			"Tirare le scapole indietro e verso il basso, con i piedi ben saldi sul pavimento.",
			"Abbassare la barra sotto controllo fino alla parte inferiore del torace, con i gomiti a circa 45–70° dal corpo.",
			"Premi sulle spalle, tieni i polsi dritti sopra i gomiti.",
			"Esegui serie pesanti con uno spotter o con le braccia di sicurezza."
		],
		"mistakes": [
			"Facendo rimbalzare la barra sul petto.",
			"Gomiti ad angolo retto rispetto al corpo: stress inutile sulle spalle.",
			"Sollevare i fianchi dalla panca."
		]
	},
	"incline-bench-press": {
		"name": "Panca inclinata con bilanciere",
		"about": "Una panca con lo schienale sollevato. Funziona maggiormente sulla parte superiore del torace e sulle spalle.",
		"how": [
			"Impostare lo schienale su circa 30–45°.",
			"Scapole tirate indietro, abbassare la barra nella parte superiore del torace.",
			"Premi sulle spalle; la parte bassa della schiena rimane sulla panca."
		],
		"mistakes": [
			"Uno schienale troppo ripido si trasforma in una pressa per le spalle.",
			"Inarcare la parte bassa della schiena per sollevare di più."
		]
	},
	"dumbbell-bench-press": {
		"name": "Distensioni su panca piana con manubri",
		"about": "Una variante della panca con manubri. Ogni braccio funziona da solo, il che aiuta a livellare le differenze tra i lati e consente una maggiore libertà di movimento.",
		"how": [
			"I manubri iniziano sopra il petto, con le scapole tirate indietro.",
			"Abbassateli ai lati del petto, con i gomiti leggermente verso l'interno.",
			"Premi su; non sbattere insieme i manubri in alto."
		],
		"mistakes": [
			"Abbassarsi troppo in profondità così da tirare sulle spalle.",
			"Polsi instabili – il manubrio traballa."
		]
	},
	"dumbbell-fly": {
		"name": "Croci con manubri",
		"about": "Un esercizio di isolamento per il torace in posizione allungata. Fatto con un peso più leggero e sotto controllo.",
		"how": [
			"Gomiti leggermente piegati; l'angolo rimane lo stesso ovunque.",
			"Abbassati lateralmente solo finché senti un allungamento del torace senza dolore alla spalla.",
			"Riporta i pesi sopra il petto formando un arco."
		],
		"mistakes": [
			"Un peso troppo pesante: il movimento si trasforma in una pressa.",
			"Gomiti bloccati e abbassamento troppo profondo."
		]
	},
	"overhead-press": {
		"name": "Overhead press",
		"about": "La pressa per spalle in piedi di base. Fa lavorare anche i tricipiti e il core, che deve mantenere il busto rinforzato.",
		"how": [
			"Stai con i piedi alla larghezza delle spalle, rinforza il core e i glutei.",
			"Premi la barra verso l'alto, vicino al viso; in alto muovi leggermente la testa sotto la barra.",
			"Non inarcare la parte bassa della schiena: se necessario, riduci il peso."
		],
		"mistakes": [
			"Appoggiarsi all'indietro e inarcare la parte bassa della schiena.",
			"Premendo la barra in avanti invece che in alto.",
			"Guidare con le gambe (è un esercizio diverso)."
		]
	},
	"seated-dumbbell-shoulder-press": {
		"name": "Spinte sopra la testa con manubri da seduto",
		"about": "Una pressa per spalle da seduto con supporto per la schiena. È più facile per la parte bassa della schiena che premere in piedi.",
		"how": [
			"Schiena contro lo schienale, manubri all'altezza delle spalle.",
			"Premi verso l'alto, i gomiti leggermente davanti al corpo.",
			"Abbassati sotto controllo fino alle spalle."
		],
		"mistakes": [
			"Sollevare la parte bassa della schiena dallo schienale.",
			"Un movimento abbreviato: i manubri non scendono fino alle spalle."
		]
	},
	"lateral-raise": {
		"name": "Alzate laterali",
		"about": "Un esercizio di isolamento per i deltoidi medi, che danno larghezza alle spalle.",
		"how": [
			"Gomiti leggermente piegati, busto fermo.",
			"Alza le braccia lateralmente all'altezza delle spalle, guidando con i gomiti.",
			"Non oscillare; abbassare lentamente."
		],
		"mistakes": [
			"Oscillare tutto il corpo.",
			"Alzando le spalle alle orecchie: i trapezi prendono il sopravvento.",
			"Manubri troppo pesanti."
		]
	},
	"face-pull": {
		"name": "Face pull",
		"about": "Tirare una corda verso il viso. Rafforza la parte posteriore delle spalle e i muscoli tra le scapole e aiuta la postura.",
		"how": [
			"Cavo all'altezza del viso, corda con entrambe le mani.",
			"Tirare verso il viso, con i gomiti in alto e in fuori; ruotare le mani verso l'esterno alla fine.",
			"Stringi insieme le scapole; il busto non dondola."
		],
		"mistakes": [
			"Un peso troppo pesante e inclinato all'indietro.",
			"Abbassare i gomiti fino a trasformare il movimento in un rematore."
		]
	},
	"back-squat": {
		"name": "Back squat",
		"about": "L'esercizio base per la parte inferiore del corpo. Fa lavorare le cosce e i glutei; il nucleo sostiene il busto.",
		"how": [
			"Barra sui trapezi superiori, piedi alla larghezza delle spalle, dita leggermente in fuori.",
			"Inspira, rinforza il core e scendi, le ginocchia che seguono le dita dei piedi.",
			"Vai più in profondità che puoi solo con la colonna vertebrale neutra e i talloni sul pavimento.",
			"Alzarsi spingendo con tutto il piede, petto in su."
		],
		"mistakes": [
			"Le ginocchia cedono.",
			"Sollevamento dei talloni.",
			"Parte bassa della schiena arrotondata in basso.",
			"Piegarsi in avanti: un “buongiorno” invece di uno squat."
		]
	},
	"front-squat": {
		"name": "Front squat",
		"about": "Uno squat con il bilanciere davanti alle spalle. Carichi maggiormente la parte anteriore delle cosce e richiede un busto eretto.",
		"how": [
			"Barra davanti sulle spalle, gomiti alti.",
			"Il busto rimane più eretto rispetto allo squat posteriore.",
			"Se i gomiti cadono, riduci il peso."
		],
		"mistakes": [
			"Gomiti cadenti e parte superiore della schiena arrotondata.",
			"Tenendo la barra con le mani anziché sulle spalle."
		]
	},
	"deadlift": {
		"name": "Stacco da terra",
		"about": "Sollevare la barra dal pavimento per stare in piedi. Funziona sulla parte posteriore del corpo: glutei, muscoli posteriori della coscia ed erettori spinali.",
		"how": [
			"Barra al centro del piede, presa appena fuori dalle ginocchia.",
			"Schiena neutra, petto in su; rinforza la schiena e gli addominali prima della trazione.",
			"Spingi i piedi sul pavimento, la barra si avvicina alle gambe, i fianchi e le spalle si sollevano insieme.",
			"In cima stai in piedi, non appoggiarti all'indietro."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"La barra lontana dal tuo corpo.",
			"Strappare la sbarra dal pavimento.",
			"Appoggiandosi all'indietro in alto."
		]
	},
	"romanian-deadlift": {
		"name": "Stacco rumeno",
		"about": "Uno stacco dall'alto verso il basso con le ginocchia quasi tese. Colpisce i muscoli posteriori della coscia e i glutei in un allungamento.",
		"how": [
			"Inizia in piedi con la barra, le ginocchia leggermente piegate.",
			"Spingi indietro i fianchi, la barra scivola lungo le cosce, la schiena rimane neutra.",
			"Scendi finché non senti un allungamento nei muscoli posteriori della coscia, quindi torna su spingendo i fianchi in avanti."
		],
		"mistakes": [
			"Arrotondare la schiena per abbassare la barra.",
			"Piegare le ginocchia: diventa uno squat."
		]
	},
	"lunge": {
		"name": "Affondo",
		"about": "Un esercizio con una sola gamba per cosce e glutei. Migliora anche l'equilibrio e uniforma le differenze tra le gambe.",
		"how": [
			"Fai un passo avanti e piega entrambe le ginocchia approssimativamente ad angolo retto.",
			"Il ginocchio anteriore segue le dita dei piedi, il busto è eretto.",
			"Spingi la gamba anteriore per tornare in piedi."
		],
		"mistakes": [
			"Un passo troppo breve.",
			"Il ginocchio anteriore cede.",
			"Inclinare il busto in avanti."
		]
	},
	"bulgarian-split-squat": {
		"name": "Bulgarian split squat",
		"about": "Uno squat su una gamba sola con il piede posteriore su una panca. Un esercizio impegnativo per cosce, glutei e stabilità.",
		"how": [
			"Parte superiore del piede posteriore sulla panca, piede anteriore abbastanza in avanti.",
			"Più in basso, il ginocchio anteriore segue le dita dei piedi.",
			"Alzarsi spingendo con tutto il piede anteriore."
		],
		"mistakes": [
			"Il piede anteriore troppo vicino alla panca.",
			"Spingere con la gamba posteriore."
		]
	},
	"leg-press": {
		"name": "Leg press",
		"about": "Spinta con le gambe alla pressa. Allena cosce e glutei senza richiedere di stabilizzare il busto.",
		"how": [
			"Appoggia i piedi al centro della pedana, alla larghezza delle spalle.",
			"Scendi solo finché la zona lombare rimane a contatto con lo schienale.",
			"Spingi con tutta la pianta del piede ed evita di bloccare bruscamente le ginocchia a fine corsa."
		],
		"mistakes": [
			"Staccare il bacino e la zona lombare dallo schienale.",
			"Estendere di scatto le ginocchia fino a bloccarle.",
			"Lasciare che le ginocchia cedano verso l'interno."
		]
	},
	"leg-extension": {
		"name": "Leg extension",
		"about": "Un esercizio di isolamento meccanico per la parte anteriore delle cosce.",
		"how": [
			"Asse della macchina all'altezza del ginocchio, imbottitura appena sopra le caviglie.",
			"Raddrizza le ginocchia dolcemente, tienile brevemente in alto.",
			"Abbassarsi lentamente, senza oscillare."
		],
		"mistakes": [
			"Oscillare e sollevare i fianchi dal sedile.",
			"Un peso troppo pesante con un movimento a scatti."
		]
	},
	"leg-curl": {
		"name": "Leg curl",
		"about": "Un esercizio di isolamento meccanico per i muscoli posteriori della coscia. In uno studio la versione seduta ha sviluppato più muscoli posteriori della coscia rispetto a quella sdraiata.",
		"how": [
			"Asse della macchina all'altezza del ginocchio, imbottitura sopra i talloni.",
			"Tira i talloni verso i glutei; i tuoi fianchi restano sulla panca.",
			"Abbassare lentamente."
		],
		"mistakes": [
			"Sollevare i fianchi dalla panca.",
			"Metà del range di movimento."
		],
		"aliases": [
			"Leg curl sdraiato",
			"Leg curl seduto"
		]
	},
	"hip-thrust": {
		"name": "Hip thrust",
		"about": "Sollevamento delle anche con bilanciere, schiena appoggiata su una panca. Uno degli esercizi per i glutei più efficaci.",
		"how": [
			"Scapole sulla panca, barra sui fianchi (con imbottitura).",
			"Posiziona i piedi in modo che gli stinchi siano verticali in alto.",
			"Spingi i fianchi verso l'alto attraverso i talloni; nella parte superiore contrai i glutei senza inarcare la parte bassa della schiena."
		],
		"mistakes": [
			"Inarcare la parte bassa della schiena invece di estendere i fianchi.",
			"Piedi troppo lontani o troppo vicini.",
			"Gettare la testa indietro."
		]
	},
	"calf-raise": {
		"name": "Sollevamento sui polpacci",
		"about": "Alzarsi in punta di piedi in piedi. Rafforza i polpacci.",
		"how": [
			"Avampiede su un gradino, talloni liberi.",
			"Lascia cadere i talloni in un allungamento, quindi alzati più in alto che puoi sulle punte dei piedi.",
			"Tieni brevemente in alto, senza rimbalzare."
		],
		"mistakes": [
			"Un movimento breve e rimbalzante.",
			"Piegare le ginocchia."
		]
	},
	"barbell-row": {
		"name": "Rematore con bilanciere",
		"about": "Tirare la barra verso il busto mentre si è piegati. Un esercizio di base per la larghezza e la forza della schiena.",
		"how": [
			"Inclinarsi in avanti di circa 45°, ginocchia leggermente piegate, schiena neutra.",
			"Tirare la barra verso la parte inferiore del torace, portando i gomiti indietro.",
			"Il busto non si solleva durante la trazione."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Oscillare il busto.",
			"Tirare solo con le braccia senza comprimere le scapole."
		]
	},
	"dumbbell-row": {
		"name": "Rematore con manubrio",
		"about": "Rematore a braccio singolo con appoggio su panca. Consente un'ampia gamma di movimenti e risparmia la parte bassa della schiena.",
		"how": [
			"Una mano e un ginocchio sulla panca, schiena piatta.",
			"Tirare il manubrio sull'anca, gomito lungo il corpo.",
			"Nessuna rotazione del busto; abbassare lentamente."
		],
		"mistakes": [
			"Rotazione del busto e oscillazione.",
			"Tirare la spalla fino all'orecchio."
		]
	},
	"lat-pulldown": {
		"name": "Lat machine avanti",
		"about": "Tirare il cavo alto fino al petto. Rafforza i dorsali ed è una buona preparazione per i pull-up.",
		"how": [
			"Impugnatura leggermente più larga delle spalle, cosce bloccate sotto il cuscinetto.",
			"Abbassa le scapole e tira la barra verso la parte superiore del torace.",
			"Non inclinarsi all'indietro o oscillare il busto."
		],
		"mistakes": [
			"Tirare dietro il collo.",
			"Appoggiarsi molto indietro e dondolarsi.",
			"Spalle in alto vicino alle orecchie."
		],
		"aliases": [
			"Lat machine"
		]
	},
	"seated-cable-row": {
		"name": "Rematore al cavo da seduto",
		"about": "Tirare il cavo basso verso lo stomaco. Rafforza la parte centrale della schiena e i dorsali.",
		"how": [
			"Sedersi con le ginocchia leggermente piegate e la schiena dritta.",
			"Tirare la maniglia verso lo stomaco, avvicinando le scapole.",
			"Il busto non oscilla avanti e indietro."
		],
		"mistakes": [
			"Oscillare il busto.",
			"Arrotondando la schiena sulla via del ritorno."
		],
		"aliases": [
			"Rematore al cavo",
			"Pulley basso"
		]
	},
	"shrug": {
		"name": "Scrollate",
		"about": "Alzare le spalle con un carico. Rafforza i trapezi superiori.",
		"how": [
			"Tieni un bilanciere o dei manubri lungo i fianchi, con le braccia tese.",
			"Solleva le spalle fino alle orecchie e tienile in alto.",
			"Non alzare le spalle."
		],
		"mistakes": [
			"Roteare le spalle.",
			"Piegare i gomiti."
		]
	},
	"biceps-curl": {
		"name": "Curl per bicipiti",
		"about": "Curling con bilanciere o manubri piegando il gomito. L'esercizio base per i bicipiti.",
		"how": [
			"Gomiti lungo i fianchi, polsi dritti.",
			"Sollevare muovendo solo i gomiti, senza oscillare il busto.",
			"Abbassarsi lentamente fino all'estensione completa."
		],
		"mistakes": [
			"Oscillare il busto.",
			"Gomiti che vanno alla deriva in avanti.",
			"Metà del range di movimento."
		]
	},
	"hammer-curl": {
		"name": "Curl a martello",
		"about": "Un curl con manubri con il pollice in alto. Oltre ai bicipiti fa lavorare di più gli avambracci.",
		"how": [
			"Manubri con presa neutra (pollice in alto).",
			"Gomiti lungo i fianchi, sollevare senza oscillare.",
			"Abbassare lentamente."
		],
		"mistakes": [
			"Oscillare il busto.",
			"Torcendo i polsi."
		]
	},
	"triceps-pushdown": {
		"name": "Triceps pushdown",
		"about": "Raddrizzare i gomiti su un cavo alto. Un esercizio di isolamento per i tricipiti.",
		"how": [
			"Gomiti lungo i fianchi e immobili.",
			"Spingere verso il basso fino a raggiungere i gomiti dritti, tenere brevemente la posizione in basso.",
			"Torna a formare un angolo retto ai gomiti."
		],
		"mistakes": [
			"Gomiti che si muovono avanti e indietro.",
			"Appoggiare il peso del corpo sul cavo."
		]
	},
	"skull-crusher": {
		"name": "Skull crusher",
		"about": "Raddrizzare i gomiti sdraiati con una barra. Un esercizio per i tricipiti con una vasta gamma di movimento.",
		"how": [
			"Sdraiato su una panca, barra sopra le spalle, gomiti rivolti verso il soffitto.",
			"Abbassarsi sulla fronte o dietro la testa, muovendosi solo sui gomiti.",
			"Raddrizzarsi; i gomiti non si allargano."
		],
		"mistakes": [
			"Gomiti che si allargano.",
			"Un peso troppo pesante: i gomiti fanno male."
		]
	},
	"farmer-s-walk": {
		"name": "Farmer's walk",
		"about": "Camminare con pesi pesanti tra le mani. Rafforza la presa, i trapezi e il rinforzo di tutto il corpo.",
		"how": [
			"Manubri pesanti o kettlebell tra le mani, postura alta.",
			"Spalle abbassate, core rinforzato.",
			"Passi brevi e regolari senza oscillazioni laterali."
		],
		"mistakes": [
			"Una schiena arrotondata quando si sollevano i pesi.",
			"Appoggiato ai lati."
		]
	},
	"close-grip-bench-press": {
		"name": "Panca piana a presa stretta",
		"about": "Una panca con presa alla larghezza delle spalle. Sposta più lavoro sui tricipiti.",
		"how": [
			"Presa alla larghezza delle spalle, scapole tirate indietro.",
			"Abbassa la barra fino alla parte inferiore del torace, con i gomiti vicini al corpo.",
			"Premere verso l'alto per bloccare."
		],
		"mistakes": [
			"Una presa troppo stretta – sollecita i polsi.",
			"Gomiti in fuori ai lati."
		]
	},
	"sumo-deadlift": {
		"name": "Stacco sumo",
		"about": "Uno stacco con una posizione ampia e la presa tra le ginocchia. Fa lavorare di più le cosce e i glutei e mantiene il busto più eretto.",
		"how": [
			"Posizione ampia, punte in fuori, presa tra le ginocchia.",
			"Spingi le ginocchia sopra le punte dei piedi, petto in alto, schiena in posizione neutra.",
			"Spingi i piedi sul pavimento ed estendi i fianchi."
		],
		"mistakes": [
			"Le ginocchia cedono.",
			"Fianchi che si alzano davanti al bar."
		]
	},
	"good-morning": {
		"name": "Good morning",
		"about": "Piegarsi in avanti con una barra sulla schiena. Rafforza i muscoli posteriori della coscia, i glutei e gli erettori spinali. Fatto con un peso più leggero.",
		"how": [
			"Barra sui trapezi, ginocchia leggermente piegate.",
			"Spingi indietro i fianchi e piegati in avanti con la schiena neutra.",
			"Torna su spingendo i fianchi in avanti."
		],
		"mistakes": [
			"Arrotondamento della schiena.",
			"Un peso troppo pesante.",
			"Piegare le ginocchia invece di fare perno sui fianchi."
		]
	},
	"reverse-fly": {
		"name": "Croci inverse",
		"about": "Sollevare i manubri lateralmente stando piegati. Mira alle spalle posteriori.",
		"how": [
			"Piegati in avanti con la schiena piatta o appoggia il petto su una panca.",
			"Alza le braccia lateralmente, i gomiti leggermente piegati.",
			"Tieni brevemente in alto, abbassa lentamente."
		],
		"mistakes": [
			"Oscillare il busto.",
			"Tirare con i trapezi – spalle alle orecchie."
		]
	},
	"front-raise": {
		"name": "Alzate frontali",
		"about": "Alzare le braccia davanti al corpo. Un esercizio di isolamento per le spalle anteriori.",
		"how": [
			"Manubri davanti alle cosce, gomiti leggermente piegati.",
			"Alza le braccia davanti a te all'altezza delle spalle.",
			"Abbassarsi lentamente, senza oscillare."
		],
		"mistakes": [
			"Oscillare e appoggiarsi all'indietro.",
			"Sollevamento sopra l'altezza delle spalle con un peso elevato."
		]
	},
	"cable-crossover": {
		"name": "Cable crossover",
		"about": "Tirare insieme i cavi davanti al corpo. Un esercizio di isolamento per il torace con tensione costante.",
		"how": [
			"Mettersi tra i cavi, piegarsi leggermente in avanti, i gomiti leggermente piegati.",
			"Unisci le mani formando un arco davanti al corpo.",
			"Ritorna lentamente all'allungamento del torace."
		],
		"mistakes": [
			"Premere invece di tirare insieme: i tricipiti prendono il sopravvento.",
			"Spalle che rotolano in avanti."
		]
	},
	"cable-crunch": {
		"name": "Crunch al cavo",
		"about": "Crunch in ginocchio con un cavo alto. Consente di aggiungere carico per gli addominali.",
		"how": [
			"Inginocchiati sotto il cavo, corda vicino alla testa.",
			"Fletti la colonna vertebrale: porta il petto verso il bacino.",
			"Ritorna lentamente; i tuoi fianchi rimangono a posto."
		],
		"mistakes": [
			"Tirare con le braccia.",
			"Muoversi sui fianchi anziché sulla colonna vertebrale."
		]
	},
	"cable-woodchop": {
		"name": "Cable woodchop",
		"about": "Ruotare il busto con un cavo diagonalmente attraverso il corpo. Rafforza gli obliqui.",
		"how": [
			"Mettiti di lato rispetto al cavo, con le braccia quasi tese.",
			"Tira in diagonale attraverso il corpo, ruotando il busto e i fianchi.",
			"Ritorno sotto controllo."
		],
		"mistakes": [
			"Muovendo solo le braccia.",
			"Una schiena arrotondata."
		]
	},
	"back-extension": {
		"name": "Estensioni del busto",
		"about": "Sollevare il busto su una panca per l'estensione della schiena. Rafforza gli erettori spinali, i glutei e i muscoli posteriori della coscia.",
		"how": [
			"Imbottitura sotto i fianchi, piedi ancorati.",
			"Abbassa il busto con la schiena piatta.",
			"Alzati in linea con le gambe, non più in alto."
		],
		"mistakes": [
			"Inarcarsi sopra il livello del corpo.",
			"Oscillante."
		]
	},
	"box-step-up": {
		"name": "Box step-up",
		"about": "Salire su una superficie rialzata. Un esercizio con una sola gamba per cosce e glutei che non grava sulle ginocchia.",
		"how": [
			"Metti tutto il piede sulla scatola.",
			"Salire spingendo con la gamba anteriore, con il busto eretto.",
			"Scendere lentamente con la stessa gamba."
		],
		"mistakes": [
			"Spingere con la gamba posteriore.",
			"Il ginocchio cede."
		]
	},
	"push-up": {
		"name": "Piegamenti sulle braccia",
		"about": "L'esercizio di base a corpo libero per petto, tricipiti e spalle. Sollevi circa 64 % del tuo peso corporeo (Ebben 2011).",
		"how": [
			"Mani leggermente più larghe delle spalle, corpo in linea dalla testa ai talloni.",
			"Sostieni addominali e glutei, gomiti a circa 45° dal corpo.",
			"Petto appena sopra il pavimento, quindi premi verso l'alto per bloccare."
		],
		"mistakes": [
			"Fianchi cadenti o sporgenti.",
			"Metà del range di movimento.",
			"Gomiti ad angolo retto rispetto al corpo.",
			"La testa spinta in avanti."
		],
		"aliases": [
			"Flessioni"
		]
	},
	"knee-push-up": {
		"name": "Piegamenti sulle ginocchia",
		"about": "Una variante push-up più semplice supportata sulle ginocchia. Buono per i principianti e per finire un set.",
		"how": [
			"Ginocchia sul tappetino, corpo in linea dalla testa alle ginocchia.",
			"Tecnica come per le flessioni, solo con meno carico."
		],
		"mistakes": [
			"Fianchi sporgenti: il corpo non è in linea.",
			"Metà del range di movimento."
		]
	},
	"incline-push-up": {
		"name": "Piegamenti con mani rialzate",
		"about": "Un push-up con le mani su una panca o un tavolo. Più alte sono le tue mani, più facile è.",
		"how": [
			"Mani su una panca o un tavolo: più in alto, più facile.",
			"Corpo in linea, abbassa il petto fino al bordo."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"Un supporto instabile."
		]
	},
	"decline-push-up": {
		"name": "Piegamenti con piedi rialzati",
		"about": "Una variante di push-up più difficile con i piedi su una panca. Carichi di più la parte superiore del torace e le spalle.",
		"how": [
			"Piedi su una panca, mani sul pavimento.",
			"Corpo in linea, non lasciare che i fianchi si abbassino.",
			"Carichi di più la parte superiore del torace e le spalle."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"La testa cade a terra davanti al petto."
		]
	},
	"diamond-push-up": {
		"name": "Piegamenti a diamante",
		"about": "Un push-up con le mani unite. Sposta più lavoro sui tricipiti.",
		"how": [
			"Mani sotto il petto, pollici e indici che formano un “diamante”.",
			"Gomiti lungo il corpo, corpo in linea.",
			"Se ti fanno male i polsi o i gomiti, allarga leggermente le mani."
		],
		"mistakes": [
			"Gomiti in fuori ai lati.",
			"Mani troppo in avanti sotto il viso."
		]
	},
	"pull-up": {
		"name": "Trazioni a presa prona",
		"about": "Tirarsi su da una sospensione su una barra con una presa prona. L'esercizio di base per la schiena e le braccia.",
		"how": [
			"Impugnatura prona leggermente più larga delle spalle, inizia con una sospensione completa.",
			"Abbassa le scapole e sollevale finché il mento non è sopra la barra.",
			"Nessuna oscillazione delle gambe; abbassare lentamente fino ad ottenere una sospensione completa."
		],
		"mistakes": [
			"Oscillare e calciare le gambe.",
			"Metà del range di movimento – nessuna sospensione completa.",
			"Allungando il mento sulla barra."
		]
	},
	"chin-up": {
		"name": "Trazioni a presa supina",
		"about": "Un pull-up con i palmi rivolti verso di te. Fa lavorare di più i bicipiti ed è un po' più facile per la maggior parte delle persone.",
		"how": [
			"Presa sottomano alla larghezza delle spalle, iniziare con una sospensione completa.",
			"Tirare il petto verso la barra, con i gomiti rivolti verso il basso.",
			"Abbassare lentamente fino ad ottenere una sospensione completa."
		],
		"mistakes": [
			"Oscillante.",
			"Non abbassarsi completamente."
		]
	},
	"negative-pull-up": {
		"name": "Trazioni negative",
		"about": "Solo il lento abbassamento dall'alto di un pull-up. Aumenta la forza per il tuo primo pull-up.",
		"how": [
			"Salta o fai un passo avanti in modo che il mento sia sopra la barra.",
			"Abbassati lentamente (3–5 s) fino a rimanere completamente sospeso.",
			"Tra una ripetizione e l'altra alzati e ricomincia dall'alto."
		],
		"mistakes": [
			"Scendendo rapidamente.",
			"Saltando l'intero blocco alla fine."
		]
	},
	"band-assisted-pull-up": {
		"name": "Trazioni assistite con elastico",
		"about": "Un pull-up assistito da una fascia di resistenza. Un passo tra i negativi e il pull-up completo.",
		"how": [
			"Fascia sopra la barra, piede o ginocchio nella fascia.",
			"Tecnica come per le trazioni; una fascia più leggera = più carico.",
			"Puoi registrare l'assistenza del cinturino come peso aggiunto negativo (una stima)."
		],
		"mistakes": [
			"Rimbalza sulla fascia in basso.",
			"Rimanere su una band troppo forte per molto tempo."
		]
	},
	"inverted-row": {
		"name": "Rematore inverso",
		"about": "Tirarsi su una barra bassa con i talloni sul pavimento. Rafforza la schiena ed è la base per i pull-up.",
		"how": [
			"Barra bassa o anelli, corpo in linea, talloni a terra.",
			"Avvicina il petto alla sbarra, avvicinando le scapole.",
			"Più il tuo corpo è orizzontale, più è difficile."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"Tirare solo con le braccia senza comprimere le scapole."
		]
	},
	"muscle-up": {
		"name": "Muscle-up",
		"about": "Una transizione da un pull-up a un supporto sopra la barra. Un esercizio avanzato che combina trazione e spinta.",
		"how": [
			"Da un hang, un pull-up esplosivo alla parte inferiore del torace.",
			"Ruota rapidamente i polsi e il busto sopra la barra.",
			"Premi come un tuffo per bloccare.",
			"Provalo solo quando sarai in grado di eseguire trazioni e dip pulite."
		],
		"mistakes": [
			"Passare sopra un gomito alla volta (“ala di pollo”).",
			"Tentativi senza sufficiente forza di trazione."
		]
	},
	"dip": {
		"name": "Dip",
		"about": "Una spinta sulle parallele. Un esercizio potente per tricipiti, petto e spalle.",
		"how": [
			"Appoggio sulle barre con le braccia tese, le spalle abbassate lontano dalle orecchie.",
			"Abbassati finché le spalle non sono all'altezza dei gomiti, senza dolore alla spalla.",
			"Premere indietro per bloccare."
		],
		"mistakes": [
			"Andando troppo in profondità con il dolore alla spalla.",
			"Spalle in alto vicino alle orecchie.",
			"Oscillare le gambe."
		]
	},
	"bench-dip": {
		"name": "Dip su panca",
		"about": "Una spinta con le mani dietro di te su una panca. Una variazione di dip più semplice focalizzata sui tricipiti.",
		"how": [
			"Mani sul bordo della panca dietro di te, dita in avanti.",
			"Piega i gomiti ad angolo retto, con la schiena vicino alla panca.",
			"Non andare più in profondità se preme sulla parte anteriore delle spalle."
		],
		"mistakes": [
			"Troppo profondo – stress sulle spalle.",
			"Ritorno lontano dalla panca."
		]
	},
	"handstand-push-up": {
		"name": "Piegamenti in verticale",
		"about": "Un push-up in verticale contro un muro. Un esercizio avanzato per spalle e tricipiti.",
		"how": [
			"Verticale contro un muro, le mani leggermente più larghe delle spalle.",
			"Abbassa la testa sul tappetino sotto controllo, i gomiti leggermente in avanti.",
			"Premi indietro; inizia con le flessioni del luccio."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"Cadere sulla testa senza controllo."
		]
	},
	"bodyweight-squat": {
		"name": "Squat a corpo libero",
		"about": "Uno squat con il proprio peso corporeo. La base per cosce e glutei e per un buon schema di movimento.",
		"how": [
			"Piedi alla larghezza delle spalle, dita leggermente in fuori.",
			"Fianchi indietro e in basso, ginocchia che seguono le punte dei piedi, talloni sul pavimento.",
			"Petto in su, alzarsi spingendo con tutto il piede."
		],
		"mistakes": [
			"Sollevamento dei talloni.",
			"Le ginocchia cedono.",
			"Una schiena arrotondata."
		]
	},
	"pistol-squat": {
		"name": "Pistol squat",
		"about": "Uno squat su una gamba con l'altra tesa in avanti. Richiede forza, equilibrio e mobilità.",
		"how": [
			"Stare su una gamba, l'altra tesa in avanti.",
			"Abbassati sotto controllo il più profondamente possibile, ginocchio sopra le dita dei piedi, tallone sul pavimento.",
			"All'inizio aggrappatevi ad un supporto o sedetevi su una panca."
		],
		"mistakes": [
			"Sollevamento del tallone.",
			"Scendendo nella posizione più bassa.",
			"Il ginocchio cede."
		]
	},
	"jump-squat": {
		"name": "Squat con salto",
		"about": "Un salto esplosivo da uno squat. Sviluppa la potenza esplosiva delle gambe.",
		"how": [
			"Salta in modo esplosivo da uno squat.",
			"Atterra dolcemente dalle punte dei piedi su tutto il piede, con le ginocchia sopra le dita dei piedi.",
			"Passa direttamente allo squat successivo."
		],
		"mistakes": [
			"Atterraggio duro sui talloni.",
			"Le ginocchia cedono durante l'atterraggio."
		]
	},
	"glute-bridge": {
		"name": "Ponte per i glutei",
		"about": "Alzare i fianchi sdraiati sulla schiena. Rafforza i glutei e i muscoli posteriori della coscia.",
		"how": [
			"Sdraiati sulla schiena, le ginocchia piegate, i piedi vicini ai glutei.",
			"Solleva i fianchi spingendo i talloni in una linea ginocchia-fianchi-spalle.",
			"Contrai i glutei in alto, non inarcare la parte bassa della schiena."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"Spingendo attraverso le dita dei piedi invece che con i talloni."
		]
	},
	"sit-up": {
		"name": "Sit-up",
		"about": "Alzare il busto dalla posizione sdraiata a quella seduta. Spesso parte dei test di fitness; alternative più delicate sono i crunch o il plank.",
		"how": [
			"Sdraiati sulla schiena, le ginocchia piegate, i piedi sul pavimento.",
			"Mani sul petto o sulle tempie; non tirare la testa.",
			"Alza il busto dolcemente fino a sederti e abbassalo lentamente."
		],
		"mistakes": [
			"Tirare la testa.",
			"Oscillare e rimbalzare sul pavimento."
		]
	},
	"crunch": {
		"name": "Crunch",
		"about": "Un breve sollevamento della testa e delle scapole. Un esercizio per gli addominali più delicato rispetto ai sit-up.",
		"how": [
			"Sdraiati sulla schiena, le ginocchia piegate.",
			"Solleva la testa e le scapole dal pavimento; la parte bassa della schiena rimane abbassata.",
			"Un'alternativa più delicata ai sit-up."
		],
		"mistakes": [
			"Tirare la testa.",
			"Sollevamento dell'intero busto."
		]
	},
	"hanging-leg-raise": {
		"name": "Sollevamento delle gambe in sospensione",
		"about": "Alzare le gambe mentre si è appesi a una barra. Un esercizio impegnativo per gli addominali e la presa.",
		"how": [
			"Sospensione completa, spalle impegnate.",
			"Sollevare le gambe piegate o dritte senza oscillare.",
			"Abbassare lentamente."
		],
		"mistakes": [
			"Oscillante.",
			"Muoversi solo a livello delle anche senza inclinare il bacino."
		]
	},
	"superman": {
		"name": "Superman",
		"about": "Sollevare le braccia e le gambe insieme stando sdraiati a pancia in giù. Rafforza gli erettori spinali e i glutei.",
		"how": [
			"Sdraiati a pancia in giù, con le braccia tese in avanti.",
			"Allo stesso tempo solleva leggermente le braccia, il petto e le gambe dal pavimento, guardando il pavimento.",
			"Mantieni la posizione brevemente, senza sovrastare."
		],
		"mistakes": [
			"Gettare la testa indietro.",
			"Oscillante."
		]
	},
	"plank": {
		"name": "Plank",
		"about": "Mantenere una posizione di supporto sugli avambracci. L'esercizio base per la stabilità del core.",
		"how": [
			"Supporto sugli avambracci e sulle dita dei piedi, gomiti sotto le spalle.",
			"Corpo in linea, contrai addominali e glutei.",
			"Non lasciare che i tuoi fianchi si abbassino o si alzino."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"Fianchi sporgenti.",
			"Trattenendo il respiro."
		]
	},
	"side-plank": {
		"name": "Plank laterale",
		"about": "Tenersi sul fianco appoggiandosi su un avambraccio. Rafforza gli obliqui e la stabilità del tronco.",
		"how": [
			"Appoggio sull'avambraccio sotto la spalla e sui lati dei piedi.",
			"Corpo in linea, fianchi in alto.",
			"Cambiare lato."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"Rotazione del busto in avanti."
		]
	},
	"hollow-hold": {
		"name": "Hollow hold",
		"about": "Mantenere una posizione “vuota” sulla schiena. Un esercizio di ginnastica di base per la stabilità del core.",
		"how": [
			"Sdraiati sulla schiena, premi la parte bassa della schiena sul pavimento.",
			"Solleva leggermente le scapole e le gambe dritte dal pavimento.",
			"Se la parte bassa della schiena si solleva, piega le ginocchia o alza le gambe più in alto."
		],
		"mistakes": [
			"La parte bassa della schiena si solleva.",
			"La testa spinta in avanti."
		]
	},
	"l-sit": {
		"name": "L-sit",
		"about": "Tenendo un supporto con le gambe orizzontali. Un esercizio impegnativo per addominali, flessori dell'anca e tricipiti.",
		"how": [
			"Appoggio su parallele, parallele o pavimento, braccia tese, spalle abbassate.",
			"Alza le gambe dritte in posizione orizzontale.",
			"Inizia con le ginocchia piegate al petto."
		],
		"mistakes": [
			"Spalle in alto vicino alle orecchie.",
			"Gomiti piegati."
		]
	},
	"wall-handstand": {
		"name": "Verticale al muro",
		"about": "Una verticale appoggiata contro un muro. Costruisce la forza delle spalle e la fiducia a testa in giù.",
		"how": [
			"Le mani alla larghezza delle spalle leggermente distanti dal muro; calciare o camminare con i piedi sul muro.",
			"Braccia tese, spinta lontano dal pavimento, corpo rinforzato.",
			"Guarda tra le mani, non inarcare la parte bassa della schiena."
		],
		"mistakes": [
			"Una parte bassa della schiena arcuata (“banana”).",
			"Gomiti piegati."
		]
	},
	"front-lever": {
		"name": "Front lever",
		"about": "Tenere un hang con il corpo orizzontale, a faccia in su. Un esercizio avanzato per la schiena e gli addominali.",
		"how": [
			"Appendere alla barra, le braccia tese, le scapole abbassate.",
			"Alza il corpo in posizione orizzontale, a faccia in su.",
			"Progredire attraverso una posizione piegata (dalle ginocchia al petto) e una gamba dritta."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Fianchi cadenti."
		]
	},
	"planche": {
		"name": "Planche",
		"about": "Tenendo un supporto sulle mani con il corpo orizzontale. Un esercizio per le spalle molto avanzato.",
		"how": [
			"Appoggio sulle mani, braccia tese, spalle davanti ai palmi delle mani.",
			"Piegati in avanti e solleva le gambe dal pavimento, con il corpo rinforzato.",
			"Progredire attraverso la posizione magra e quella piegata; riscaldare i polsi prima dell'allenamento."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Saltare le progressioni – sovraccaricare polsi e gomiti."
		]
	},
	"dead-hang": {
		"name": "Dead hang",
		"about": "Un semplice appendere ad un bar. Rafforza la presa e prepara le spalle per i pull-up.",
		"how": [
			"Presa prona alla larghezza delle spalle, appenditi con tutto il corpo.",
			"Spalle rilassate (hang passivo) o abbassate (hang attivo).",
			"Rafforza la presa e prepara per i pull-up."
		],
		"mistakes": [
			"Oscillante.",
			"Trattenendo il respiro."
		]
	},
	"burpee": {
		"name": "Burpee",
		"about": "Uno squat, un plank e un salto combinati. Un esercizio di condizionamento per tutto il corpo.",
		"how": [
			"Da stare in piedi in uno squat, con le mani sul pavimento.",
			"Salta di nuovo i piedi in posizione di push-up, quindi di nuovo nello squat.",
			"Salta con le braccia sopra la testa."
		],
		"mistakes": [
			"Fianchi cadenti nel plank.",
			"Atterraggi duri."
		]
	},
	"wide-push-up": {
		"name": "Piegamenti a presa larga",
		"about": "Un push-up con le mani un palmo più distanti del solito. Carica di più il petto e allevia i tricipiti.",
		"how": [
			"Mani larghe circa un palmo più larghe di un normale push-up.",
			"Le braccia sono a circa 60–70° rispetto al corpo, non ad angolo retto.",
			"Petto appena sopra il pavimento, poi fino al blocco."
		],
		"mistakes": [
			"Braccia ad angolo retto rispetto al corpo (“T”).",
			"Una presa troppo ampia.",
			"Fianchi cadenti."
		]
	},
	"pike-push-up": {
		"name": "Pike push-up",
		"about": "Un push-up con i fianchi alti. Sposta il carico sulle spalle; preparazione per le flessioni in verticale.",
		"how": [
			"Sostieniti con i fianchi alti, il corpo che forma una V capovolta.",
			"Abbassa la testa tra le mani, i gomiti leggermente in avanti.",
			"Premi indietro."
		],
		"mistakes": [
			"Andare avanti invece che scendere.",
			"Gomiti in fuori ai lati."
		]
	},
	"wide-grip-pull-up": {
		"name": "Trazioni a presa larga",
		"about": "Un pull-up con una presa larga un palmo più larga del solito. Carica di più i dorsali e meno i bicipiti.",
		"how": [
			"Presa più larga di un palmo rispetto a un normale pull-up.",
			"Abbassa le scapole e avvicina il petto alla barra.",
			"Abbassare lentamente fino ad ottenere una sospensione completa."
		],
		"mistakes": [
			"Una presa troppo ampia.",
			"Oscillante.",
			"Un breve raggio di movimento."
		]
	},
	"hanging-knee-raise": {
		"name": "Sollevamento delle ginocchia in sospensione",
		"about": "Una variazione più semplice del sollevamento della gamba sospesa con le ginocchia piegate.",
		"how": [
			"Appendere alla sbarra, con le spalle impegnate.",
			"Avvicina le ginocchia al petto e inclina il bacino.",
			"Abbassarsi lentamente senza oscillare."
		],
		"mistakes": [
			"Oscillante.",
			"Sollevarsi solo fino alle cosce in posizione orizzontale senza inclinare il bacino."
		]
	},
	"v-up": {
		"name": "V-up",
		"about": "Alzare contemporaneamente il busto e le gambe dritte a forma di V. Un esercizio addominale impegnativo.",
		"how": [
			"Sdraiati sulla schiena, con le braccia sopra la testa.",
			"Solleva il busto e le gambe dritte insieme, toccando i piedi con le mani.",
			"Rientro sotto controllo; non abbassare completamente le gambe."
		],
		"mistakes": [
			"Oscillare le braccia.",
			"Schiena arrotondata e ginocchia piegate.",
			"Arretrare senza controllo."
		]
	},
	"bicycle-crunch": {
		"name": "Crunch a bicicletta",
		"about": "Portare alternativamente un gomito al ginocchio opposto. Fa lavorare il retto dell'addome e gli obliqui.",
		"how": [
			"Sdraiati sulla schiena, le mani vicino alle tempie, le scapole sollevate dal pavimento.",
			"In alternativa, porta un gomito al ginocchio opposto mentre raddrizzi l'altra gamba.",
			"Lentamente, ruotando il busto, non solo i gomiti."
		],
		"mistakes": [
			"Tirare la testa.",
			"“pedalata” veloce senza rotazione del busto."
		]
	},
	"russian-twist": {
		"name": "Russian twist",
		"about": "Rotazione del busto stando seduti e appoggiandosi all'indietro. Rafforza gli obliqui.",
		"how": [
			"Sedersi appoggiandosi all'indietro, con le ginocchia piegate, i piedi appoggiati o appena sopra il pavimento.",
			"Ruota il busto da un lato all'altro, con le mani davanti al petto.",
			"Schiena dritta; il movimento proviene dal busto."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Muovendo solo le mani."
		]
	},
	"flutter-kicks": {
		"name": "Flutter kicks",
		"about": "Calciare alternativamente con le gambe dritte appena sopra il pavimento. Rafforza gli addominali inferiori e i flessori dell'anca.",
		"how": [
			"Sdraiati sulla schiena, con la parte bassa della schiena appoggiata al pavimento, le mani sotto i glutei o lungo i fianchi.",
			"Gambe dritte appena sopra il pavimento, calcia alternativamente su e giù.",
			"Quando si conta in quattro, una ripetizione = quattro calci."
		],
		"mistakes": [
			"Parte bassa della schiena sollevata dal pavimento.",
			"Gettare la testa indietro."
		]
	},
	"six-inch-leg-hold": {
		"name": "Tenuta delle gambe sollevate a 15 cm",
		"about": "Tenendo le gambe dritte a circa 15 cm dal pavimento. Un esercizio addominale statico.",
		"how": [
			"Sdraiati sulla schiena, la parte bassa della schiena premuta sul pavimento.",
			"Tieni le gambe dritte a circa 15 cm dal pavimento.",
			"Se la parte bassa della schiena si solleva, solleva le gambe più in alto o piega le ginocchia."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"Trattenendo il respiro."
		]
	},
	"salute-plank": {
		"name": "Salute plank",
		"about": "Un plank sulle braccia tese, alzando alternativamente una mano alla fronte. Allena la stabilità del tronco contro la rotazione.",
		"how": [
			"Appoggio su braccia tese, piedi più divaricati.",
			"Alza alternativamente una mano alla fronte come in un saluto.",
			"Mantieni i fianchi fermi, senza spostare il peso sui lati."
		],
		"mistakes": [
			"Oscillare i fianchi.",
			"Fianchi cadenti."
		]
	},
	"mountain-climber": {
		"name": "Mountain climber",
		"about": "Tirando alternativamente le ginocchia al petto in posizione di plank. Fa lavorare gli addominali e aumenta la frequenza cardiaca.",
		"how": [
			"Appoggio su braccia tese, corpo in linea.",
			"In alternativa, avvicina le ginocchia al petto.",
			"Fianchi bassi, spalle sopra i polsi."
		],
		"mistakes": [
			"Fianchi sporgenti.",
			"Fianchi che rimbalzano."
		]
	},
	"archer-push-up": {
		"name": "Piegamenti dell’arciere",
		"about": "Un push-up con un braccio teso di lato. Il braccio piegato sostiene la maggior parte del peso: un passo verso il push-up a un braccio.",
		"how": [
			"Le mani sono molto più larghe delle spalle.",
			"Abbassarsi verso una mano mentre l'altro braccio rimane quasi dritto.",
			"Spingi verso l'alto e alterna i lati, con il corpo in linea."
		],
		"mistakes": [
			"Aiutarsi con il braccio teso più del necessario.",
			"Rotazione dei fianchi."
		]
	},
	"one-arm-push-up": {
		"name": "Piegamenti a un braccio",
		"about": "Un push-up sostenuto solo da una mano. Un esercizio avanzato per la stabilità del torace, dei tricipiti e del tronco.",
		"how": [
			"Piedi divaricati, una mano sotto la spalla, l'altra dietro la schiena.",
			"Abbassarsi sotto controllo, gomito vicino al corpo.",
			"Mantieni i fianchi e le spalle il più paralleli possibile al pavimento."
		],
		"mistakes": [
			"Torso e fianchi contorti.",
			"Metà del range di movimento."
		]
	},
	"negative-dip": {
		"name": "Dip negativi",
		"about": "Solo la lenta fase di abbassamento di un calo. Aumenta la forza per il primo tuffo completo.",
		"how": [
			"Salta o passa da una scatola alla posizione più alta sulle sbarre.",
			"Abbassarsi per 3–5 secondi, con le spalle lontane dalle orecchie.",
			"In basso scendi e ripeti dall'alto."
		],
		"mistakes": [
			"\"Cadere\" velocemente.",
			"Abbassamento doloroso nella parte anteriore delle spalle."
		]
	},
	"assisted-pistol-squat": {
		"name": "Pistol squat assistito",
		"about": "Uno squat con una sola gamba aggrappato o seduto su una panca. Un passo verso il Pistol Squat Libero.",
		"how": [
			"Sostenere il telaio di una porta, gli anelli o un palo – solo quanto necessario.",
			"Tieni la gamba libera davanti a te, il tallone della gamba in piedi sul pavimento.",
			"Vai più in basso che puoi mantenendo il controllo e spingiti indietro."
		],
		"mistakes": [
			"Tirarsi su con le mani.",
			"Il ginocchio cede."
		]
	},
	"handstand": {
		"name": "Verticale",
		"about": "Una verticale libera senza supporto. Un esercizio per le spalle, la tensione corporea e l'equilibrio.",
		"how": [
			"Le mani sono alla larghezza delle spalle, le dita aperte, le braccia tese.",
			"Spingiti lontano dal pavimento, con le costole in dentro, i glutei tesi.",
			"Bilanciarsi premendo con le dita e i palmi; imparare a lanciarsi in sicurezza di lato."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"Gomiti piegati.",
			"Provare senza una caduta sicura praticata."
		]
	},
	"tuck-l-sit": {
		"name": "Tuck L-sit",
		"about": "Tenersi in appoggio con le ginocchia avvicinate al petto. Un passo più semplice prima del L-sit.",
		"how": [
			"Appoggio su parallele o parallele, braccia tese, spingere le spalle verso il basso.",
			"Solleva i piedi dal pavimento e avvicina le ginocchia al petto.",
			"Allontanare gradualmente le ginocchia e raddrizzare le gambe."
		],
		"mistakes": [
			"Spalle in alto vicino alle orecchie.",
			"Gomiti piegati."
		]
	},
	"tuck-front-lever": {
		"name": "Tuck front lever",
		"about": "Una leva anteriore con le ginocchia al petto. Il primo passo verso la leva anteriore.",
		"how": [
			"Appendere alla barra, le braccia tese, le scapole abbassate.",
			"Porta le ginocchia al petto e solleva i fianchi all'altezza delle spalle.",
			"Mantieni la schiena il più orizzontale possibile."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Fianchi sotto il livello delle spalle."
		]
	},
	"advanced-tuck-front-lever": {
		"name": "Advanced tuck front lever",
		"about": "Una leva anteriore con la schiena piatta e le ginocchia più lontane dal petto. Un passo tra il tuck e la leva anteriore completa.",
		"how": [
			"Dalla leva anteriore piega, appiattisci la schiena.",
			"Allontana le ginocchia dal petto, con le cosce in posizione verticale.",
			"Braccia tese, scapole abbassate."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Gomiti piegati."
		]
	},
	"chest-to-bar-pull-up": {
		"name": "Trazioni petto alla sbarra",
		"about": "Un pull-up eseguito fino a quando il petto tocca la barra. Costruisce la spinta esplosiva necessaria per un muscle-up.",
		"how": [
			"Presa prona leggermente più larga delle spalle.",
			"Tira in modo esplosivo, spingendo i gomiti verso il basso e all'indietro.",
			"La barra tocca la parte superiore del torace; inferiore sotto controllo."
		],
		"mistakes": [
			"Calciare le gambe invece di tirare.",
			"Allungare il mento in avanti senza sollevare il petto."
		]
	},
	"negative-muscle-up": {
		"name": "Muscle-up negativi",
		"about": "Una lenta discesa da un supporto sopra la barra fino ad un blocco. Insegna la transizione, la parte più difficile del muscle-up.",
		"how": [
			"Salta o passa da una scatola al supporto in alto.",
			"Abbassarsi lentamente durante il dip e la transizione del polso nel pull-up.",
			"Continua sotto controllo fino al blocco."
		],
		"mistakes": [
			"Abbandonando rapidamente la transizione.",
			"Gomiti che si allargano."
		]
	},
	"planche-lean": {
		"name": "Planche lean",
		"about": "Piegarsi in avanti in una posizione push-up. Prepara le spalle e i polsi per la planche.",
		"how": [
			"Posizione push-up, braccia tese, dita leggermente in fuori.",
			"Inclinati in avanti, le spalle davanti ai palmi delle mani.",
			"Arrotonda la parte superiore della schiena e rinforza il busto; riscalda prima i polsi."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Fianchi cadenti."
		]
	},
	"tuck-planche": {
		"name": "Tuck planche",
		"about": "Una planche con le ginocchia al petto. Solo le mani reggono il corpo; le gambe sono piegate.",
		"how": [
			"Appoggio al pavimento o alle parallele, braccia tese.",
			"Piegati in avanti e solleva le gambe piegate dal pavimento.",
			"Mantieni i fianchi all'altezza delle spalle, la parte superiore della schiena arrotondata."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Fianchi troppo bassi."
		]
	},
	"kettlebell-swing": {
		"name": "Kettlebell swing",
		"about": "Oscillare un kettlebell all'altezza del petto. Un esercizio esplosivo per glutei e muscoli posteriori della coscia.",
		"how": [
			"Il movimento viene dai fianchi (un cardine con la parte posteriore neutra), non da uno squat.",
			"Fai oscillare la campana tra le gambe, quindi estendi i fianchi in modo esplosivo.",
			"Solo le braccia guidano; la campana arriva all'altezza del petto; in alto rinforza i glutei e gli addominali."
		],
		"mistakes": [
			"Accovacciarsi invece di fare perno sui fianchi.",
			"Sollevando la campana con le braccia.",
			"Una schiena arrotondata.",
			"Appoggiandosi all'indietro in alto."
		]
	},
	"one-arm-kettlebell-swing": {
		"name": "Swing con kettlebell a un braccio",
		"about": "Un'altalena con una mano. Aggiunge requisiti di presa e stabilità antirotazione del tronco.",
		"how": [
			"Come l'altalena a due mani, campana in una mano.",
			"Il busto non si torce; mantenere la spalla impegnata.",
			"Cambia mano."
		],
		"mistakes": [
			"Rotazione del busto.",
			"La spalla si tirò in avanti."
		]
	},
	"turkish-get-up": {
		"name": "Turkish get-up",
		"about": "Alzarsi da terra e stare in piedi con un campanello in testa. Un esercizio complesso per la stabilità delle spalle e del core.",
		"how": [
			"Sdraiati, il campanello con il braccio teso sopra la spalla, gli occhi sul campanello per tutto il tempo.",
			"Passo dopo passo: sul gomito → sul palmo → sollevare i fianchi → portare la gamba in ginocchio → alzarsi.",
			"Torna indietro allo stesso modo; iniziare senza peso o con un campanello leggero."
		],
		"mistakes": [
			"Correre.",
			"Piegare il gomito del braccio che tiene la campana.",
			"Togliendo gli occhi dal campanello."
		]
	},
	"goblet-squat": {
		"name": "Goblet squat",
		"about": "Uno squat con una campana al petto. Il carico davanti aiuta a mantenere il busto in posizione eretta.",
		"how": [
			"Campana al petto tenuta dalle corna, gomiti abbassati.",
			"Accovacciati tra le ginocchia, busto in posizione eretta, talloni sul pavimento.",
			"Alzarsi spingendo con tutto il piede."
		],
		"mistakes": [
			"Sollevamento dei talloni.",
			"Arrotondamento dietro in basso."
		]
	},
	"kettlebell-clean": {
		"name": "Kettlebell clean",
		"about": "Portare la campana dallo swing alla posizione a rack sulla spalla. La base per presse e altri esercizi con kettlebell.",
		"how": [
			"Inizia come un'altalena, tieni la campana vicino al tuo corpo.",
			"Estendi i fianchi e lascia che il kettlebell rotoli attorno alla tua mano nella rastrelliera all'altezza della spalla, senza sbattere l'avambraccio.",
			"Gomito lungo il fianco, polso dritto."
		],
		"mistakes": [
			"La campana che batte sull'avambraccio.",
			"Tirare con il braccio invece di guidare con i fianchi.",
			"Un polso piegato."
		]
	},
	"kettlebell-snatch": {
		"name": "Kettlebell snatch",
		"about": "Far oscillare la campana sopra la testa in un unico movimento. Un esercizio esplosivo avanzato.",
		"how": [
			"Inizia come un'altalena; dopo l'estensione dell'anca, guida la campana vicino al tuo corpo.",
			"Nella parte superiore, dai un pugno alla mano attraverso la maniglia in modo che la campana atterri dolcemente sull'avambraccio, con il braccio bloccato sopra la testa.",
			"Padroneggia lo swing e pulisci prima."
		],
		"mistakes": [
			"La campana che batte sull'avambraccio.",
			"Un ampio arco lontano dal corpo."
		]
	},
	"kettlebell-press": {
		"name": "Kettlebell press",
		"about": "Premendo il campanello dalla spalla sopra la testa. Rafforza le spalle e la stabilità del tronco.",
		"how": [
			"Bell nel rack su spalle, core e glutei rinforzati.",
			"Spingi verso l'alto con il braccio teso.",
			"Parte bassa della schiena fino alla spalla sotto controllo."
		],
		"mistakes": [
			"Appoggiandosi all'indietro.",
			"Appoggiato di lato."
		]
	},
	"kettlebell-row": {
		"name": "Rematore con kettlebell",
		"about": "Tirare il campanello sul fianco mentre sei piegato. Un esercizio per la schiena.",
		"how": [
			"Piegati in avanti con la schiena neutra o appoggiati su una panca.",
			"Tirare la campana sul fianco, gomito lungo il corpo.",
			"Abbassarsi lentamente, senza ruotare il busto."
		],
		"mistakes": [
			"Rotazione del busto.",
			"Una schiena arrotondata."
		]
	},
	"kettlebell-deadlift": {
		"name": "Stacco con kettlebell",
		"about": "Sollevare la campana dal pavimento. Insegna la corretta cerniera dell'anca, la base per lo swing.",
		"how": [
			"Campana tra i piedi, fianchi indietro, schiena neutra.",
			"Afferra la maniglia, rinforza la schiena e alzati in piedi estendendo le anche e le ginocchia.",
			"Torna giù allo stesso modo."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Accovacciarsi invece di fare perno sui fianchi."
		]
	},
	"kettlebell-halo": {
		"name": "Kettlebell halo",
		"about": "Far girare una campana intorno alla testa. Mobilita e rinforza le spalle.",
		"how": [
			"Campana capovolta tenuta per le corna davanti al petto.",
			"Circondatelo attorno alla testa, con i gomiti chiusi.",
			"Cambiare direzione; il busto non si muove."
		],
		"mistakes": [
			"Appoggiarsi all'indietro e muovere il busto.",
			"Una campana troppo pesante."
		]
	},
	"kettlebell-windmill": {
		"name": "Kettlebell windmill",
		"about": "Piegarsi lateralmente con una campana sopra la testa. Rafforza gli obliqui e la stabilità delle spalle.",
		"how": [
			"Campana sopra la testa con il braccio teso, le dita dei piedi allontanate dalla campana.",
			"Spingi l'anca verso il lato e il cardine della campana, con gli occhi sulla campana.",
			"Fai scorrere la mano libera lungo l'interno della gamba, quindi torna su."
		],
		"mistakes": [
			"Un gomito piegato.",
			"Una schiena arrotondata.",
			"Togliendo gli occhi dal campanello."
		]
	},
	"kettlebell-thruster": {
		"name": "Kettlebell thruster",
		"about": "Uno squat combinato con una pressa dall'alto. Un esercizio di condizionamento per tutto il corpo.",
		"how": [
			"Campanello o campanelli alle tue spalle.",
			"Accovacciati e mentre sei in piedi, spingi sopra la testa con un movimento fluido.",
			"Riportalo alle spalle e vai allo squat successivo."
		],
		"mistakes": [
			"Separare lo squat e il press.",
			"Sollevamento dei talloni."
		]
	},
	"running": {
		"name": "Corsa",
		"about": "L'attività di resistenza di base. La maggior parte delle corse dovrebbe essere a un ritmo facile.",
		"how": [
			"Spalle rilassate, busto eretto.",
			"Un passo più breve che atterra sotto il tuo corpo.",
			"La maggior parte corre a un ritmo facile dove puoi ancora parlare."
		],
		"mistakes": [
			"Un lungo passo che atterra molto davanti al corpo.",
			"Ritmo troppo veloce nelle corse facili.",
			"Un improvviso salto di volume."
		]
	},
	"walking": {
		"name": "Camminata",
		"about": "Il movimento più accessibile. Ottimo per il recupero e come base per l'attività quotidiana.",
		"how": [
			"In posizione eretta, sguardo in avanti, braccia che oscillano in modo naturale.",
			"Per una maggiore intensità, cammina più velocemente o vai in salita."
		],
		"mistakes": [
			"Spalle curve e sguardo a terra."
		]
	},
	"swimming": {
		"name": "Nuoto",
		"about": "Un'attività di resistenza che non danneggia le articolazioni. Funziona principalmente su schiena, spalle e braccia.",
		"how": [
			"Corpo il più orizzontale possibile, testa in linea con la colonna vertebrale.",
			"Respirare regolarmente, nello stile libero, ad es. ogni colpo 2–3.",
			"Il palmo e l'avambraccio guidano il colpo."
		],
		"mistakes": [
			"Testa alta e gambe che affondano.",
			"Trattenendo il respiro."
		]
	},
	"cycling": {
		"name": "Ciclismo",
		"about": "Un'attività di resistenza che non danneggia le articolazioni. Funziona principalmente sulle cosce.",
		"how": [
			"Posiziona la sella in modo che il ginocchio sia solo leggermente piegato nella parte inferiore.",
			"Pedalare dolcemente; una cadenza più alta è più facile per le ginocchia.",
			"Indossa sempre il casco sulla strada."
		],
		"mistakes": [
			"Una sella troppo bassa.",
			"Un ingranaggio troppo duro."
		]
	},
	"rowing": {
		"name": "Vogatore",
		"about": "Un esercizio di resistenza per tutto il corpo su un vogatore. Le gambe fanno la maggior parte del lavoro.",
		"how": [
			"Ordine dei tratti: gambe → busto → braccia; retromarcia al ritorno.",
			"Schiena dritta, spalle rilassate.",
			"Le gambe forniscono la maggior parte della potenza."
		],
		"mistakes": [
			"Tirare con le braccia prima delle gambe.",
			"Una schiena arrotondata."
		]
	},
	"jump-rope": {
		"name": "Salto con la corda",
		"about": "Saltare la corda. Sviluppa il condizionamento, la coordinazione e i polpacci.",
		"how": [
			"I polsi girano la corda, i gomiti sono vicini al corpo.",
			"Salti bassi e morbidi dalle punte dei piedi.",
			"Lunghezza: stare al centro; le maniglie arrivano fino alle ascelle."
		],
		"mistakes": [
			"Saltando in alto.",
			"Girarsi con tutte le braccia."
		]
	},
	"jump-rope-boxer-step": {
		"name": "Corda – passo del pugile",
		"about": "Salti alternati da un piede all'altro, come una corsa leggera sul posto. Più facile per i polpacci rispetto ai salti su due piedi, quindi duri più a lungo.",
		"how": [
			"Sposta il peso da un piede all'altro; la corda passa sotto ogni pianerottolo.",
			"Salti bassi e morbidi dalle punte dei piedi, ginocchia leggermente piegate.",
			"I polsi girano la corda, i gomiti sono vicini al corpo."
		],
		"mistakes": [
			"Calciare i piedi in alto dietro.",
			"Atterraggio duro sui talloni."
		]
	},
	"jump-rope-high-knees": {
		"name": "Corda – ginocchia alte",
		"about": "Salti alternati sollevando le ginocchia all'altezza della vita. Aumenta molto la frequenza cardiaca e fa lavorare le cosce e gli addominali.",
		"how": [
			"Alternare le gambe e sollevare le ginocchia all'altezza dei fianchi.",
			"Busto eretto, non inclinarsi all'indietro.",
			"Brevi intervalli (15–30 s) con riposo."
		],
		"mistakes": [
			"Appoggiando il busto all'indietro.",
			"Ginocchia solo a metà altezza – allora si tratta di normali salti alternati."
		]
	},
	"jump-rope-criss-cross": {
		"name": "Corda – braccia incrociate",
		"about": "Un salto con le braccia incrociate davanti al corpo. Una variazione di coordinazione che fa lavorare di più le spalle e gli avambracci.",
		"how": [
			"Da un salto normale, incrocia le braccia davanti al corpo all'altezza della vita e salta attraverso l'anello.",
			"Al turno successivo non incrociare le braccia.",
			"Incrocia le braccia in basso e in largo; i polsi continuano a girare la corda."
		],
		"mistakes": [
			"Incrocio alto sul petto: l'anello è piccolo.",
			"Fermare i polsi durante l'incrocio."
		]
	},
	"double-unders": {
		"name": "Double unders",
		"about": "La corda passa sotto i piedi due volte durante un salto. Richiede polpacci esplosivi, ritmo e polsi veloci.",
		"how": [
			"Per prima cosa padroneggia i salti singoli fluidi.",
			"Salta un po' più in alto, con il corpo dritto e sostenuto, e accelera i polsi.",
			"Inizia con uno schema: alcuni salti singoli e un double under."
		],
		"mistakes": [
			"Piegare le gambe (\"calcio d'asino\") invece di un salto dritto.",
			"Girarsi con tutte le braccia.",
			"Troppi tentativi quando si è stanchi – sovraccarica i polpacci e i tendini di Achille."
		]
	},
	"sprints": {
		"name": "Sprints",
		"about": "Brevi sforzi alla massima intensità. Dannosi per muscoli e tendini: richiedono un riscaldamento approfondito.",
		"how": [
			"Riscaldati a fondo e fai diversi passi di preparazione.",
			"Sforzi brevi (10–30 s) con riposo completo in mezzo.",
			"Fermati quando la velocità diminuisce notevolmente."
		],
		"mistakes": [
			"Sprint senza riscaldamento.",
			"Troppe ripetizioni quando sei stanco."
		]
	},
	"elliptical-trainer": {
		"name": "Ellittica",
		"about": "Una macchina da resistenza senza impatto. Un'alternativa delicata alla corsa.",
		"how": [
			"Postura eretta, piedi interi sui pedali.",
			"Movimento fluido, le braccia lavorano insieme.",
			"Imposta la resistenza in modo che il movimento non sia a scatti."
		],
		"mistakes": [
			"Appoggiare il peso del corpo sulle maniglie.",
			"Una schiena curva."
		]
	},
	"hip-flexor-stretch": {
		"name": "Stretching dei flessori dell’anca",
		"about": "Allungando la parte anteriore dell'anca. Utile dopo una lunga seduta.",
		"how": [
			"Affondo in mezzo ginocchio, ginocchio posteriore su tappetino.",
			"Piega il bacino sotto e spostalo leggermente in avanti, con il busto in posizione eretta.",
			"Tenere 20–40 su ciascun lato, senza dolore."
		],
		"mistakes": [
			"Inarcare la parte bassa della schiena invece di piegare il bacino."
		]
	},
	"hamstring-stretch": {
		"name": "Stretching degli ischiocrurali",
		"about": "Allungare i muscoli posteriori della coscia facendo perno sui fianchi.",
		"how": [
			"Distendere la gamba su una superficie rialzata o sdraiarsi con una cinghia.",
			"Piegati in avanti partendo dai fianchi con la schiena piatta.",
			"Tieni i 20–40 senza dolore."
		],
		"mistakes": [
			"Arrotondamento della schiena.",
			"Rimbalzando."
		]
	},
	"cat-cow": {
		"name": "Gatto-mucca",
		"about": "Arrotondare e inarcare alternativamente la colonna vertebrale a quattro zampe. Mobilita la colonna vertebrale.",
		"how": [
			"A quattro zampe, i palmi delle mani sotto le spalle, le ginocchia sotto i fianchi.",
			"Arrotonda la schiena mentre espiri, inarcala mentre inspiri, lentamente lungo tutta la colonna vertebrale.",
			"5–10 ripetizioni."
		],
		"mistakes": [
			"Muoversi velocemente.",
			"Muoversi solo nella parte bassa della schiena."
		]
	},
	"thoracic-rotation": {
		"name": "Rotazioni toraciche",
		"about": "Rotazione del torace con bacino stabile. Migliora la mobilità della parte superiore della schiena.",
		"how": [
			"A quattro zampe o sdraiato su un fianco con le ginocchia piegate.",
			"Ruota il petto e il braccio verso il soffitto; il bacino rimane a posto.",
			"Lentamente, 5–10 ripetizioni per lato."
		],
		"mistakes": [
			"Rotazione del bacino anziché del torace."
		]
	},
	"pigeon-pose": {
		"name": "Posizione del piccione",
		"about": "Allungamento dei glutei e dell'esterno dell'anca.",
		"how": [
			"Gamba anteriore piegata davanti al corpo, gamba posteriore tesa dietro.",
			"Fianchi squadrati, busto eretto o proteso in avanti.",
			"Tieni i 30–60 su ciascun lato, senza dolore al ginocchio."
		],
		"mistakes": [
			"Fianchi contorti.",
			"Pressione sul ginocchio."
		]
	},
	"child-s-pose": {
		"name": "Posizione del bambino",
		"about": "Una posizione rilassante seduta sui talloni e piegata in avanti. Allunga la schiena e le spalle.",
		"how": [
			"Inginocchiati, siediti sui talloni, piegati in avanti con la fronte a terra.",
			"Braccia tese in avanti o lungo il corpo.",
			"Respira con calma, 30–60 s."
		],
		"mistakes": [
			"Sollevare i fianchi dai talloni."
		]
	},
	"chest-stretch": {
		"name": "Stretching dei pettorali",
		"about": "Allungare il petto e la parte anteriore delle spalle contro il telaio di una porta o un muro.",
		"how": [
			"Appoggia l'avambraccio allo stipite della porta, con il gomito all'altezza delle spalle.",
			"Fai un passo avanti e allontana il busto dal braccio.",
			"Tieni i 20–40 senza dolore alla spalla."
		],
		"mistakes": [
			"La spalla si tirò in avanti.",
			"Dolore nella parte anteriore della spalla."
		]
	},
	"calf-stretch": {
		"name": "Stretching del polpaccio",
		"about": "Allungare i polpacci con un affondo contro un muro.",
		"how": [
			"Affondo contro un muro, gamba posteriore dritta, tallone sul pavimento.",
			"Piegati in avanti finché non senti un allungamento nel polpaccio.",
			"Tieni premuto 20–40; con il ginocchio piegato allunghi la parte più profonda."
		],
		"mistakes": [
			"Il tallone si sollevò.",
			"Le dita dei piedi si sono scoperte."
		]
	},
	"hack-squat": {
		"name": "Hack squat",
		"about": "Uno squat su una macchina guidata con la schiena supportata. Carichi principalmente la parte anteriore delle cosce e necessita di meno stabilità rispetto a uno squat con bilanciere.",
		"how": [
			"Schiena e glutei contro il cuscinetto, piedi alla larghezza delle spalle al centro della piattaforma.",
			"Abbassarsi sotto controllo, le ginocchia che seguono le punte dei piedi.",
			"Spingere attraverso tutto il piede; non bloccare le ginocchia in alto."
		],
		"mistakes": [
			"Tacchi che si sollevano dalla piattaforma.",
			"Le ginocchia cedono.",
			"Un movimento troppo superficiale con un peso elevato."
		]
	},
	"trap-bar-deadlift": {
		"name": "Stacco con trap bar",
		"about": "Uno stacco con una barra esagonale in cui ti trovi all'interno. Il busto è più eretto rispetto a uno stacco da terra convenzionale, quindi carica meno la parte bassa della schiena e più le cosce.",
		"how": [
			"Mettiti al centro della barra, con i piedi alla larghezza dei fianchi.",
			"Spingi indietro i fianchi, afferra le maniglie, schiena piatta, petto in su.",
			"Sostieni gli addominali e alzati spingendo i piedi sul pavimento; non appoggiarti all'indietro in cima.",
			"Scendi allo stesso modo e metti la barra sotto controllo."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Strappare la barra dal pavimento senza tensione.",
			"Appoggiandosi all'indietro in alto."
		]
	},
	"single-leg-romanian-deadlift": {
		"name": "Stacco rumeno a una gamba",
		"about": "Uno stacco rumeno in piedi su una gamba sola. Rafforza i muscoli posteriori della coscia e i glutei di ciascuna gamba separatamente e allena l'equilibrio.",
		"how": [
			"Stare su una gamba, ginocchio leggermente piegato, peso nella mano opposta.",
			"Piegare in avanti dal fianco; la gamba libera torna in linea con il busto.",
			"Schiena piatta, il bacino non ruota lateralmente.",
			"Torna su stringendo il gluteo della gamba in piedi."
		],
		"mistakes": [
			"Il bacino e l'anca libera ruotano verso l'alto.",
			"Una schiena arrotondata.",
			"Piegarsi dalla parte bassa della schiena invece che dall'anca."
		]
	},
	"lateral-lunge": {
		"name": "Affondo laterale",
		"about": "Un affondo che si sposta di lato. Carica le cosce e i glutei in una direzione diversa rispetto agli affondi normali e allunga l'interno coscia della gamba dritta.",
		"how": [
			"Dalla posizione eretta, fai un lungo passo laterale, con le dita dei piedi rivolte in avanti.",
			"Spingi indietro i fianchi e piega la gamba che fa un passo; l'altro rimane dritto.",
			"Entrambi i piedi appoggiati sul pavimento, petto in su.",
			"Spingi di nuovo in piedi."
		],
		"mistakes": [
			"Sollevamento del tallone della gamba piegata.",
			"Il ginocchio cede.",
			"Una schiena arrotondata."
		]
	},
	"walking-lunge": {
		"name": "Affondi in camminata",
		"about": "Affondi alternati in avanti che si muovono sul pavimento. Oltre alle cosce e ai glutei allenano l'equilibrio e la resistenza.",
		"how": [
			"Fai un lungo passo e piega entrambe le ginocchia quasi ad angolo retto.",
			"Il ginocchio posteriore va appena sopra il pavimento, il busto rimane eretto.",
			"Spingi la gamba anteriore e porta la gamba posteriore dritta nell'affondo successivo."
		],
		"mistakes": [
			"Un passo breve: il ginocchio supera le dita dei piedi e il tallone si solleva.",
			"Il ginocchio anteriore cede.",
			"Inclinare il busto in avanti."
		]
	},
	"hip-abduction-machine": {
		"name": "Abduzione dell’anca alla macchina",
		"about": "Allontanare le cosce contro resistenza mentre si è seduti. Rafforza il lato dei glutei, che sostiene il bacino quando si cammina e si corre.",
		"how": [
			"Sedersi contro lo schienale, i cuscinetti della macchina all'esterno delle ginocchia.",
			"Allarga le ginocchia con un movimento fluido e mantieni la posizione brevemente alla fine.",
			"Ritorna lentamente; non lasciare cadere il pacco pesi."
		],
		"mistakes": [
			"Oscillare e rimbalzare a fine corsa.",
			"Sollevare la schiena dallo schienale."
		]
	},
	"cable-glute-kickback": {
		"name": "Slanci posteriori al cavo",
		"about": "Calciare indietro la gamba contro un cavo basso. Isola i glutei.",
		"how": [
			"Attacca il bracciale sopra la caviglia, posizionati di fronte al cavo e tieni il telaio.",
			"Piegandosi leggermente in avanti, calciare indietro la gamba stringendo il gluteo.",
			"Il movimento proviene dall'anca; la parte bassa della schiena rimane ferma.",
			"Ritorna lentamente."
		],
		"mistakes": [
			"Inarcare la parte bassa della schiena invece di muovere l'anca.",
			"Oscillare la gamba.",
			"Rotazione del bacino di lato."
		]
	},
	"seated-calf-raise": {
		"name": "Calf raise da seduto",
		"about": "Il polpaccio si solleva con le ginocchia piegate. Da seduti, la parte più profonda del polpaccio (soleo) lavora di più.",
		"how": [
			"Avampiede sul bordo del gradino, imbottitura sopra le ginocchia.",
			"Lascia cadere i talloni in un allungamento e mantieni la posizione brevemente.",
			"Spingi sulle punte dei piedi più in alto che puoi e mantieni la posizione brevemente."
		],
		"mistakes": [
			"A corto raggio e rimbalzante.",
			"Un ritmo troppo veloce."
		]
	},
	"incline-dumbbell-press": {
		"name": "Panca inclinata con manubri",
		"about": "Una pressa con manubri su una panca con schienale rialzato. Carica la parte superiore del torace e delle spalle; ogni braccio lavora separatamente.",
		"how": [
			"Impostare lo schienale su 30–45°, tirare le scapole indietro e in basso.",
			"Abbassare i manubri sulla parte superiore del torace, con i gomiti a circa 45–70° dal corpo.",
			"Premi sulle spalle; i manubri non devono toccarsi in alto."
		],
		"mistakes": [
			"Uno schienale troppo ripido: fanno lavorare soprattutto le spalle.",
			"Inarcando la parte bassa della schiena.",
			"Gomiti ad angolo retto rispetto al corpo."
		]
	},
	"machine-chest-press": {
		"name": "Chest press alla macchina",
		"about": "Spinta in avanti su una macchina guidata. Buono per i principianti e per i set prossimi al fallimento senza uno spotter.",
		"how": [
			"Impostare il sedile in modo che le maniglie siano all'altezza della metà del petto.",
			"Le scapole tirate indietro contro il cuscino, i piedi sul pavimento.",
			"Spingi in avanti con le braccia quasi tese, ritorna lentamente nell'allungamento."
		],
		"mistakes": [
			"Spalle che rotolano in avanti e scapole che lasciano il cuscinetto.",
			"Un breve raggio di movimento.",
			"Bloccare completamente i gomiti con un rimbalzo."
		],
		"aliases": [
			"Chest press"
		]
	},
	"pec-deck": {
		"name": "Pec deck",
		"about": "Unire le braccia davanti al corpo su una macchina. Isola il torace senza lavorare sui tricipiti.",
		"how": [
			"Posiziona il sedile in modo che le braccia siano all'altezza delle spalle e i gomiti leggermente piegati.",
			"Unisci le braccia davanti al petto formando un arco; le scapole rimangono contro l'imbottitura.",
			"Ritorna lentamente nell'allungamento, solo fino a quando le spalle lo consentono senza dolore."
		],
		"mistakes": [
			"Spazio troppo ampio all'indietro: tensione alla spalla.",
			"Oscillazione e utilizzo del busto.",
			"Spalle sollevate fino alle orecchie."
		]
	},
	"arnold-press": {
		"name": "Arnold press",
		"about": "Pressa sopra la testa con manubri e palmi rotanti. Le spalle attraversano un range più ampio rispetto a una pressa normale.",
		"how": [
			"Inizia con i manubri davanti alle tue spalle, con i palmi rivolti verso di te.",
			"Mentre premi verso l'alto, ruota i palmi delle mani verso l'esterno in modo che siano rivolti in avanti nella parte superiore.",
			"Abbassare allo stesso modo indietro."
		],
		"mistakes": [
			"Appoggiarsi all'indietro e inarcare la parte bassa della schiena.",
			"Manubri troppo pesanti: la rotazione si perde.",
			"Un movimento a scatti."
		]
	},
	"upright-row": {
		"name": "Tirate al mento",
		"about": "Tirare un bilanciere o dei manubri lungo il corpo. Carica le spalle centrali e i trapezi.",
		"how": [
			"Presa alla larghezza delle spalle o più ampia.",
			"Tirare i gomiti verso l'alto e verso l'esterno; la barra viaggia vicino al tuo corpo.",
			"Fermati all'altezza del petto: non è necessario che i gomiti superino le spalle.",
			"Abbassare lentamente."
		],
		"mistakes": [
			"Una presa stretta e una tirata fino al mento sollecitano l’articolazione della spalla.",
			"Oscillare il busto.",
			"Continuare con il dolore alla spalla, quindi saltare l'esercizio."
		]
	},
	"push-press": {
		"name": "Push press",
		"about": "Una pressa dall'alto aiutata da un breve dip e un leg drive. Ti consente di sollevare più di una pressa rigorosa e allena il trasferimento della forza dalle gambe alle braccia.",
		"how": [
			"La barra poggia sulle spalle, i gomiti leggermente davanti alla barra.",
			"Immergersi brevemente e verticalmente, i talloni rimangono sul pavimento.",
			"Guida forte e premi la barra sopra la testa con le braccia.",
			"Sostieni gli addominali e i glutei in alto, torna alle spalle sotto controllo."
		],
		"mistakes": [
			"Protendersi in avanti nel tuffo.",
			"Un tuffo profondo e lento.",
			"Parte bassa della schiena arcuata nella parte superiore."
		]
	},
	"landmine-press": {
		"name": "Landmine press",
		"about": "Premendo un'estremità di una barra la cui altra estremità è ancorata al pavimento. Il percorso sale in diagonale, cosa che le spalle tollerano meglio rispetto alla pressione dritta sopra la testa.",
		"how": [
			"Tieni l'estremità della barra all'altezza della spalla, in piedi o in ginocchio.",
			"Premi diagonalmente verso l'alto e in avanti; il busto non ruota.",
			"Ritorna lentamente alla spalla."
		],
		"mistakes": [
			"Appoggiarsi all'indietro e inarcare la parte bassa della schiena.",
			"Ruotare il busto invece di lavorare sulla spalla."
		]
	},
	"t-bar-row": {
		"name": "Rematore T-bar",
		"about": "Rematore a busto inclinato con un bilanciere ancorato a un’estremità. Allena la parte centrale della schiena e i dorsali.",
		"how": [
			"Mettiti a cavalcioni della barra, piegati in avanti con la schiena piatta, le ginocchia leggermente piegate.",
			"Tirare la maniglia allo stomaco, gomiti lungo il corpo.",
			"Stringi le scapole in alto, abbassale lentamente."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Oscillare il busto e uscire dalla curva.",
			"Un breve raggio di movimento."
		]
	},
	"chest-supported-row": {
		"name": "Rematore a petto sostenuto",
		"about": "Rematore con manubri o macchina sdraiato a petto in giù su una panca inclinata. Il supporto elimina le oscillazioni e risparmia la parte bassa della schiena.",
		"how": [
			"Sdraiati a petto in giù su una panca inclinata, con le braccia pendenti liberamente.",
			"Tira indietro i gomiti lungo il corpo e stringi le scapole.",
			"Abbassarsi lentamente nel tratto."
		],
		"mistakes": [
			"Sollevare il torace dal cuscino.",
			"Alzando le spalle alle orecchie.",
			"A corto raggio."
		],
		"aliases": [
			"Rematore con appoggio al petto"
		]
	},
	"straight-arm-pulldown": {
		"name": "Pulldown a braccia tese",
		"about": "Tirare giù un cavo alto descrivendo un arco con le braccia quasi tese. Carica i dorsali senza lavorare sui bicipiti.",
		"how": [
			"Affrontare il cavo inclinandosi leggermente in avanti, le braccia quasi tese.",
			"Tirare la maniglia formando un arco fino alle cosce; i gomiti non si piegano.",
			"Risalire lentamente nel tratto."
		],
		"mistakes": [
			"Piegare i gomiti: si trasforma in una spinta verso il basso per i tricipiti.",
			"Oscillare il busto.",
			"Spalle sollevate fino alle orecchie."
		]
	},
	"dumbbell-pullover": {
		"name": "Pullover con manubrio",
		"about": "Muovere un manubrio dietro la testa sdraiati su una panca. Allunga e carica i dorsali e il petto.",
		"how": [
			"Sdraiati su una panca, tieni un manubrio con entrambe le mani sul petto, i gomiti leggermente piegati.",
			"Abbassalo descrivendo un arco dietro la testa, solo quanto lo consentono le spalle.",
			"Riportalo sul petto lungo lo stesso arco."
		],
		"mistakes": [
			"Una gamma troppo grande con un peso elevato.",
			"Inarcando la parte bassa della schiena.",
			"Piegare molto i gomiti."
		]
	},
	"preacher-curl": {
		"name": "Curl su panca Scott",
		"about": "Un curl per bicipiti con le braccia appoggiate su un cuscinetto angolato. Il supporto elimina l'oscillazione.",
		"how": [
			"Appoggia tutta la parte superiore delle braccia sul cuscinetto, con le ascelle sul bordo superiore.",
			"Abbassare la barra quasi fino ai gomiti dritti.",
			"Rannicchiatelo contraendo i bicipiti, mantenete i polsi dritti."
		],
		"mistakes": [
			"Rimbalzando sul fondo.",
			"Sollevare i gomiti dal cuscinetto.",
			"Cadendo forte sui gomiti dritti."
		]
	},
	"incline-dumbbell-curl": {
		"name": "Curl con manubri su panca inclinata",
		"about": "Un curl con manubri sdraiato su una panca inclinata. Le braccia pendono dietro il corpo, quindi i bicipiti lavorano con un allungamento maggiore.",
		"how": [
			"Impostare lo schienale a circa 45–60°, con schienale e testa supportati.",
			"Le braccia pendono verso il basso, i gomiti rimangono indietro.",
			"Arricciare i manubri contraendo i bicipiti e abbassarli lentamente con le braccia tese."
		],
		"mistakes": [
			"Muovendo i gomiti in avanti.",
			"Oscillare le spalle.",
			"Un breve raggio di movimento."
		]
	},
	"reverse-curl": {
		"name": "Curl a presa prona",
		"about": "Un curl per bicipiti con presa prona. Carica principalmente i muscoli dell'avambraccio e il muscolo sotto i bicipiti.",
		"how": [
			"Afferrare la barra sopra la mano, alla larghezza delle spalle.",
			"Tieni i gomiti lungo i fianchi e porta la barra sulle spalle.",
			"Il polso rimane dritto; abbassare lentamente."
		],
		"mistakes": [
			"Piegare i polsi.",
			"Oscillare il busto.",
			"Un peso troppo pesante."
		]
	},
	"wrist-curl": {
		"name": "Flessioni del polso",
		"about": "Piegare i polsi con un bilanciere o un manubrio. Rafforza i flessori e la presa dell'avambraccio.",
		"how": [
			"Appoggia gli avambracci sulle cosce o su una panca, con i palmi rivolti verso l'alto e i polsi oltre il bordo.",
			"Abbassa il peso allungando il polso.",
			"Arriccia i polsi e mantieni la posizione brevemente."
		],
		"mistakes": [
			"Sollevare gli avambracci dal supporto.",
			"Un movimento a scatti.",
			"Un peso troppo pesante."
		]
	},
	"overhead-triceps-extension": {
		"name": "Estensioni dei tricipiti sopra la testa",
		"about": "Raddrizzare le braccia sopra la testa con un manubrio o su un cavo. I tricipiti funzionano con uno allungamento: in uno studio questo ha costruito chiaramente più tricipiti che estensioni con le braccia lungo i fianchi.",
		"how": [
			"Tieni un manubrio sopra la testa con entrambe le mani, i gomiti rivolti in avanti e in alto.",
			"Abbassalo dietro la testa piegando i gomiti; la parte superiore delle braccia non si muove.",
			"Raddrizza le braccia."
		],
		"mistakes": [
			"Gomiti che si allargano.",
			"Inarcando la parte bassa della schiena.",
			"Muovere l'intero braccio invece che solo il gomito."
		]
	},
	"triceps-kickback": {
		"name": "Triceps kickback",
		"about": "Raddrizzare il braccio indietro mentre si è piegati con un manubrio. Un esercizio di isolamento per i tricipiti con un peso leggero.",
		"how": [
			"Piegati in avanti con una mano su una panca, l'altra parte superiore del braccio orizzontale lungo il corpo.",
			"Raddrizzare il braccio fino al blocco completo e trattenerlo brevemente.",
			"Ritorna lentamente ad angolo retto al gomito."
		],
		"mistakes": [
			"Oscillare l'intero braccio.",
			"Il gomito che cade.",
			"Un manubrio troppo pesante."
		]
	},
	"pallof-press": {
		"name": "Pallof press",
		"about": "Premere un cavo o una fascia davanti al corpo stando di lato rispetto alla resistenza. Il busto resiste alla rotazione: allena la stabilità del core.",
		"how": [
			"Mettiti di lato rispetto al cavo, tenendo la maniglia con entrambe le mani al petto.",
			"Premi le mani davanti e tienile brevemente; il busto non deve ruotare.",
			"Ritorna lentamente al petto; lavorare su entrambi i lati."
		],
		"mistakes": [
			"Rotazione del busto verso la resistenza.",
			"Parte bassa della schiena arcuata.",
			"Un peso troppo pesante."
		]
	},
	"power-clean": {
		"name": "Power clean",
		"about": "Sollevamento esplosivo di un bilanciere dal pavimento alle spalle. Allena la forza veloce; è tecnicamente impegnativo e vale la pena impararlo con un allenatore.",
		"how": [
			"Inizia come in uno stacco: schiena piatta, spalle sopra la barra.",
			"Solleva la barra lungo il corpo; sopra le ginocchia estendi in modo esplosivo anche, ginocchia e caviglie.",
			"Scendi sotto la barra e afferrala sulle spalle con i gomiti alti e in avanti.",
			"Alzarsi e riportare la barra sotto controllo."
		],
		"mistakes": [
			"Tirare con le braccia prima dell'estensione delle anche.",
			"La barra lontana dal corpo.",
			"Una schiena arrotondata che si solleva dal pavimento."
		]
	},
	"sled-push": {
		"name": "Spinta della slitta",
		"about": "Spingendo una slitta carica davanti a te. Forza e condizionamento lavorano per le gambe senza una fase di frenata, quindi tende ad esserci meno dolore muscolare in seguito.",
		"how": [
			"Appoggiarsi alle maniglie con le braccia tese o piegate, busto proteso in avanti.",
			"Spingi con passi brevi e potenti attraverso la parte anteriore del piede.",
			"La schiena è piatta, i fianchi non superano il livello delle spalle."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Passaggi troppo lunghi.",
			"Fianchi sollevati e lavoro solo con le braccia."
		]
	},
	"neutral-grip-pull-up": {
		"name": "Trazioni a presa neutra",
		"about": "Pull-up su maniglie parallele con i palmi rivolti l'uno verso l'altro. I gomiti e le spalle di solito li tollerano meglio.",
		"how": [
			"Afferra le maniglie parallele, inizia da appeso con le braccia tese.",
			"Abbassa le scapole e porta il mento sopra le maniglie.",
			"Abbassarsi lentamente fino all'estensione completa."
		],
		"mistakes": [
			"Metà del range di movimento.",
			"Oscillare le gambe.",
			"Spalle vicino alle orecchie in basso."
		]
	},
	"pseudo-planche-push-up": {
		"name": "Piegamenti pseudo planche",
		"about": "Flessioni con le mani spostate sui fianchi e il corpo inclinato in avanti. Carica pesantemente le spalle anteriori e si prepara per la planche.",
		"how": [
			"Posizione push-up, dita rivolte verso l'esterno o all'indietro, mani all'altezza della vita.",
			"Inclinati in avanti in modo che le spalle siano davanti ai palmi delle mani.",
			"Esegui le flessioni in posizione magra, con i gomiti chiusi e il corpo su una linea."
		],
		"mistakes": [
			"Perdere l'inclinazione durante la discesa.",
			"Parte bassa della schiena arcuata.",
			"Polsi sovraccarichi senza riscaldamento."
		]
	},
	"ring-push-up": {
		"name": "Piegamenti agli anelli",
		"about": "Push-up con le mani sugli anelli ginnici. Il supporto instabile fa lavorare maggiormente le spalle e il core.",
		"how": [
			"Posiziona gli anelli in basso sopra il pavimento, posizione push-up con il corpo dritto.",
			"Abbassarsi sotto controllo, mantenendo gli anelli vicini al corpo.",
			"Premere verso l'alto e ruotare leggermente gli anelli in alto."
		],
		"mistakes": [
			"Gli anelli si allontanano.",
			"Parte bassa della schiena arcuata.",
			"Gomiti lontani dal corpo."
		]
	},
	"ring-row": {
		"name": "Rematore agli anelli",
		"about": "File appese ad anelli o cinghie di sospensione. La difficoltà cambia con l'angolazione del corpo.",
		"how": [
			"Tieni gli anelli e inclinati all'indietro con il corpo dritto; più è orizzontale, più è difficile.",
			"Tira il petto verso gli anelli, i gomiti lungo il corpo.",
			"Stringi le scapole e abbassale lentamente."
		],
		"mistakes": [
			"Fianchi cadenti.",
			"Il mento sporge in avanti invece di sollevare il petto.",
			"A corto raggio."
		]
	},
	"ring-dip": {
		"name": "Dip agli anelli",
		"about": "Immerse in un supporto su anelli. Molto più difficile che sulle parallele: è necessario prima un supporto stabile.",
		"how": [
			"Nel supporto, tieni gli anelli sui fianchi, le braccia tese, le spalle abbassate.",
			"Abbassarsi con i gomiti chiusi e una leggera inclinazione in avanti, formando circa un angolo retto ai gomiti.",
			"Premere verso l'alto e ruotare leggermente gli anelli in alto."
		],
		"mistakes": [
			"Anelli lontani dal corpo.",
			"Andare troppo in profondità senza il controllo delle spalle.",
			"Iniziare prima di poter sostenere il supporto."
		]
	},
	"nordic-hamstring-curl": {
		"name": "Nordic hamstring curl",
		"about": "Abbassare lentamente il busto in avanti da in ginocchio con le caviglie ancorate. Carichi pesantemente i muscoli posteriori della coscia durante la frenata.",
		"how": [
			"Inginocchiati su un tappetino, ancora le caviglie sotto un supporto o chiedi a un partner di tenerle.",
			"Mantieni il corpo in linea dalle ginocchia alla testa.",
			"Abbassati in avanti il più lentamente possibile per i muscoli posteriori della coscia.",
			"Riprenditi con le mani e spingiti indietro."
		],
		"mistakes": [
			"Rottura ai fianchi.",
			"Cadere rapidamente senza frenare.",
			"Troppe ripetizioni all’inizio: l’esercizio provoca molti dolori muscolari."
		]
	},
	"cossack-squat": {
		"name": "Cossack squat",
		"about": "Uno squat profondo con una gamba sola in posizione ampia con l'altra gamba tesa. Aumenta la forza e allo stesso tempo migliora la mobilità dell'anca.",
		"how": [
			"Mantieni una posizione ampia.",
			"Sposta il peso su una gamba ed esegui uno squat profondo; l'altra gamba è dritta con le punte in alto.",
			"Il tallone della gamba piegata rimane abbassato, il petto in alto.",
			"Torna al centro e cambia lato."
		],
		"mistakes": [
			"Il sollevamento del tallone.",
			"Il ginocchio cede.",
			"Una schiena arrotondata."
		]
	},
	"jumping-lunge": {
		"name": "Affondi con salto",
		"about": "Affondi in cui le gambe si scambiano in un salto. Lavoro esplosivo e condizionante per le gambe.",
		"how": [
			"Inizia con un affondo, con il busto in posizione verticale.",
			"Salta in alto e scambia le gambe in aria.",
			"Atterra dolcemente con un affondo dall'altra parte e continua."
		],
		"mistakes": [
			"Un atterraggio duro.",
			"Il ginocchio cede.",
			"Il ginocchio posteriore colpisce il pavimento."
		]
	},
	"box-jump": {
		"name": "Box jump",
		"about": "Un salto a due piedi su una scatola. Allena l'esplosività delle gambe; scendi, non salti giù.",
		"how": [
			"Mettiti di fronte al box, con i piedi alla larghezza dei fianchi.",
			"Immergiti, oscilla le braccia e salta.",
			"Atterra dolcemente con i piedi interi sul box e alzati in piedi.",
			"Dimettiti."
		],
		"mistakes": [
			"Box troppo alto: atterraggio in uno squat profondo.",
			"Atterraggio sul bordo della scatola.",
			"Saltare giù all'indietro."
		]
	},
	"single-leg-calf-raise": {
		"name": "Calf raise a una gamba",
		"about": "Il polpaccio si solleva stando su una gamba, idealmente sul bordo di un gradino. Carica il polpaccio anche senza peso.",
		"how": [
			"Stai con la punta del piede sul bordo di un gradino, tenendoti leggermente.",
			"Fai allungare il tallone.",
			"Spingi sulle punte dei piedi più in alto che puoi, mantieni la posizione brevemente e abbassati lentamente."
		],
		"mistakes": [
			"Rimbalzare e a corto raggio.",
			"Piegare il ginocchio.",
			"Un ritmo veloce."
		]
	},
	"wall-sit": {
		"name": "Sedia al muro",
		"about": "Effettuare un mezzo squat con la schiena contro il muro. Lavoro statico per la parte anteriore delle cosce.",
		"how": [
			"Appoggia la schiena al muro e scivola verso il basso finché le cosce non sono orizzontali.",
			"Ginocchia sopra le caviglie, tutta la schiena contro il muro.",
			"Mantieni la posizione e respira con calma."
		],
		"mistakes": [
			"Mani appoggiate sulle cosce.",
			"Ginocchia ben oltre le dita dei piedi.",
			"Trattenendo il respiro."
		]
	},
	"ab-wheel-rollout": {
		"name": "Rollout con ruota addominale",
		"about": "Rotolamento con una ruota per addominali da un ginocchio. Gli addominali impediscono alla parte bassa della schiena di inarcarsi: un esercizio impegnativo per il core.",
		"how": [
			"Inginocchiati, ruota sotto le spalle, piega il bacino e contrai gli addominali.",
			"Rotola in avanti solo finché riesci a mantenere la parte bassa della schiena piatta.",
			"Torna indietro tirando con gli addominali e le braccia."
		],
		"mistakes": [
			"L'inarcamento della parte bassa della schiena.",
			"Andare troppo lontano.",
			"Ritornare spostando indietro i fianchi invece di usare gli addominali."
		]
	},
	"lying-leg-raise": {
		"name": "Sollevamento delle gambe da sdraiato",
		"about": "Alzare le gambe dritte sdraiati sulla schiena. Fa lavorare gli addominali e i flessori dell'anca.",
		"how": [
			"Sdraiati sulla schiena, premi la parte bassa della schiena sul tappetino, le braccia lungo i fianchi.",
			"Alza le gambe dritte in verticale.",
			"Abbassali lentamente fino a poco sopra il pavimento; la parte bassa della schiena non deve sollevarsi."
		],
		"mistakes": [
			"La parte bassa della schiena si inarca mentre ti abbassi.",
			"Oscillante.",
			"Sollevare la testa e tendere il collo."
		]
	},
	"toes-to-bar": {
		"name": "Toes to bar",
		"about": "Alzare le gambe in sospensione fino alla sbarra. Un passo più difficile del sollevamento della gamba sospesa.",
		"how": [
			"Appendere alla rovescia, scapole abbassate.",
			"Alza le gambe e tocca la barra con le dita dei piedi.",
			"Abbassarsi lentamente senza oscillare."
		],
		"mistakes": [
			"Un grande swing con tutto il corpo.",
			"Una sospensione passiva con le spalle vicino alle orecchie.",
			"Far cadere le gambe senza controllo."
		]
	},
	"dragon-flag": {
		"name": "Dragon flag",
		"about": "Abbassare il corpo dritto stando sdraiati appoggiandosi solo sulle scapole. Un esercizio per gli addominali molto impegnativo.",
		"how": [
			"Sdraiati su una panca e afferra un sostegno solido dietro la testa.",
			"Solleva il tuo corpo come un candelabro, sostenuto solo dalle scapole.",
			"Abbassa lentamente il corpo dritto; i fianchi non si piegano.",
			"Fermati appena sopra la panca e risali."
		],
		"mistakes": [
			"Rottura ai fianchi.",
			"Pressione sul collo invece che sulle scapole.",
			"Iniziare senza i passi più facili (gambe piegate, solo abbassamento)."
		]
	},
	"dead-bug": {
		"name": "Dead bug",
		"about": "Estendi alternativamente il braccio e la gamba opposti mentre sei sdraiato sulla schiena. Insegna a mantenere ferma la parte bassa della schiena mentre gli arti si muovono.",
		"how": [
			"Sdraiati sulla schiena, le braccia tese verso l'alto, le ginocchia e i fianchi ad angolo retto.",
			"Premi la parte bassa della schiena sul tappetino.",
			"Estendi lentamente il braccio destro sopra la testa e la gamba sinistra appena sopra il pavimento.",
			"Torna indietro e cambia lato."
		],
		"mistakes": [
			"La parte bassa della schiena si solleva dal tappetino.",
			"Un ritmo veloce.",
			"Trattenendo il respiro."
		]
	},
	"bird-dog": {
		"name": "Bird dog",
		"about": "Estendere il braccio e la gamba opposti a quattro zampe. Allena la stabilità della colonna vertebrale e dei glutei.",
		"how": [
			"A quattro zampe, i palmi delle mani sotto le spalle, le ginocchia sotto i fianchi.",
			"Estendi il braccio destro in avanti e la gamba sinistra indietro in linea con il busto.",
			"Aspetta brevemente; il bacino non ruota.",
			"Torna indietro e cambia lato."
		],
		"mistakes": [
			"Inarcare la parte bassa della schiena mentre la gamba si estende.",
			"Rotazione del bacino di lato.",
			"Oscillazione veloce."
		]
	},
	"copenhagen-plank": {
		"name": "Plank di Copenhagen",
		"about": "Un plank laterale con la gamba superiore appoggiata su una panca. Oltre agli obliqui carica molto l'interno coscia.",
		"how": [
			"Sdraiati su un fianco, l'avambraccio sotto la spalla, la gamba superiore sulla panca.",
			"Alza i fianchi in linea, porta la gamba inferiore verso quella superiore.",
			"Mantieni il corpo dritto; la versione più facile ha il ginocchio sulla panca."
		],
		"mistakes": [
			"I fianchi cadenti.",
			"Rotazione del busto in avanti.",
			"Trattenere troppo a lungo all'inizio."
		]
	},
	"back-lever": {
		"name": "Back lever",
		"about": "Mantenere una posizione orizzontale sotto una barra o degli anelli rivolti verso il pavimento. Carica le spalle in estensione – procedi attraverso passaggi più semplici.",
		"how": [
			"Da sospeso, passa le gambe tra le braccia in una posizione skin-the-cat.",
			"Abbassa il corpo in posizione orizzontale, con le braccia tese.",
			"Sostieni gli addominali e i glutei, mantieni il corpo dritto.",
			"Inizia con una piega ed estendi gradualmente le gambe."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Parte bassa della schiena arcuata.",
			"Saltare passi più facili – sovraccaricare gomiti e spalle."
		]
	},
	"bear-crawl": {
		"name": "Bear crawl",
		"about": "Strisciare sulle mani e sulle punte dei piedi con le ginocchia appena sopra il pavimento. Carica le spalle, il core e la coordinazione.",
		"how": [
			"A quattro zampe, solleva le ginocchia di qualche centimetro dal pavimento.",
			"Andare avanti con la mano e il piede opposti insieme.",
			"Mantieni la schiena orizzontale, passi brevi."
		],
		"mistakes": [
			"Fianchi sollevati.",
			"Oscillare i fianchi da un lato all'altro.",
			"Passaggi troppo lunghi."
		]
	},
	"reverse-plank": {
		"name": "Plank inverso",
		"about": "Tenendo un plank inverso, a faccia in su. Rafforza la parte posteriore del corpo e apre le spalle.",
		"how": [
			"Sedersi con le gambe dritte, i palmi delle mani dietro i fianchi.",
			"Solleva i fianchi finché il tuo corpo non è in linea dai talloni alle spalle.",
			"Contrai i glutei, spingi il petto verso l'alto."
		],
		"mistakes": [
			"I fianchi cadenti.",
			"Le spalle si alzano fino alle orecchie.",
			"Testa gettata all'indietro."
		]
	},
	"kettlebell-clean-and-press": {
		"name": "Kettlebell clean and press",
		"about": "Pulisci il kettlebell sulla spalla e pressalo sopra la testa in una ripetizione. Carichi tutto il corpo.",
		"how": [
			"Pulisci il kettlebell con un'oscillazione dell'anca nel rack all'altezza della spalla – avambraccio verticale, gomito al tuo fianco.",
			"Sostieni gli addominali e i glutei e spingili sopra la testa.",
			"Abbassalo fino alla spalla e continua con la ripetizione successiva con un'oscillazione tra le gambe."
		],
		"mistakes": [
			"La campana che batte l'avambraccio sul pulito.",
			"Appoggiandosi alla spinta.",
			"Tirare con il braccio invece di oscillare con i fianchi."
		]
	},
	"kettlebell-push-press": {
		"name": "Kettlebell push press",
		"about": "Premere la campana sopra la testa con l'aiuto delle gambe. Ti consente di sollevare un kettlebell più pesante o più ripetizioni rispetto a un press rigoroso.",
		"how": [
			"Campana nel rack sulla spalla, gomito al tuo fianco.",
			"Immergere brevemente e guidare con forza.",
			"Premi la campana sopra la testa e rinforza il busto in alto.",
			"Parte bassa della schiena fino alla spalla."
		],
		"mistakes": [
			"Protendersi in avanti nel tuffo.",
			"Parte bassa della schiena arcuata nella parte superiore.",
			"Un tuffo lento e profondo."
		]
	},
	"kettlebell-high-pull": {
		"name": "Kettlebell high pull",
		"about": "Uno swing che termina tirando il campanello alla spalla. Un passo tra lo swing e lo snatch.",
		"how": [
			"Inizia come uno swing con un braccio solo.",
			"Nella parte superiore dello swing, porta la campana sulla spalla, con il gomito alto e indietro.",
			"Lascialo andare di nuovo in avanti e continua con un'oscillazione tra le gambe."
		],
		"mistakes": [
			"Tirare con il braccio invece di oscillare con i fianchi.",
			"Il gomito più in basso del polso.",
			"Schiena arrotondata nella parte inferiore."
		]
	},
	"kettlebell-front-squat": {
		"name": "Front squat con kettlebell",
		"about": "Uno squat con uno o due kettlebell sulle spalle. Il peso davanti costringe a un busto eretto e addominali rinforzati.",
		"how": [
			"Bells in rack alle spalle, gomiti chiusi, avambracci verticali.",
			"Accovacciati tra le ginocchia, i talloni sul pavimento, il petto in su.",
			"Spingi verso l'alto attraverso tutto il piede."
		],
		"mistakes": [
			"Gomiti cadenti e parte superiore della schiena arrotondata.",
			"Sollevamento dei talloni.",
			"Le ginocchia cedono."
		]
	},
	"kettlebell-lunge": {
		"name": "Affondi con kettlebell",
		"about": "Affondi con campana al petto o alla spalla. Carica ciascuna gamba separatamente e il nucleo.",
		"how": [
			"Tieni il campanello al petto o alla spalla.",
			"Fai un passo indietro o in avanti in un affondo, con entrambe le ginocchia ad angolo retto.",
			"Busto in posizione eretta, spingiti nuovamente in posizione eretta."
		],
		"mistakes": [
			"Inclinare il busto in avanti.",
			"Il ginocchio cede.",
			"Un passo breve."
		]
	},
	"suitcase-carry": {
		"name": "Suitcase carry",
		"about": "Camminare con un peso solo in una mano. Il busto resiste all'inclinazione – carica gli obliqui e la presa.",
		"how": [
			"Solleva il kettlebell con la schiena piatta come in uno stacco.",
			"Cammina a testa alta, con le spalle all'altezza.",
			"Non sporgersi verso o allontanarsi dal peso; lavorare su entrambi i lati."
		],
		"mistakes": [
			"Appoggiando il busto.",
			"La spalla dal lato del peso si solleva.",
			"Passi troppo lunghi e affrettati."
		]
	},
	"hiking": {
		"name": "Escursionismo",
		"about": "Una camminata più lunga su terreno, spesso con dislivello e zaino. Lavoro di resistenza a bassa intensità.",
		"how": [
			"Mantieni un ritmo che ti consenta di parlare senza intoppi.",
			"Accorcia il tuo passo in salita; in discesa, frenare dolcemente con le ginocchia piegate.",
			"Porta acqua e cibo durante le escursioni più lunghe; i bastoncini facilitano le ginocchia durante le discese."
		],
		"mistakes": [
			"Inizio troppo veloce.",
			"Passi lunghi e duri nelle discese.",
			"Nuovi stivali per una lunga camminata."
		]
	},
	"stair-climbing": {
		"name": "Salita delle scale",
		"about": "Salire le scale o utilizzare un montascale. Cardio che carica di più cosce e glutei rispetto alla camminata in piano.",
		"how": [
			"Salire su tutto il piede e spingere attraverso il tallone.",
			"Mantieni il busto in posizione verticale.",
			"Sulla macchina, toccare solo leggermente le guide."
		],
		"mistakes": [
			"Appeso ai binari.",
			"Camminare solo sulle punte.",
			"Proteso in avanti con la schiena arrotondata."
		]
	},
	"cross-country-skiing": {
		"name": "Sci di fondo",
		"about": "Sci classico o stile skate. Lavoro di resistenza per tutto il corpo con poco impatto.",
		"how": [
			"Spostare sempre tutto il peso sullo sci da scivolamento.",
			"Spingere indietro con i pali; le braccia lavorano dalle spalle e dal busto.",
			"Imposta il tuo ritmo in base alla respirazione e alla frequenza cardiaca."
		],
		"mistakes": [
			"Peso al centro tra gli sci.",
			"Una breve spinta solo dai gomiti.",
			"Vestiti troppo caldi e troppo poco da bere."
		]
	},
	"stationary-bike": {
		"name": "Cyclette",
		"about": "Andare in bicicletta stazionaria. Cardio senza impatto, adatto anche per una giornata facile o quando la corsa è un problema.",
		"how": [
			"Impostare la sella in modo che il ginocchio rimanga leggermente piegato nella parte inferiore della pedalata.",
			"Pedalare dolcemente, solitamente 80–100 giri al minuto.",
			"Modifica resistenza e cadenza in base all'obiettivo della sessione."
		],
		"mistakes": [
			"Una sella troppo bassa – ginocchia sovraccariche.",
			"Un equipaggiamento pesante con una cadenza bassa.",
			"Schiena arrotondata e peso sulle mani."
		]
	},
	"inline-skating": {
		"name": "Pattinaggio in linea",
		"about": "Pattinaggio sui pattini in linea. Lavoro di resistenza per gambe e glutei con poco impatto.",
		"how": [
			"Pattina in posizione leggermente accovacciata, con il busto leggermente inclinato in avanti.",
			"Spingi lateralmente con l'intero bordo del pattino.",
			"Indossare un casco e protezioni per i polsi."
		],
		"mistakes": [
			"Ginocchia dritte.",
			"Spingendo all'indietro dalla punta.",
			"Pattinaggio senza protezione."
		]
	},
	"hill-sprints": {
		"name": "Sprint in salita",
		"about": "Brevi e veloci sforzi in salita con facile rientro in discesa. Forza nella corsa con un impatto minore rispetto allo sprint in piano.",
		"how": [
			"Riscaldati a fondo con una corsa facile prima del primo sforzo.",
			"Corri in salita con passi brevi e veloci, ginocchia più alte, braccia che lavorano.",
			"Cammina o fai jogging facilmente e riposa prima dello sforzo successivo."
		],
		"mistakes": [
			"Nessun riscaldamento.",
			"Piegatura in vita.",
			"Correre veloce – impatto inutile."
		]
	},
	"deep-squat-hold": {
		"name": "Tenuta in squat profondo",
		"about": "Tenendo uno squat profondo con i talloni sul pavimento. Migliora la mobilità dell'anca e della caviglia.",
		"how": [
			"Piedi leggermente più larghi dei fianchi, dita leggermente in fuori.",
			"Siediti nel tuo squat più profondo; i talloni restano bassi.",
			"Allarga le ginocchia con i gomiti, solleva il petto.",
			"All'inizio aggrappati a un supporto."
		],
		"mistakes": [
			"Sollevamento dei talloni.",
			"Le ginocchia cedono.",
			"Forzare la gamma attraverso il dolore."
		]
	},
	"couch-stretch": {
		"name": "Couch stretch",
		"about": "Allungamento della parte anteriore della coscia e dei flessori dell'anca in ginocchio con la parte superiore del piede contro un muro o un divano.",
		"how": [
			"Inginocchiati con la schiena al muro, la parte superiore del piede posteriore contro il muro, l'altra gamba in avanti in un affondo.",
			"Piega il bacino e contrai il gluteo della gamba posteriore.",
			"Raddrizza lentamente il busto; tenere premuto 30–60 secondi per lato."
		],
		"mistakes": [
			"Inarcare la parte bassa della schiena invece di piegare il bacino.",
			"Inizio troppo aggressivo.",
			"Trattenendo il respiro."
		]
	},
	"90-90-hip-stretch": {
		"name": "Stretching delle anche 90/90",
		"about": "Sedersi con entrambe le ginocchia piegate ad angolo retto, una gamba davanti e l'altra di lato. Migliora la rotazione dell'anca.",
		"how": [
			"Sedersi con il ginocchio anteriore e quello posteriore piegati ad angolo retto.",
			"Mantieni il busto eretto e piegati in avanti con la schiena piatta sopra lo stinco anteriore.",
			"Tieni premuto, quindi ruota dolcemente le ginocchia verso l'altro lato."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Forzare il ginocchio a terra.",
			"Appoggiando tutto il peso sulle mani."
		]
	},
	"shoulder-pass-through": {
		"name": "Shoulder pass-through",
		"about": "Muovi un bastone o una fascia con le braccia tese sopra la testa dietro la schiena e la schiena. Mobilizza le spalle prima dell'allenamento.",
		"how": [
			"Tieni un bastone o una fascia con una presa ampia davanti a te.",
			"Con le braccia tese muovilo descrivendo un arco sopra la testa dietro la schiena.",
			"Ritorno allo stesso modo; restringere gradualmente la presa."
		],
		"mistakes": [
			"Piegare i gomiti.",
			"Una presa troppo stretta.",
			"Parte bassa della schiena arcuata e costole svasate."
		]
	},
	"downward-dog": {
		"name": "Cane a testa in giù",
		"about": "Una posa yoga a forma di V rovesciata. Distende la parte posteriore delle gambe e apre le spalle.",
		"how": [
			"Dalla posizione di push-up, solleva i fianchi su e indietro.",
			"Premi i palmi delle mani sul pavimento, porta il petto verso le cosce.",
			"Spingi i talloni verso il pavimento; piega le ginocchia se i muscoli posteriori della coscia sono tesi."
		],
		"mistakes": [
			"Una schiena arrotondata a causa delle ginocchia dritte.",
			"Spalle vicino alle orecchie.",
			"Peso solo sui polsi."
		]
	},
	"cobra-stretch": {
		"name": "Posizione del cobra",
		"about": "Piegamento della schiena sdraiato sulla pancia, sostenuto sui palmi delle mani. Allunga gli addominali e la parte anteriore dei fianchi.",
		"how": [
			"Sdraiati sullo stomaco, i palmi delle mani sotto le spalle.",
			"Solleva il petto raddrizzando le braccia; i tuoi fianchi rimangono sul pavimento.",
			"Abbassa le spalle dalle orecchie e guarda avanti."
		],
		"mistakes": [
			"Spalle vicino alle orecchie.",
			"Gettare la testa indietro.",
			"Spingendo nel mal di schiena."
		]
	},
	"wrist-stretch": {
		"name": "Stretching del polso",
		"about": "Allungamento dei flessori e degli estensori dell'avambraccio. Utile prima degli esercizi di supporto e delle verticali.",
		"how": [
			"A quattro zampe, posiziona i palmi delle mani sul pavimento con le dita rivolte l'una verso l'altra o verso le ginocchia.",
			"Sposta lentamente il peso indietro finché non senti un allungamento nell'avambraccio.",
			"Gira le mani sulla schiena e allunga delicatamente l'altro lato."
		],
		"mistakes": [
			"Troppo peso sulle mani.",
			"Rimbalzando.",
			"Continuando attraverso un dolore acuto."
		]
	},
	"world-s-greatest-stretch": {
		"name": "World's greatest stretch",
		"about": "Un lungo affondo con la mano sul pavimento e il petto che ruota verso il soffitto. Mobilizza i fianchi, la parte superiore della schiena e i muscoli posteriori della coscia in un unico movimento.",
		"how": [
			"Fai un lungo affondo e metti entrambe le mani sul pavimento accanto al piede anteriore.",
			"Abbassare il gomito della mano accanto al piede anteriore verso il pavimento.",
			"Ruota quella stessa mano verso il soffitto e prenditene cura.",
			"Riporta la mano verso il basso, raddrizza la gamba anteriore e cambia lato."
		],
		"mistakes": [
			"Il ginocchio posteriore e i fianchi cadono.",
			"Rotazione dalla parte bassa della schiena invece che dal torace.",
			"Un ritmo veloce."
		]
	},
	"lat-stretch": {
		"name": "Stretching dei dorsali",
		"about": "Allungare il lato della schiena in posizione di sospensione, piegato con supporto o in ginocchio con le mani su una panca.",
		"how": [
			"Tieni un supporto all'altezza della vita e fai un passo indietro.",
			"Piegati in avanti con le braccia tese e spingi indietro i fianchi.",
			"Per allungare di più un lato, sposta leggermente i fianchi di lato; tenere premuto 30–60 secondi."
		],
		"mistakes": [
			"Una parte bassa della schiena arrotondata invece di un allungamento nella parte laterale della schiena.",
			"Gomiti piegati.",
			"Trattenimento troppo breve."
		]
	},
	"foam-rolling": {
		"name": "Foam rolling",
		"about": "Far rotolare lentamente i muscoli su un rullo di schiuma. Allevia brevemente la rigidità e migliora la libertà di movimento prima o dopo l'allenamento.",
		"how": [
			"Metti il muscolo sul rullo e lascia che porti parte del tuo peso corporeo.",
			"Rullare lentamente lungo il muscolo, circa 30–60 secondi per area.",
			"Rimani un momento in un punto delicato e respira."
		],
		"mistakes": [
			"Rotolare direttamente sulle articolazioni e sulla parte inferiore della colonna vertebrale.",
			"Rotolando velocemente.",
			"Premendo in un dolore acuto."
		]
	},
	"decline-bench-press": {
		"name": "Panca declinata con bilanciere",
		"about": "Una pressa con bilanciere su una panca inclinata a testa in giù. Carichi di più la parte inferiore del torace e le spalle lavorano meno che su una panca piana.",
		"how": [
			"Aggancia i piedi sotto i cuscinetti e sdraiati, unisci le scapole.",
			"Abbassare la barra sotto controllo fino alla parte inferiore del torace.",
			"Premilo indietro sulle spalle; non bloccare i gomiti."
		],
		"mistakes": [
			"Far rimbalzare la barra sul petto.",
			"I gomiti si allargano ad angolo retto rispetto al corpo.",
			"Sollevare la testa dalla panca."
		]
	},
	"floor-press": {
		"name": "Floor press",
		"about": "Premendo un bilanciere o dei manubri stesi sul pavimento. Il pavimento ferma i gomiti a metà, quindi risparmia le spalle e rafforza soprattutto il lockout.",
		"how": [
			"Sdraiati sul pavimento, le gambe piegate o dritte, le scapole tirate indietro.",
			"Abbassa il peso finché la parte superiore delle braccia non tocca il pavimento.",
			"Fai una breve pausa e premi di nuovo su."
		],
		"mistakes": [
			"Gomiti che colpiscono il pavimento senza controllo.",
			"Far rimbalzare le braccia dal pavimento.",
			"Parte bassa della schiena arcuata con fianchi sollevati."
		]
	},
	"z-press": {
		"name": "Z press",
		"about": "Una pressa dall'alto seduta sul pavimento con le gambe dritte. Senza supporto per la schiena o spinta delle gambe, mette alla prova la forza delle spalle e il rinforzo del tronco.",
		"how": [
			"Siediti sul pavimento, le gambe dritte davanti a te, il busto eretto.",
			"Tieni un bilanciere o dei manubri sulle spalle, con gli addominali tesi.",
			"Spingi il peso sopra la testa senza inclinarti all'indietro.",
			"Abbassarsi lentamente fino alle spalle."
		],
		"mistakes": [
			"Appoggiarsi allo schienale durante la spinta.",
			"Una schiena arrotondata a causa dei muscoli posteriori della coscia stretti.",
			"Un peso troppo pesante fin dall'inizio."
		]
	},
	"cable-lateral-raise": {
		"name": "Alzate laterali al cavo",
		"about": "Un rilancio laterale a un braccio su un cavo basso. Il cavo mantiene il muscolo in tensione anche nella parte finale del movimento, dove un manubrio non pesa quasi nulla.",
		"how": [
			"Mettiti di lato rispetto al cavo, tenendo la maniglia con l'altra mano davanti al tuo corpo.",
			"Alzare il braccio lateralmente all'altezza delle spalle, con il gomito leggermente piegato.",
			"Fare una breve pausa in alto e abbassare lentamente."
		],
		"mistakes": [
			"Alzando le spalle all'orecchio.",
			"Oscillare il busto.",
			"Sollevamento sopra l'altezza delle spalle."
		]
	},
	"machine-shoulder-press": {
		"name": "Shoulder press alla macchina",
		"about": "Una pressa aerea su una macchina guidata. Non richiede stabilizzazione, quindi è adatto ai principianti o alla fine di un allenamento.",
		"how": [
			"Posizionare il sedile in modo che le maniglie siano all'altezza delle spalle.",
			"Appoggia la schiena, rinforza gli addominali e premi le maniglie verso l'alto.",
			"Abbassarsi sotto controllo senza abbassare il peso."
		],
		"mistakes": [
			"Inarcando la parte bassa della schiena.",
			"Un breve raggio di movimento.",
			"Far scattare i gomiti in lockout."
		]
	},
	"reverse-pec-deck": {
		"name": "Reverse pec deck",
		"about": "Tirare indietro le braccia su una macchina per pettorali rivolta verso il pad. Rafforza la parte posteriore delle spalle e i muscoli tra le scapole.",
		"how": [
			"Sedersi di fronte al cuscino, tenendo le maniglie davanti a sé all'altezza delle spalle.",
			"Apri le braccia all'indietro descrivendo un arco, i gomiti leggermente piegati.",
			"Fai una breve pausa alla fine e ritorna lentamente."
		],
		"mistakes": [
			"Alzando le spalle alle orecchie.",
			"Oscillare il movimento.",
			"Piegare i gomiti e tirare come in un rematore."
		]
	},
	"box-squat": {
		"name": "Box squat",
		"about": "Uno squat con bilanciere in cui ti siedi brevemente su una scatola in basso. Ti insegna a spingere indietro i fianchi e dona ogni volta la stessa profondità.",
		"how": [
			"Posiziona la scatola in modo che le cosce siano parallele al pavimento nella parte inferiore.",
			"Spingi i fianchi indietro e abbassati sotto controllo sul box.",
			"Sedersi brevemente con il busto rinforzato.",
			"Alzarsi spingendo con tutto il piede."
		],
		"mistakes": [
			"Caduta sul box senza controllo.",
			"Rilassare il busto stando seduti.",
			"Oscillare il busto per andare avanti."
		]
	},
	"zercher-squat": {
		"name": "Zercher squat",
		"about": "Uno squat con la barra tenuta nell'incavo dei gomiti davanti al corpo. Carichi pesantemente il core e la parte superiore della schiena e consente un busto eretto.",
		"how": [
			"Tieni la barra nell'incavo dei gomiti, con le mani giunte o sul petto.",
			"Tieni i gomiti chiusi e il petto in alto.",
			"Accovacciati tra le ginocchia, con i gomiti rivolti verso di loro.",
			"Alzarsi mantenendo il busto eretto."
		],
		"mistakes": [
			"Una parte superiore della schiena arrotondata.",
			"La barra lontana dal corpo.",
			"Un peso troppo pesante prima che i gomiti si abituino."
		]
	},
	"rack-pull": {
		"name": "Rack pull",
		"about": "Uno stacco con un raggio d'azione ridotto; la barra inizia su blocchi o perni attorno alle ginocchia. Rafforza la parte superiore della trazione e della presa.",
		"how": [
			"Posiziona la barra sui perni appena sotto o sopra le ginocchia.",
			"Sali sulla sbarra, schiena piatta, spalle sopra la sbarra.",
			"Preparati e porta i fianchi in avanti per stare in piedi.",
			"Abbassare sotto controllo sui perni."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Appoggiandosi all'indietro in alto.",
			"Far cadere la barra sui birilli."
		]
	},
	"reverse-lunge": {
		"name": "Affondo all’indietro",
		"about": "Un affondo con un passo indietro. È più facile per le ginocchia rispetto a un affondo in avanti e più facile da bilanciare.",
		"how": [
			"Dalla posizione eretta, fai un lungo passo indietro sulle punte dei piedi.",
			"Abbassare il ginocchio posteriore verso il pavimento, con il busto in posizione eretta.",
			"Spingi la gamba anteriore per tornare in piedi."
		],
		"mistakes": [
			"Un passo breve, il ginocchio anteriore ben oltre le dita dei piedi.",
			"Il ginocchio anteriore cede.",
			"Inclinare il busto in avanti."
		]
	},
	"cable-pull-through": {
		"name": "Cable pull-through",
		"about": "Tirare un cavo basso attraverso le gambe con una cerniera dell'anca. Insegna lo stesso movimento dello stacco o dello swing, ma con poco carico sulla parte bassa della schiena.",
		"how": [
			"Stai con le spalle al cavo, tenendo la corda tra le gambe.",
			"Spingi i fianchi indietro, con la schiena piatta, le ginocchia leggermente piegate.",
			"Porta i fianchi in avanti fino a stare in piedi contraendo i glutei.",
			"Ritorna lentamente mentre la corda ti riporta indietro."
		],
		"mistakes": [
			"Tirare con le braccia invece che con i fianchi.",
			"Accovacciarsi invece di fare perno sui fianchi.",
			"Appoggiandosi all'indietro in alto."
		]
	},
	"reverse-hyperextension": {
		"name": "Iperestensioni inverse",
		"about": "Alzare entrambe le gambe dietro di te sdraiato a faccia in giù su una panca o una macchina. Rafforza i glutei e i muscoli posteriori della coscia senza che una barra prema sulla colonna vertebrale.",
		"how": [
			"Sdraiati con il busto sulla panca, i fianchi sul bordo, le gambe pendenti.",
			"Tieni la panca e solleva le gambe dritte all'altezza del busto.",
			"Contrai i glutei in alto e abbassali lentamente."
		],
		"mistakes": [
			"Oscillare le gambe.",
			"Inarcare la parte bassa della schiena sopra il livello del busto.",
			"Sollevare la testa e inclinarsi all'indietro."
		]
	},
	"leg-press-calf-raise": {
		"name": "Calf raise alla leg press",
		"about": "Sollevamento dei polpacci su una pressa per gambe. Permette un carico pesante senza pressione sulla colonna vertebrale.",
		"how": [
			"Metti le punte dei piedi sul bordo inferiore della piattaforma, senza toccare i talloni.",
			"Gambe quasi tese, tenere le sicure agganciate.",
			"Spingi via la piattaforma con le dita dei piedi e fermati in alto.",
			"Abbassa lentamente i talloni eseguendo un allungamento."
		],
		"mistakes": [
			"Sblocco dei fermi di sicurezza.",
			"Rimbalzando senza sosta.",
			"Un breve raggio di movimento."
		]
	},
	"pendlay-row": {
		"name": "Rematore Pendlay",
		"about": "Rematori con bilanciere piegati in cui la barra ritorna a terra dopo ogni ripetizione. Il busto è orizzontale e non puoi aiutarti con uno swing.",
		"how": [
			"Piegarsi in avanti con la schiena piatta e il busto parallelo al pavimento.",
			"Afferra la barra leggermente più larga delle spalle.",
			"Tiralo rapidamente verso la parte inferiore del torace.",
			"Riporta la barra a terra e prepara il rinforzo prima della ripetizione successiva."
		],
		"mistakes": [
			"Sollevare il busto durante la trazione.",
			"Una schiena arrotondata.",
			"Facendo rimbalzare la sbarra dal pavimento."
		]
	},
	"machine-row": {
		"name": "Rematore alla macchina",
		"about": "Rematore su macchina supportata dal petto. La schiena funziona senza caricare la parte bassa della schiena e la gamma di movimento è facile da controllare.",
		"how": [
			"Impostare il sedile in modo che le maniglie siano all'altezza delle costole inferiori.",
			"Appoggia il petto, raddrizza le braccia e lascia che le scapole si muovano in avanti.",
			"Tirare le maniglie verso il corpo, i gomiti lungo il busto.",
			"Ritorna lentamente alla completa estensione."
		],
		"mistakes": [
			"Sollevare il torace dal cuscino.",
			"Alzando le spalle alle orecchie.",
			"Un breve raggio di movimento."
		]
	},
	"close-grip-lat-pulldown": {
		"name": "Lat machine a presa stretta",
		"about": "Tirare verso il basso il cavo alto con una maniglia stretta e i palmi rivolti l'uno verso l'altro. Una gamma di movimento più lunga e un maggiore coinvolgimento dei bicipiti rispetto a una presa ampia.",
		"how": [
			"Afferra la maniglia stretta, siediti e blocca le cosce sotto le imbottiture.",
			"Appoggiati leggermente all'indietro, con il petto in su.",
			"Tirare la maniglia verso la parte superiore del torace, con i gomiti lungo i fianchi.",
			"Ritorna lentamente alla completa estensione."
		],
		"mistakes": [
			"Appoggiarsi molto all'indietro e oscillare il busto.",
			"Tirare solo con le braccia senza muovere le scapole.",
			"Non si estende completamente nella parte superiore."
		]
	},
	"single-arm-cable-row": {
		"name": "Rematore al cavo a un braccio",
		"about": "Tirare un cavo basso con una mano, seduto o in piedi. Uniforma le differenze tra i lati e il busto deve resistere alla rotazione.",
		"how": [
			"Afferrare la maniglia con una mano, con il busto in posizione eretta.",
			"Raddrizza il braccio e lascia che la scapola si muova in avanti.",
			"Tira indietro il gomito lungo il corpo.",
			"Ritorna lentamente; il busto non ruota."
		],
		"mistakes": [
			"Rotazione del busto dopo la maniglia.",
			"Alzare la spalla.",
			"Oscillare tutto il corpo."
		]
	},
	"cable-curl": {
		"name": "Curl al cavo",
		"about": "Un curl per bicipiti su un cavo basso. Il cavo mantiene una resistenza costante durante l'intera gamma di movimento.",
		"how": [
			"Affronta il cavo tenendo la maniglia sotto la mano.",
			"Tieni i gomiti lungo i fianchi e porta le braccia sulle spalle.",
			"Contrai i bicipiti in alto e abbassali lentamente."
		],
		"mistakes": [
			"Muovendo i gomiti in avanti.",
			"Appoggiando il busto all'indietro.",
			"Non si estende completamente nella parte inferiore."
		]
	},
	"concentration-curl": {
		"name": "Curl concentrato",
		"about": "Un bicipite con manubrio seduto si curva con il gomito appoggiato contro l'interno della coscia. Il supporto esclude l'oscillazione.",
		"how": [
			"Sedersi su una panca, gambe divaricate, gomito contro l'interno della coscia.",
			"Con il braccio teso, porta il manubrio sulla spalla.",
			"Fare una breve pausa in alto e abbassare lentamente."
		],
		"mistakes": [
			"Aiutarsi con il busto.",
			"Sollevare il gomito dalla coscia.",
			"Un breve raggio di movimento."
		]
	},
	"zottman-curl": {
		"name": "Zottman curl",
		"about": "Un curl per bicipiti in cui si solleva con una presa dal basso e si abbassa con una presa dall'alto. Rafforza i bicipiti e gli avambracci in un esercizio.",
		"how": [
			"Arriccia i manubri sotto le spalle.",
			"In alto abbassa i palmi delle mani.",
			"Abbassarsi lentamente con una presa prona.",
			"In basso gira i palmi delle mani verso l'alto."
		],
		"mistakes": [
			"Abbassamento veloce.",
			"Manubri troppo pesanti: non puoi tenerli a portata di mano.",
			"Allontanando i gomiti dal corpo."
		]
	},
	"reverse-wrist-curl": {
		"name": "Estensioni del polso",
		"about": "Alzare il dorso della mano con un manubrio o una barra. Rafforza gli estensori del polso sulla parte esterna dell'avambraccio.",
		"how": [
			"Appoggia gli avambracci sulle cosce o su una panca, con i palmi rivolti verso il basso e le mani oltre il bordo.",
			"Abbassa il dorso della mano.",
			"Alzalo più in alto che puoi e fai una breve pausa."
		],
		"mistakes": [
			"Sollevare gli avambracci dal supporto.",
			"Oscillante.",
			"Un peso troppo pesante."
		]
	},
	"dumbbell-side-bend": {
		"name": "Inclinazioni laterali con manubrio",
		"about": "Piegarsi di lato con un manubrio in una mano. Rafforza gli obliqui e la stabilità laterale del tronco.",
		"how": [
			"Stai dritto, con il manubrio in una mano al tuo fianco.",
			"Piegarsi verso il peso, solo lateralmente.",
			"Torna in piedi contraendo il lato opposto."
		],
		"mistakes": [
			"Piegarsi in avanti o indietro durante la curva.",
			"Un manubrio in ogni mano: i pesi si annullano.",
			"Rimbalzo veloce."
		]
	},
	"barbell-snatch": {
		"name": "Strappo con bilanciere",
		"about": "Un sollevamento olimpico: il bilanciere passa dal pavimento sopra la testa in un unico movimento. Sviluppa esplosività, ma richiede buona tecnica e mobilità.",
		"how": [
			"Afferra la barra in modo ampio, con la schiena piatta, le spalle sopra la barra.",
			"Solleva la barra lungo il corpo; dalle ginocchia estendere in modo esplosivo i fianchi, le ginocchia e le caviglie.",
			"Lasciati cadere sotto la barra e afferralo con le braccia tese.",
			"Alzarsi e abbassare la barra sotto controllo."
		],
		"mistakes": [
			"Tirare con le braccia prima dell'estensione delle gambe.",
			"La barra lontana dal corpo.",
			"Imparare con un peso elevato senza un allenatore."
		]
	},
	"clean-and-jerk": {
		"name": "Slancio",
		"about": "Un sollevamento olimpico in due parti: portare la barra fino alle spalle e lanciarla sopra la testa. Utilizza tutto il corpo e sviluppa forza esplosiva.",
		"how": [
			"Pulisci la barra dal pavimento alle spalle e alzati.",
			"Immergiti brevemente e solleva la barra con un potente movimento delle gambe.",
			"Scendi sotto la barra in una spaccata o in uno squat e afferralo con le braccia tese.",
			"Unisci i piedi e abbassa la barra."
		],
		"mistakes": [
			"Spingere in fuori la barra con le braccia.",
			"Piegarsi in avanti nel tuffo prima dello strappo.",
			"Imparare con un peso elevato senza un allenatore."
		]
	},
	"barbell-thruster": {
		"name": "Thruster con bilanciere",
		"about": "Uno squat frontale combinato con una pressa dall'alto in un unico movimento fluido. Un esercizio impegnativo per il condizionamento di tutto il corpo.",
		"how": [
			"Tieni la barra sulle spalle come in un front squat.",
			"Accovacciati, mantenendo i gomiti alti.",
			"Mentre sei in piedi, usa la velocità delle gambe per spingere la barra sopra la testa.",
			"Abbassa il bilanciere fino alle spalle ed esegui lo squat successivo."
		],
		"mistakes": [
			"Gomiti cadenti nello squat.",
			"Premere con le braccia prima che le gambe finiscano di estendersi.",
			"Appoggiarsi allo schienale durante la spinta."
		]
	},
	"overhead-carry": {
		"name": "Overhead carry",
		"about": "Camminare con un peso tenuto sulle braccia tese sopra la testa. Allena la stabilità delle spalle e il rinforzo del tronco.",
		"how": [
			"Spingi il peso sopra la testa, le braccia tese, le spalle attive.",
			"Contrai gli addominali, tieni le costole abbassate.",
			"Cammina a passi brevi e guarda avanti."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"Gomiti piegati.",
			"Un peso troppo elevato al primo tentativo."
		]
	},
	"sled-pull": {
		"name": "Traino della slitta",
		"about": "Tirare una slitta carica dietro di sé fissandola con una cinghia o una corda. Un esercizio di condizionamento per le gambe con poco stress articolare.",
		"how": [
			"Aggancia la cinghia alla vita o afferra la corda.",
			"Piegati leggermente in avanti e cammina con passi regolari.",
			"Quando tiri all'indietro, rimani in mezzo squat e fai un passo indietro."
		],
		"mistakes": [
			"Passi a scatti.",
			"Una schiena arrotondata.",
			"Una slitta così pesante da impedire il movimento fluido."
		]
	},
	"plate-pinch": {
		"name": "Plate pinch",
		"about": "Tenere le piastre strette tra il pollice e le dita. Rafforza la forza di presa delle dita, che le normali tirate allenano poco.",
		"how": [
			"Posizionare due piatti con il lato liscio rivolto verso l'esterno e pizzicarli con le dita e il pollice.",
			"Sollevali e tienili al tuo fianco.",
			"Mantieni la posizione finché la presa non cede, quindi cambia mano."
		],
		"mistakes": [
			"Appoggiare le piastre contro il corpo.",
			"Piatti così pesanti che scivolano subito.",
			"Trattenendo il respiro."
		]
	},
	"sissy-squat": {
		"name": "Sissy squat",
		"about": "Uno squat in cui le ginocchia si spostano molto in avanti e il busto si inclina all'indietro in linea con le cosce. Carica pesantemente la parte anteriore delle cosce durante un allungamento.",
		"how": [
			"Alzati sulle punte dei piedi e mantieni un supporto.",
			"Spingi le ginocchia in avanti e inclina il busto all'indietro, mantenendo i fianchi estesi.",
			"Vai in profondità solo quanto le tue ginocchia tollerano senza dolore.",
			"Torna su spingendo le dita dei piedi."
		],
		"mistakes": [
			"Piegamento ai fianchi.",
			"Troppa profondità prima che le ginocchia si adattino.",
			"Allenarsi attraverso il dolore al ginocchio."
		]
	},
	"shrimp-squat": {
		"name": "Shrimp squat",
		"about": "Uno squat su una gamba sola tenendo l'altra gamba piegata dietro di te. Un passo tra lo split squat bulgaro e il gun squat.",
		"how": [
			"Stare su una gamba, piegare l'altra indietro e tenere la parte superiore del piede o lasciarla penzolare liberamente.",
			"Inclinati in avanti e abbassa il ginocchio posteriore sul pavimento.",
			"Tocca leggermente il pavimento con il ginocchio e spingiti indietro."
		],
		"mistakes": [
			"Atterraggio sul ginocchio.",
			"Spingere la gamba posteriore.",
			"Il ginocchio in piedi cede."
		]
	},
	"hindu-push-up": {
		"name": "Hindu push-up",
		"about": "Un push-up con un arco fluido da un pike a un piegamento all'indietro. Combina la forza delle spalle e del torace con la mobilità della colonna vertebrale.",
		"how": [
			"Inizia in un pike: fianchi alti, braccia e gambe dritte.",
			"Piega il petto in avanti descrivendo un arco appena sopra il pavimento.",
			"Termina con un piegamento all'indietro con le braccia tese e i fianchi bassi.",
			"Ritorna sollevando i fianchi nella posizione del luccio."
		],
		"mistakes": [
			"Spalle cadenti nella piega posteriore.",
			"Muoversi senza arco, solo su e giù.",
			"Trattenendo il respiro."
		]
	},
	"clap-push-up": {
		"name": "Piegamenti con battito di mani",
		"about": "Un push-up esplosivo in cui le mani lasciano il pavimento e battono. Sviluppa una forza rapida nel petto e nelle braccia.",
		"how": [
			"Abbassati in un push-up con il corpo rinforzato.",
			"Spingi nel modo più esplosivo possibile in modo che le mani si stacchino dal pavimento.",
			"Batti le mani e atterra con i gomiti piegati."
		],
		"mistakes": [
			"Atterraggio sui gomiti dritti.",
			"Parte bassa della schiena arcuata.",
			"Provare prima di poter eseguire flessioni pulite."
		]
	},
	"archer-pull-up": {
		"name": "Trazioni dell’arciere",
		"about": "Un pull-up con presa ampia verso una mano mentre l'altro braccio rimane quasi dritto e aiuta solo. Un passo verso il one-arm pull-up.",
		"how": [
			"Afferra la barra largamente sopra la mano.",
			"Tirare verso una mano mentre l'altro braccio si raddrizza di lato.",
			"In alto il tuo mento è vicino alla mano che lavora.",
			"Abbassare sotto controllo e cambiare lato."
		],
		"mistakes": [
			"Usando entrambe le braccia allo stesso modo.",
			"Oscillare le gambe.",
			"Una gamma incompleta."
		]
	},
	"l-sit-pull-up": {
		"name": "Trazioni in L-sit",
		"about": "Un pull-up con le gambe tenute orizzontalmente davanti al corpo. Aggiunge un lavoro pesante sugli addominali al pull-up ed esclude lo swing.",
		"how": [
			"In sospensione, solleva le gambe dritte in posizione orizzontale.",
			"Tieni la L e tira il mento sopra la barra.",
			"Abbassare lentamente; le gambe restano alzate."
		],
		"mistakes": [
			"Le gambe cadono.",
			"Ginocchia piegate quando l'obiettivo sono le gambe dritte.",
			"Oscillare il busto."
		]
	},
	"flexed-arm-hang": {
		"name": "Sospensione a braccia flesse",
		"about": "Tenersi con il mento sopra la barra. Aumenta la forza per il primo pull-up e viene spesso utilizzato nei test di fitness.",
		"how": [
			"Salta o entra nella posizione più alta di un pull-up.",
			"Mento sopra la sbarra, gomiti chiusi, scapole abbassate.",
			"Mantieni la posizione il più a lungo possibile, quindi abbassati lentamente."
		],
		"mistakes": [
			"Appoggiare il mento sulla barra.",
			"Spalle sollevate fino alle orecchie.",
			"Caduta dall'alto senza controllo."
		]
	},
	"one-arm-hang": {
		"name": "Sospensione a un braccio",
		"about": "Appeso a una mano. Rafforza notevolmente la presa e la stabilità delle spalle.",
		"how": [
			"Appendi con entrambe le mani e aggancia le spalle.",
			"Lascia andare con una mano e mantieni il corpo fermo.",
			"Tieni e scambia le mani."
		],
		"mistakes": [
			"Appendere passivo con la spalla vicino all'orecchio.",
			"Il corpo che ruota.",
			"Cadere dall'alto con la mano stanca."
		]
	},
	"skin-the-cat": {
		"name": "Skin the cat",
		"about": "Rotazione del corpo tra le braccia da sospensione a sospensione posteriore e ritorno, idealmente sugli anelli. Sviluppa la mobilità e la forza delle spalle.",
		"how": [
			"In un hang, avvicina le ginocchia al petto.",
			"Passa le gambe tra le braccia e abbassale dietro di te.",
			"Vai solo finché le tue spalle lo consentono senza dolore.",
			"Ritorno allo stesso modo."
		],
		"mistakes": [
			"Caduta nella posizione finale senza controllo.",
			"Cercando di stare troppo in alto rispetto al pavimento.",
			"Continuando con il dolore alla spalla."
		]
	},
	"human-flag": {
		"name": "Bandiera umana",
		"about": "Tenendo il corpo orizzontalmente lateralmente su un palo verticale. Uno degli elementi calisthenics più duri, costruito sulla forza laterale del tronco e delle spalle.",
		"how": [
			"Afferra il palo: la mano in basso spinge, quella in alto tira.",
			"Alza i fianchi e le gambe di lato.",
			"Mantieni il tuo corpo in una linea; iniziare con le gambe piegate."
		],
		"mistakes": [
			"Un braccio inferiore piegato.",
			"Piegamento ai fianchi.",
			"Provando la versione completa senza passaggi più semplici."
		]
	},
	"ring-support-hold": {
		"name": "Tenuta in appoggio agli anelli",
		"about": "Reggere un appoggio su anelli con bracci dritti. La base per dip e altri elementi dell'anello.",
		"how": [
			"Salta nel supporto, braccia tese, anelli sui fianchi.",
			"Spingi le spalle verso il basso e ruota leggermente gli anelli verso l'esterno.",
			"Sostieni il tuo corpo e mantieni la posizione."
		],
		"mistakes": [
			"Gomiti piegati.",
			"Spalle vicino alle orecchie.",
			"Anelli lontani dal corpo."
		]
	},
	"single-leg-glute-bridge": {
		"name": "Ponte per i glutei a una gamba",
		"about": "Alzare i fianchi sdraiandosi sulla schiena appoggiandosi su una gamba. Rafforza ciascun gluteo separatamente.",
		"how": [
			"Sdraiati sulla schiena, una gamba piegata, l'altra dritta o tirata al petto.",
			"Spingi il tallone sul pavimento e solleva i fianchi.",
			"Contrai i glutei in alto e mantieni i fianchi a livello.",
			"Abbassare lentamente."
		],
		"mistakes": [
			"I fianchi cadono da un lato.",
			"Inarcare la parte bassa della schiena invece di usare i glutei.",
			"Spingendo le dita dei piedi."
		]
	},
	"donkey-kick": {
		"name": "Donkey kick",
		"about": "Calciare indietro una gamba piegata a quattro zampe. Un semplice esercizio di attivazione dei glutei.",
		"how": [
			"Mettiti a quattro zampe, le mani sotto le spalle, le ginocchia sotto i fianchi.",
			"Sollevare la gamba piegata con la pianta verso il soffitto.",
			"Fermati prima che la parte bassa della schiena inizi ad inarcarsi e ritornare."
		],
		"mistakes": [
			"Inarcando la parte bassa della schiena.",
			"Rotazione del bacino di lato.",
			"Oscillante."
		]
	},
	"fire-hydrant": {
		"name": "Fire hydrant",
		"about": "Alzare una gamba piegata di lato a quattro zampe. Rafforza il lato dei glutei, che sostiene il bacino quando si cammina e si corre.",
		"how": [
			"Mettiti a quattro zampe, con la schiena piatta.",
			"Sollevare la gamba piegata di lato; il ginocchio rimane piegato.",
			"Mantieni i fianchi a livello e ritorna lentamente."
		],
		"mistakes": [
			"Appoggiando il busto sul lato opposto.",
			"Oscillante.",
			"Un raggio d'azione limitato a causa della fretta."
		]
	},
	"standing-long-jump": {
		"name": "Salto in lungo da fermo",
		"about": "Saltare in avanti con entrambi i piedi il più lontano possibile. Allena l'esplosività delle gambe e viene spesso utilizzato come test.",
		"how": [
			"Stai alla larghezza dei fianchi, porta le braccia indietro e immergiti.",
			"Salta forte in avanti e in alto con un'oscillazione del braccio.",
			"Atterra a piedi interi in un mezzo squat."
		],
		"mistakes": [
			"Atterraggio su gambe dritte.",
			"Le ginocchia cedono durante l'atterraggio.",
			"Saltare su una superficie scivolosa."
		]
	},
	"skater-jumps": {
		"name": "Skater jumps",
		"about": "Salta lateralmente da un piede all'altro. Allena il decollo e l'atterraggio su una gamba sola e la stabilità laterale.",
		"how": [
			"Stare su una gamba in posizione leggermente accovacciata.",
			"Salta di lato e atterra sull'altra gamba.",
			"Assorbi l'atterraggio con uno squat e salta immediatamente indietro."
		],
		"mistakes": [
			"Un atterraggio duro con la gamba tesa.",
			"Il ginocchio cede.",
			"Salta troppo a lungo per essere controllato."
		]
	},
	"windshield-wipers": {
		"name": "Tergicristalli",
		"about": "In un hang con le gambe sollevate, le sposti da un lato all'altro. Un duro esercizio per gli obliqui.",
		"how": [
			"In sospensione, solleva le gambe verso la barra.",
			"Abbassateli formando un arco da un lato.",
			"Portateli dal centro all'altro lato."
		],
		"mistakes": [
			"Oscillare tutto il corpo.",
			"Le gambe scendono sotto il livello dei fianchi.",
			"Provare prima di poter sbarrare le dita dei piedi."
		]
	},
	"body-saw": {
		"name": "Body saw",
		"about": "Un plank dell'avambraccio in cui il corpo scivola avanti e indietro. Più vai indietro, più gli addominali dovranno trattenere il busto.",
		"how": [
			"Mettiti in posizione di plank per l'avambraccio, con i piedi su una superficie liscia o con le cinghie.",
			"Spingi indietro il corpo dagli avambracci.",
			"Tirati indietro in avanti, con i fianchi in linea."
		],
		"mistakes": [
			"Una parte bassa della schiena arcuata nella posizione posteriore.",
			"Alzare i fianchi.",
			"Un range troppo ampio all'inizio."
		]
	},
	"crab-walk": {
		"name": "Camminata del granchio",
		"about": "Camminare con mani e piedi a faccia in su. Riscalda le spalle e rinforza la parte posteriore del corpo.",
		"how": [
			"Siediti, mani dietro di te, piedi sul pavimento.",
			"Solleva i fianchi dal pavimento.",
			"Muoviti alternando una mano e il piede opposto."
		],
		"mistakes": [
			"Fianchi che si trascinano sul pavimento.",
			"Spalle cadenti.",
			"Le dita giravano tanto da farmi male ai polsi."
		]
	},
	"jumping-jacks": {
		"name": "Jumping jacks",
		"about": "Salta allargando le gambe e sollevando le braccia. Un semplice esercizio di riscaldamento o di condizionamento senza attrezzature.",
		"how": [
			"Stai con i piedi uniti, le braccia lungo i fianchi.",
			"Salta i piedi e alza le braccia sopra la testa.",
			"Salta indietro con il salto successivo; atterrare dolcemente sulle punte dei piedi."
		],
		"mistakes": [
			"Atterraggio duro sui talloni.",
			"Le ginocchia cedono durante l'atterraggio.",
			"La parte bassa della schiena arcuata mentre le braccia si alzano."
		]
	},
	"captain-s-chair-leg-raise": {
		"name": "Sollevamento delle gambe alla sedia romana",
		"about": "Sollevare le gambe in appoggio su barre parallele o su un supporto con braccioli. Più facile da impugnare rispetto ai sollevamenti con le gambe sospese.",
		"how": [
			"Mettiti su un supporto o appoggia gli avambracci sugli elettrodi.",
			"Alza le gambe davanti a te e inclina il bacino.",
			"Abbassare lentamente; il corpo non oscilla."
		],
		"mistakes": [
			"Oscillare le gambe.",
			"Spalle cadenti.",
			"Muoversi solo a livello delle anche senza inclinare il bacino."
		]
	},
	"kettlebell-figure-eight": {
		"name": "Kettlebell figure eight",
		"about": "Passare un kettlebell tra le gambe in un percorso a otto. Allena il lavoro del core, della presa e dell'anca.",
		"how": [
			"Stai ampio in un mezzo squat, con la schiena piatta.",
			"Passa il kettlebell tra le gambe da davanti a dietro nell'altra mano.",
			"Gira intorno alla gamba dall'esterno e continua dall'altro lato."
		],
		"mistakes": [
			"Una schiena arrotondata.",
			"Alzarsi e affondare ad ogni passaggio.",
			"Un kettlebell troppo pesante."
		]
	},
	"bottoms-up-kettlebell-press": {
		"name": "Bottoms-up kettlebell press",
		"about": "Una pressa dall'alto con il kettlebell capovolto. Il peso instabile ti costringe a rinforzare la spalla e ad afferrare con forza la maniglia.",
		"how": [
			"Pulisci un kettlebell leggero sulla spalla capovolta.",
			"Afferrare saldamente la maniglia, con l'avambraccio verticale.",
			"Premi lentamente sopra la testa e ritorna altrettanto lentamente."
		],
		"mistakes": [
			"Un kettlebell troppo pesante.",
			"Un polso piegato.",
			"Un movimento veloce senza controllo."
		]
	},
	"kettlebell-around-the-world": {
		"name": "Kettlebell around the world",
		"about": "Passare un kettlebell intorno alla vita di mano in mano. Riscalda la presa e insegna al busto a restare fermo.",
		"how": [
			"Stai in piedi, tenendo il kettlebell davanti a te.",
			"Guidalo attorno al fianco verso la schiena e passalo all'altra mano dietro la schiena.",
			"Termina il cerchio e cambia direzione dopo una serie."
		],
		"mistakes": [
			"Rotazione dei fianchi dopo il kettlebell.",
			"Protendendosi in avanti.",
			"Il kettlebell lontano dal corpo."
		]
	},
	"kettlebell-rack-carry": {
		"name": "Kettlebell rack carry",
		"about": "Camminare con un kettlebell (o due) tenuto al petto nella posizione di rack. Carica il nucleo e rende più difficile la respirazione sotto carico.",
		"how": [
			"Pulisci il kettlebell nel rack: gomito chiuso, polso dritto.",
			"Stai in piedi, con le costole abbassate.",
			"Cammina con passi calmi e respira nella pancia."
		],
		"mistakes": [
			"Appoggiandosi all'indietro.",
			"Il gomito lontano dal corpo.",
			"Un polso piegato."
		]
	},
	"kettlebell-floor-press": {
		"name": "Kettlebell floor press",
		"about": "Pressare un kettlebell steso sul pavimento. Una variante senza panca della panca che non affatica le spalle.",
		"how": [
			"Sdraiati sul pavimento, tenendo il kettlebell sul petto, con il polso dritto.",
			"Abbassati finché la parte superiore del braccio non tocca il pavimento.",
			"Spingi indietro sopra la spalla."
		],
		"mistakes": [
			"Un polso piegato.",
			"Il gomito è ad angolo retto rispetto al corpo.",
			"Il gomito che colpisce il pavimento."
		]
	},
	"kettlebell-jerk": {
		"name": "Kettlebell jerk",
		"about": "Guidare un kettlebell dal rack sopra la testa con un doppio dip. Permette un peso maggiore rispetto a una pressa perché le gambe fanno il lavoro.",
		"how": [
			"Dalla griglia, immergere brevemente e salire con forza.",
			"Calati sotto il kettlebell in un secondo dip e afferralo con il braccio teso.",
			"Alzarsi e riportare il kettlebell sul rack."
		],
		"mistakes": [
			"Esercitare una pressione con il braccio.",
			"Protendersi in avanti nel tuffo.",
			"Manca il secondo tuffo."
		]
	},
	"kettlebell-gorilla-row": {
		"name": "Kettlebell gorilla row",
		"about": "Rematore alternato con due kettlebell in piega; l'altro rimane a terra come supporto. La schiena funziona senza oscillare.",
		"how": [
			"Stare larghi su due kettlebell, piegarsi in avanti con la schiena piatta.",
			"Spingi un kettlebell sul pavimento e tira l'altro sul fianco.",
			"Mettilo giù e cambia lato."
		],
		"mistakes": [
			"Rotazione del busto.",
			"Una schiena arrotondata.",
			"Sollevare il busto durante la voga."
		]
	},
	"air-bike": {
		"name": "Air bike",
		"about": "Una cyclette con maniglie mobili e resistenza all'aria. Utilizza sia le gambe che le braccia e la resistenza aumenta quanto più velocemente si pedala.",
		"how": [
			"Posiziona la sella in modo che la gamba rimanga leggermente piegata nella parte inferiore.",
			"Pedalare spingendo e tirando le maniglie.",
			"Controlla l'intensità con il tuo ritmo: la resistenza si regola da sola."
		],
		"mistakes": [
			"Intervalli di avvio troppo veloci.",
			"Chinandosi sulle maniglie.",
			"Lavorare solo con le gambe."
		]
	},
	"skierg": {
		"name": "SkiErg",
		"about": "Una macchina che imita la spinta bipolare dello sci di fondo. Cardio con enfasi su schiena, braccia e core.",
		"how": [
			"Afferrare le maniglie sopra la testa e stare alla larghezza dei fianchi.",
			"Tirare verso il basso con la schiena e gli addominali, muovendo i fianchi all'indietro.",
			"Termina la trazione sulle cosce e ritorna dolcemente verso l'alto."
		],
		"mistakes": [
			"Tirare solo con le braccia.",
			"Uno squat profondo invece di un hip Hinge.",
			"Una schiena arrotondata."
		]
	},
	"nordic-walking": {
		"name": "Nordic walking",
		"about": "Camminata veloce con i bastoncini. Rispetto alla camminata ordinaria utilizza anche la parte superiore del corpo e facilita le articolazioni delle gambe.",
		"how": [
			"Tenere i poli senza stringere; il braccio si muove in avanti con la gamba opposta.",
			"Pianta il palo in diagonale all'incirca all'altezza del tallone del piede anteriore.",
			"Spingi giù dal palo e lascia che il braccio oscilli oltre il tuo corpo."
		],
		"mistakes": [
			"Portare i pali solo per spettacolo.",
			"Brevi passi.",
			"Afferrando saldamente i pali."
		]
	},
	"heavy-bag-boxing": {
		"name": "Boxe al sacco",
		"about": "Colpire a colpi un sacco pesante. Cardio a intervalli che utilizza spalle, busto e gambe.",
		"how": [
			"Avvolgi le mani e indossa i guanti.",
			"Mettiti in posizione, con il mento abbassato e le mani vicino al viso.",
			"Il pugno proviene dalla rotazione delle gambe e del busto.",
			"Turni di lavoro e di riposo alternati."
		],
		"mistakes": [
			"Punzonatura senza fasce e guanti.",
			"Un polso piegato all'impatto.",
			"Stare fermi senza gioco di gambe."
		]
	},
	"climbing": {
		"name": "Arrampicata",
		"about": "Arrampicata su parete o bouldering. Rafforza la presa, la schiena e il core e allena la coordinazione.",
		"how": [
			"Riscaldare prima di salire, soprattutto dita e spalle.",
			"Porta il peso sulle gambe, tieni le braccia il più dritte possibile.",
			"Riposa tra un duro tentativo e l'altro."
		],
		"mistakes": [
			"Tirare con le braccia invece di usare le gambe.",
			"Arrampicata attraverso il dolore alle dita.",
			"Saltare giù dall'alto invece di scendere."
		]
	},
	"ball-sports": {
		"name": "Sport con la palla",
		"about": "Calcio, basket, floorball e giochi simili. Si alternano sprint, cambi di direzione e fasi più tranquille: conteggiateli nel carico come una sessione a intervalli.",
		"how": [
			"Riscaldati prima di giocare e aggiungi qualche passo.",
			"Registra la durata del gioco e la sua difficoltà (RPE).",
			"Pianifica una giornata più semplice dopo una partita difficile."
		],
		"mistakes": [
			"Giocare senza riscaldamento.",
			"Una partita all'indomani di una sessione dura.",
			"Carico non registrato che quindi manca dalla panoramica."
		]
	},
	"downhill-skiing": {
		"name": "Sci alpino",
		"about": "Sci alpino o snowboard. Le cosce lavorano a lungo in mezzo squat, quindi un'intera giornata sulle piste è un grande carico per le gambe.",
		"how": [
			"Fai le prime corse facili per riscaldarti.",
			"Registra il tempo trascorso sulle piste e la fatica (RPE).",
			"Scia le ultime discese della giornata con qualcosa in riserva: la stanchezza aumenta il rischio di cadute."
		],
		"mistakes": [
			"Una giornata intera senza pause.",
			"Una sessione dura il giorno prima.",
			"Sciare oltre le proprie capacità quando si è stanchi."
		]
	},
	"yoga": {
		"name": "Yoga",
		"about": "Una lezione di yoga o la tua sequenza di pose. Migliora la mobilità e l'equilibrio; gli stili dinamici sono anche allenamenti di forza leggeri.",
		"how": [
			"Scegli uno stile in base al tuo obiettivo: calmo per rilassarti, dinamico per forza.",
			"Assumi le pose solo finché puoi respirare liberamente.",
			"Registra la durata della sessione."
		],
		"mistakes": [
			"Spingersi nel dolore.",
			"Trattenendo il respiro.",
			"Confrontando la tua gamma con gli altri."
		]
	},
	"triceps-stretch": {
		"name": "Stretching dei tricipiti",
		"about": "Allungando la parte posteriore del braccio con il gomito sopra la testa.",
		"how": [
			"Alza il braccio e piegalo, con il palmo rivolto tra le scapole.",
			"Con l'altra mano spingere delicatamente il gomito indietro e in basso.",
			"Tieni premuto 20–30 secondi e cambia."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"La testa spinta in avanti.",
			"Premendo nel dolore alla spalla."
		]
	},
	"cross-body-shoulder-stretch": {
		"name": "Stretching della spalla a braccio incrociato",
		"about": "Allungare la parte posteriore della spalla tirando un braccio teso sul petto.",
		"how": [
			"Porta il braccio teso orizzontalmente sul petto.",
			"Con l'altra mano, tiralo verso il corpo sopra il gomito.",
			"Tieni la spalla abbassata e mantieni la posizione 20–30 secondi."
		],
		"mistakes": [
			"La spalla sollevata all'orecchio.",
			"Rotazione del busto.",
			"Tirare l'articolazione del gomito."
		]
	},
	"upper-trap-stretch": {
		"name": "Stretching del trapezio superiore",
		"about": "Inclinando delicatamente la testa verso la spalla. Allevia i trapezi superiori rigide da seduti.",
		"how": [
			"Siediti dritto; lascia che una mano penda o si sieda su di essa.",
			"Inclina la testa verso la spalla opposta.",
			"Tieni la testa solo leggermente con l'altra mano, mantieni la posizione per 20–30 secondi."
		],
		"mistakes": [
			"Tirare la testa con forza.",
			"La spalla sul lato allungato si è sollevata.",
			"Cerchi veloci della testa."
		]
	},
	"figure-four-stretch": {
		"name": "Stretching dei glutei a figura quattro",
		"about": "Allungare i glutei sdraiati sulla schiena con una caviglia incrociata sull'altro ginocchio.",
		"how": [
			"Sdraiati sulla schiena, metti la caviglia sull'altro ginocchio.",
			"Afferra la gamba inferiore dietro la coscia e tirala verso il petto.",
			"Tieni premuto 30 secondi e cambia."
		],
		"mistakes": [
			"Sollevamento della testa e delle spalle.",
			"Una parte bassa della schiena arrotondata che si solleva dal pavimento.",
			"Premendo nel dolore al ginocchio."
		]
	},
	"supine-twist": {
		"name": "Torsione da supino",
		"about": "Ruotare il busto supino con le ginocchia abbassate di lato. Rilassa la parte bassa della schiena e i lati del busto.",
		"how": [
			"Sdraiati sulla schiena, le braccia lungo i fianchi.",
			"Abbassa le ginocchia piegate da un lato.",
			"Tieni entrambe le spalle a terra, mantieni la posizione per 30 secondi e cambia."
		],
		"mistakes": [
			"Una spalla che si solleva dal pavimento.",
			"Forzare le ginocchia verso il basso.",
			"Trattenendo il respiro."
		]
	},
	"knee-to-wall": {
		"name": "Ginocchio al muro",
		"about": "Un esercizio per l'estensione della caviglia: il ginocchio va oltre le dita dei piedi verso il muro. Aiuta con la profondità dello squat.",
		"how": [
			"Affronta un muro con le dita dei piedi a pochi centimetri da esso.",
			"Spingi il ginocchio in avanti verso il muro; il tallone rimane abbassato.",
			"Torna indietro e ripeti; allontanarsi gradualmente dal muro."
		],
		"mistakes": [
			"Il sollevamento del tallone.",
			"Il ginocchio cede.",
			"Rimbalzo veloce."
		]
	},
	"wall-slides": {
		"name": "Scivolamenti delle braccia al muro",
		"about": "Far scorrere le braccia su e giù per un muro stando con le spalle rivolte ad esso. Mobilizza le spalle e la parte superiore della schiena.",
		"how": [
			"Appoggia la schiena al muro, con i talloni leggermente lontani.",
			"Metti le braccia nella posizione del palo, gomiti e dorso delle mani sul muro.",
			"Fai scorrere le braccia su e indietro; tieni la parte bassa della schiena appoggiata al muro."
		],
		"mistakes": [
			"Parte bassa della schiena arcuata.",
			"I gomiti si staccano dal muro.",
			"Spalle rialzate."
		]
	},
	"standing-side-stretch": {
		"name": "Stretching laterale in piedi",
		"about": "Piegarsi di lato con un braccio sopra la testa. Allunga i lati del busto e i dorsali.",
		"how": [
			"Stai dritto e alza un braccio.",
			"Piegarsi sul lato opposto, solo lateralmente.",
			"Tieni premuto 20–30 secondi e cambia."
		],
		"mistakes": [
			"Inclinarsi in avanti o ruotare il busto.",
			"Spingendo l'anca di lato.",
			"Trattenendo il respiro."
		]
	}
};
