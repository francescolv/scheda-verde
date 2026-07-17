import { useState, useEffect } from "react";

// ============================================================
// DATA — base + aggiunte Abruzzo (tag regione: "Abruzzo")
// ============================================================
const BASE_DATA = {
    patologie: [
        {
            nome: "Oidio",
            scientifico: "Erysiphe spp. / Uncinula spp.",
            icona: "🍃",
            badge: "Fungina",
            sintomi:
                "Polverina bianca farinosa su foglie, germogli e boccioli. Le foglie si arricciano e ingialliscono.",
            piante: "Rosa, quercia, melo, vite, zucchino, verbena",
            intervento:
                "Zolfo bagnabile, bicarbonato di potassio. Fungicidi: miclobutanil, tebuconazolo. Eliminare le parti più colpite.",
        },
        {
            nome: "Ruggine",
            scientifico: "Puccinia spp. / Phragmidium spp.",
            icona: "🟠",
            badge: "Fungina",
            sintomi:
                "Pustole arancioni/brune sulla pagina inferiore delle foglie. Macchie gialle sulla pagina superiore.",
            piante: "Rosa, iris, geranio, menta, biancospino",
            intervento:
                "Fungicidi a base di rame, zineb o mancozeb. Rimuovere e bruciare le foglie infette.",
        },
        {
            nome: "Botrite (Muffa grigia)",
            scientifico: "Botrytis cinerea",
            icona: "🌫️",
            badge: "Fungina",
            sintomi:
                "Muffa grigia su fiori, foglie e frutti. Tessuti molli che marciscono. Favorita da umidità e freddo.",
            piante: "Rosa, fragola, geranio, vite, begonia",
            intervento:
                "Eliminare parti colpite. Fungicidi: iprodione, ciprodinil. Evitare ristagni idrici e areare.",
        },
        {
            nome: "Clorosi ferrica",
            scientifico: "Fisiopatia da carenza di Fe",
            icona: "💛",
            badge: "Fisiopatia",
            sintomi:
                "Ingiallimento delle foglie giovani con nervature che restano verdi. Più evidente sulle foglie apicali.",
            piante: "Rosa, azalea, gardenia, mirtillo, rododendro",
            intervento:
                "Chelato di ferro, abbassare pH del suolo con zolfo. Evitare terreni calcarei.",
        },
        {
            nome: "Alternariosi",
            scientifico: "Alternaria spp.",
            icona: "⚫",
            badge: "Fungina",
            sintomi:
                "Macchie circolari necrotiche con alone giallo e anelli concentrici. Associate a stress idrico.",
            piante: "Pomodoro, cavolo, crisantemo, zinnia",
            intervento:
                "Fungicidi rameici o mancozeb. Irrigazione controllata. Rotazione colturale.",
        },
        {
            nome: "Marciume radicale",
            scientifico: "Phytophthora spp. / Pythium spp.",
            icona: "🟤",
            badge: "Oomicete",
            sintomi:
                "Radici annerite e molli. Pianta che avvizzisce nonostante terreno umido. Colletto scuro.",
            piante: "Cipresso, tuia, petunia, vinca — moltissime specie",
            intervento:
                "Migliorare drenaggio. Fungicidi: metalaxil. Spesso irreversibile — prevenire.",
        },
        {
            nome: "Cancro del cipresso",
            scientifico: "Seiridium cardinale",
            icona: "🔴",
            badge: "Fungina",
            sintomi:
                "Lesioni depresse e necrotiche sul fusto/rami con essudati resinosi. Disseccamento progressivo.",
            piante: "Cipresso (Cupressus sempervirens) quasi esclusivamente",
            intervento:
                "Potatura dei rami colpiti sotto la lesione. Disinfezione attrezzi. Paste rameiche sui tagli.",
        },
        {
            nome: "Antracnosi / Macchia di pioggia",
            scientifico: "Apiognomonia / Colletotrichum spp.",
            icona: "🌧️",
            badge: "Fungina",
            sintomi:
                "Macchie necrotiche irregolari su foglie, spesso lungo le nervature. Più grave nelle primavere piovose.",
            piante: "Platano, quercia, fragola, fagiolo",
            intervento:
                "Fungicidi rameici preventivi in primavera. Potatura per arieggiare. Rimozione foglie infette.",
        },
        {
            nome: "Cancro colorato del platano",
            scientifico: "Ceratocystis platani",
            icona: "🚨",
            badge: "Fungina",
            regione: "Abruzzo",
            sintomi:
                "Necrosi del cambio con colorazione violacea/rossastra sotto la corteccia. Disseccamento progressivo della chioma.",
            piante: "Platano (Platanus spp.) quasi esclusivamente",
            intervento:
                "⚠️ LOTTA OBBLIGATORIA. Abbattimento e bruciatura in loco. Disinfezione attrezzi con ipoclorito 5% tra ogni taglio. Notifica obbligatoria al Servizio Fitosanitario Regionale.",
        },
    ],
    insetti: [
        {
            nome: "Afidi",
            scientifico: "Aphididae (varie specie)",
            icona: "🐛",
            badge: "Succhiatore",
            sintomi:
                "Colonie dense su germogli e foglie giovani. Melata appiccicosa, fumaggine nera. Foglie arricciate o deformi.",
            piante: "Rosa, oleandro, ciliegio, pesco — quasi tutto",
            intervento:
                "Sapone potassico, olio bianco, piretro. Predatori naturali (coccinelle). Lambdacialotrina per casi gravi.",
        },
        {
            nome: "Cocciniglie",
            scientifico: "Coccidae / Diaspididae",
            icona: "🔵",
            badge: "Succhiatore",
            sintomi:
                "Scudetti bruni, bianchi o arancioni fissi su rami e foglie. Melata e fumaggine. Rametti che si seccano.",
            piante: "Oleandro, alloro, limone, pittosporo, olivo",
            intervento:
                "Olio bianco in inverno (dormienza). Spirotetramat in estate. Spazzolatura meccanica su infestazioni localizzate.",
        },
        {
            nome: "Ragnetto rosso",
            scientifico: "Tetranychus urticae",
            icona: "🕷️",
            badge: "Acaro",
            sintomi:
                "Foglie con picchiettature giallastre e bronzatura diffusa. Sottile ragnatela nella pagina inferiore. Peggiora in estate-siccità.",
            piante: "Rosa, fagiolo, fragola, pomodoro, molte ornamentali",
            intervento:
                "Acaricidi (abamectina, bifenazate), olio bianco. Aumentare umidità ambientale. Predatori: Phytoseiidae.",
        },
        {
            nome: "Oziorrinco",
            scientifico: "Otiorhynchus sulcatus",
            icona: "🐞",
            badge: "Defogliatore",
            sintomi:
                "Tacche semicircolari sui margini fogliari (adulti di notte). Le larve rodono le radici — danno radicale più grave.",
            piante: "Rododendro, fragola, bosso, conifere in vaso",
            intervento:
                "Nematodi entomopatogeni (Steinernema kraussei) per le larve. Trappole per adulti. Acetamiprid fogliare.",
        },
        {
            nome: "Processionale del pino",
            scientifico: "Thaumetopoea pityocampa",
            icona: "⚠️",
            badge: "Lepidottero",
            sintomi:
                "Nidi di seta bianchi sui pini. Bruchi in fila indiana. ⚠️ PELI URTICANTI PERICOLOSI per uomo e animali.",
            piante: "Pino, cedro, altri coniferi",
            intervento:
                "Bacillus thuringiensis var. kurstaki in autunno. Trappole a feromoni. Rimozione nidi SOLO con protezioni complete.",
        },
        {
            nome: "Tripidi",
            scientifico: "Frankliniella occidentalis",
            icona: "🔍",
            badge: "Succhiatore",
            sintomi:
                "Striature argentee e picchiettature sulle foglie. Deformazione di fiori e frutti. Insetti allungati minuscoli.",
            piante: "Crisantemo, gladiolo, peperone, cipolla, ornamentali in genere",
            intervento:
                "Spinosad, acrinatrina. Trappole azzurre adesive. Predatori: Amblyseius cucumeris.",
        },
        {
            nome: "Cameraria dell'ippocastano",
            scientifico: "Cameraria ohridella",
            icona: "🍂",
            badge: "Minatore",
            sintomi:
                "Mine fogliari brune che si espandono progressivamente. L'intera chioma appare bruciata da agosto in poi.",
            piante: "Ippocastano (Aesculus hippocastanum) quasi esclusivamente",
            intervento:
                "Raccolta foglie cadute in autunno (riduce svernamento). Endoterapia con imidacloprid.",
        },
        {
            nome: "Bostrico tipografo",
            scientifico: "Ips typographus",
            icona: "🌲",
            badge: "Scolitide",
            sintomi:
                "Gallerie caratteristiche sotto la corteccia. Farina di rosura rossastra alla base. Ingiallimento e morte della pianta.",
            piante: "Abete rosso, pino (soprattutto piante deboli o stressate da siccità)",
            intervento:
                "Rimozione e bruciatura piante colpite. Trappole a feromoni. Mantenere le piante vigorose.",
        },
        {
            nome: "Tingide del platano",
            scientifico: "Corythucha ciliata",
            icona: "🍂",
            badge: "Succhiatore",
            regione: "Abruzzo",
            sintomi:
                "Pagina superiore delle foglie con decolorazione biancastra puntinata. Pagina inferiore bruna per le deiezioni. Precoce ingiallimento e caduta foglie in agosto.",
            piante: "Platano (Platanus spp.) quasi esclusivamente",
            intervento:
                "Endoterapia con imidacloprid a fine inverno. Piretroidi fogliari a maggio-giugno. Irrorazione abbondante sulla pagina inferiore.",
        },
        {
            nome: "Ifantria americana",
            scientifico: "Hyphantria cunea",
            icona: "🕸️",
            badge: "Defogliatore",
            regione: "Abruzzo",
            sintomi:
                "Caratteristici nidi di seta bianchi sui rami. Bruchi gregari che defogliano completamente i rami. 2 generazioni l'anno (maggio e agosto).",
            piante: "Gelso, noce, acero, cachi, ciliegio, molte latifoglie",
            intervento:
                "Bacillus thuringiensis var. kurstaki nelle prime fasi. Rimozione meccanica dei nidi. Diflubenzuron.",
        },
    ],
    infestanti: [
        {
            nome: "Gramigna",
            scientifico: "Cynodon dactylon",
            icona: "🌿",
            badge: "Perenne",
            aspetto:
                "Stoloni e rizomi striscianti orizzontali molto resistenti. Foglie lineari strette con dorso azzurrognolo.",
            habitat: "Pieno sole, caldo, suoli sciolti e lavorati",
            controllo:
                "Glifosate sistemico. Asportazione completa dei rizomi. Solarizzazione estiva del terreno.",
        },
        {
            nome: "Convolvolo",
            scientifico: "Convolvulus arvensis",
            icona: "🌸",
            badge: "Perenne",
            aspetto:
                "Fusti volubili che si avvolgono alle piante. Foglie a freccia/saetta. Fiori bianchi/rosa a imbuto. Radici profondissime.",
            habitat: "Ovunque, anche ombra parziale, terreni disturbati",
            controllo:
                "Glifosate sistemico ripetuto. Scerbatura meccanica continuata per esaurire le riserve radicali.",
        },
        {
            nome: "Amaranto selvatico",
            scientifico: "Amaranthus retroflexus",
            icona: "🌾",
            badge: "Annuale",
            aspetto:
                "Pianta robusta ed eretta, foglie ovali con nervature pronunciate. Infiorescenze terminali dense e ispide. Semi abbondantissimi.",
            habitat: "Orti, cantieri, terreni disturbati in estate",
            controllo:
                "Scerbatura meccanica prima della fioritura. Pacciamatura. Diserbi fogliari in post-emergenza.",
        },
        {
            nome: "Portulaca",
            scientifico: "Portulaca oleracea",
            icona: "🌱",
            badge: "Annuale",
            aspetto:
                "Fusti carnosi rossastri prostrati. Foglie piccole, ovali e succulente. Comune in estate nei suoli caldi.",
            habitat: "Pieno sole, terreni caldi e sciolti, irrigati",
            controllo:
                "Scerbatura manuale (facile ma i frammenti ricrescono). Asportare prima della fioritura. Pacciamatura.",
        },
        {
            nome: "Cyperus (Noce di terra)",
            scientifico: "Cyperus rotundus",
            icona: "⚫",
            badge: "Perenne",
            aspetto:
                "Foglie lineari lucide a sezione triangolare (V). Produce tuberi scuri sotterranei collegati da stoloni.",
            habitat: "Terreni umidi e irrigati frequentemente",
            controllo:
                "Glifosate o bentazone specifico. Scerbatura meccanica ripetuta. I tuberi sopravvivono per anni.",
        },
        {
            nome: "Ortica",
            scientifico: "Urtica dioica",
            icona: "⚠️",
            badge: "Perenne",
            aspetto:
                "Foglie ovali dentate coperte di peli urticanti. Steli quadrangolari. Indica terreno ricco di azoto.",
            habitat: "Luoghi umidi, bordi, terreni fertili e azotati",
            controllo:
                "⚠️ Usare guanti. Scerbatura con attrezzi. Glifosate. Il macerato si usa come fertilizzante organico.",
        },
        {
            nome: "Stellaria",
            scientifico: "Stellaria media",
            icona: "⭐",
            badge: "Annuale inv.",
            aspetto:
                "Pianta bassa e prostrata, fusti esili. Foglie ovali opposte. Piccoli fiori bianchi a 5 petali biforcati.",
            habitat: "Luoghi ombrosi e umidi, invernale-primaverile",
            controllo:
                "Scerbatura manuale facile. Falciatura. Pacciamatura. Sensibile agli erbicidi fogliari.",
        },
        {
            nome: "Parietaria",
            scientifico: "Parietaria officinalis / P. judaica",
            icona: "🧱",
            badge: "Perenne",
            regione: "Abruzzo",
            aspetto:
                "Pianta erbacea con fusti fragili arrossati. Foglie ovali-lanceolate vellutate. Si insedia nei muri, crepe e bordi ombrosi. Molto comune in Abruzzo.",
            habitat: "Muri, aiuole ombreggiate, suoli freschi e azotati",
            controllo:
                "⚠️ Usare guanti (allergenica — polline pericoloso). Scerbatura meccanica. Glifosate. Frequente causa di allergie respiratorie primaverili.",
        },
        {
            nome: "Ailanto",
            scientifico: "Ailanthus altissima",
            icona: "🌳",
            badge: "Perenne",
            regione: "Abruzzo",
            aspetto:
                "Arbusto o alberello con foglie pennate molto grandi, simili al frassino, con ghiandole maleodoranti alla base dei segmenti. Cresce rapidamente ovunque.",
            habitat:
                "Incolti, margini stradali, muri, argini — specie invasiva alloctona",
            controllo:
                "Taglio alla base ripetuto. Iniezione di glifosate nel tronco. Evitare tagli singoli che stimolano il ricaccio dei polloni.",
        },
    ],
    ornamentali: [
        {
            nome: "Cipresso comune",
            scientifico: "Cupressus sempervirens",
            icona: "🌲",
            caratteristiche:
                "Portamento colonnare stretto. Foglie squamiformi verde-scuro. Coni legnosi ovali. Sempreverde.",
            potatura:
                "Minima — solo formativa da giovane. Non tagliare mai nel legno vecchio spoglio.",
            note: "Sensibile a Seiridium cardinale (cancro del cipresso). Molto diffuso in Italia centrale.",
        },
        {
            nome: "Oleandro",
            scientifico: "Nerium oleander",
            icona: "🌺",
            caratteristiche:
                "Foglie lanceolate coriacee in verticilli di 3. Fiori bianchi/rosa/rossi profumati. ⚠️ TUTTA LA PIANTA È TOSSICA.",
            potatura:
                "Dopo la fioritura (luglio-agosto). Sopporta potature drastiche. Usare DPI.",
            note: "Non bruciare i residui di potatura — i fumi sono tossici. Sensibile a cocciniglie.",
        },
        {
            nome: "Rosa",
            scientifico: "Rosa spp.",
            icona: "🌹",
            caratteristiche:
                "Foglie pennate con 5-7 foglioline. Fiori con molti petali. Spine. Moltissime varietà.",
            potatura:
                "Febbraio-marzo, taglio corto a gemma esterna. Eliminare rami secchi, malati e incrociati.",
            note: "Sensibilissima a oidio, ruggine, afidi, tignola. Richiede concimazione, irrigazione e trattamenti regolari.",
        },
        {
            nome: "Pittosporo",
            scientifico: "Pittosporum tobira",
            icona: "🌿",
            caratteristiche:
                "Foglie coriacee ovali lucide, verde scuro, raggruppate all'apice dei rami. Fiori bianchi profumati aprile-maggio. Sempreverde.",
            potatura:
                "Estate dopo la fioritura o fine estate. Tollera la potatura a siepe.",
            note: "Resistente e poco esigente. Sensibile a cocciniglie e fumaggine conseguente.",
        },
        {
            nome: "Leccio",
            scientifico: "Quercus ilex",
            icona: "🌳",
            caratteristiche:
                "Foglie persistenti coriacee, con margini talvolta spinosi nelle foglie basse. Ghiande piccole. Corteccia grigiastra.",
            potatura:
                "Invernale o fine estate. Risponde bene ma ha crescita lenta.",
            note: "Specie autoctona mediterranea. Molto robusto. Fondamentale nelle aree verdi abruzzesi.",
        },
        {
            nome: "Bosso",
            scientifico: "Buxus sempervirens",
            icona: "🌿",
            caratteristiche:
                "Foglie piccole, ovali e lucide, opposte sui rami. Crescita lenta. Sempreverde. Ideale per topiaria.",
            potatura:
                "Primavera e fine estate. Potatura frequente per mantenere la forma geometrica.",
            note: "⚠️ Fortemente minacciato dalla piralide del bosso (Cydalima perspectalis) e Cylindrocladium buxicola.",
        },
        {
            nome: "Lavanda",
            scientifico: "Lavandula angustifolia",
            icona: "💜",
            caratteristiche:
                "Foglie lineari grigio-argentee aromatiche. Fiori viola a spiga su steli eretti. Suffrutice.",
            potatura:
                "Dopo la fioritura (luglio) e fine inverno. NON tagliare mai nel legno vecchio — non rigenera.",
            note: "Pieno sole e terreno drenato obbligatori. Ottimo per impollinatori. Resistente alla siccità.",
        },
        {
            nome: "Alloro",
            scientifico: "Laurus nobilis",
            icona: "🌿",
            caratteristiche:
                "Foglie ovali coriacee lucide, aromatiche, con margine leggermente ondulato. Bacche nere a maturità.",
            potatura: "Fine estate o inverno. Tollera potature intense.",
            note: "Resistente. Attaccabile da cocciniglie e psilla dell'alloro (Trioza alacris — foglie arricciate).",
        },
        {
            nome: "Ligustro",
            scientifico: "Ligustrum lucidum / L. vulgare",
            icona: "🌿",
            caratteristiche:
                "Foglie ovali lucide. Fiori bianchi a pannocchia profumati in primavera. Bacche nere a grappolo.",
            potatura:
                "Estate e autunno. Cresce rapidamente, richiede potature frequenti a siepe.",
            note: "Molto resistente. Bacche tossiche se ingerite. Può essere invasivo in alcuni contesti.",
        },
        {
            nome: "Tuia",
            scientifico: "Thuja occidentalis / T. plicata",
            icona: "🌲",
            caratteristiche:
                "Foglie squamiformi aromatiche disposte a ventaglio piatto. Portamento colonnare o conico. Sempreverde.",
            potatura:
                "Primavera o fine estate. Solo la parte verde — mai tagliare nel legno nudo che non rigenera.",
            note: "Sensibile a marciume radicale (Phytophthora) in suoli mal drenati. Alternativa al cipresso.",
        },
        {
            nome: "Platano comune",
            scientifico: "Platanus × hispanica",
            icona: "🌳",
            regione: "Abruzzo",
            caratteristiche:
                "Corteccia a placche grigio-verdi che si squama regolarmente. Foglie grandi a 3-5 lobi. Fruttini sferici pendenti. Caducifoglia.",
            potatura:
                "Inverno o tarda estate. Rimonda e decongestionamento. Risponde bene ma cicatrizza lentamente.",
            note: "Molto diffuso nei viali e parchi abruzzesi. Sensibile a tingide del platano, antracnosi e cancro colorato.",
        },
        {
            nome: "Tiglio",
            scientifico: "Tilia cordata / T. platyphyllos",
            icona: "🌳",
            regione: "Abruzzo",
            caratteristiche:
                "Foglie cuoriformi asimmetriche, dentate. Fiori giallo-bianchi profumati a giugno-luglio. Brattea fogliacea caratteristica sui frutti. Caducifoglia.",
            potatura:
                "Inverno o fine estate. Tollera potature importanti (pollarding). Evitare in primavera.",
            note: "Comune nei viali storici abruzzesi. Attaccato da afidi con abbondante produzione di melata. Allergenico alla fioritura.",
        },
        {
            nome: "Roverella",
            scientifico: "Quercus pubescens",
            icona: "🌳",
            regione: "Abruzzo",
            caratteristiche:
                "Foglie caduche lobate con peluria nella pagina inferiore. Ghiande con cupola a 'copricapo'. Corteccia grigia fessurata.",
            potatura:
                "Inverno rigoroso. Limitata. Non potare in primavera-estate (rischio Agrilus biguttatus).",
            note: "Quercia autoctona tipica dell'Appennino abruzzese. Fondamentale per la fauna locale. Specie protetta.",
        },
        {
            nome: "Acero campestre",
            scientifico: "Acer campestre",
            icona: "🍁",
            regione: "Abruzzo",
            caratteristiche:
                "Foglie a 3-5 lobi arrotondati. Samare con ali quasi orizzontali. Corteccia sugherosa. Splendido colore giallo in autunno.",
            potatura:
                "Inverno. Risponde bene alla potatura. Ottimo per siepi e bordure naturali.",
            note: "Specie autoctona degli Appennini abruzzesi. Adatta ai climi interni collinari. Usata nei rimboschimenti.",
        },
    ],
    dpi: [
        {
            nome: "Guanti da lavoro",
            icona: "🧤",
            badge: "Mani",
            quando: "Sempre durante lavori manuali, potatura, scerbatura, uso attrezzi taglienti.",
            tipologia:
                "Pelle o materiale resistente per lavori meccanici. Nitrile/gomma impermeabile per prodotti chimici.",
            norma: "EN 388 (rischi meccanici) — EN 374 (rischi chimici)",
        },
        {
            nome: "Maschera respiratoria",
            icona: "😷",
            badge: "Vie resp.",
            quando: "Irrorazione fitosanitari, lavorazione terreno polveroso, uso decespugliatore in aree chiuse.",
            tipologia:
                "FFP3 per polveri organiche. Semifacciale con filtro A2P3 per nebbie di fitosanitari.",
            norma: "EN 149 (FFP) — EN 140+143 (semifacciale con filtri sostituibili)",
        },
        {
            nome: "Occhiali / Visiera protettiva",
            icona: "🥽",
            badge: "Occhi",
            quando: "Irrorazione prodotti, uso decespugliatore, sega, trituratore.",
            tipologia:
                "Occhiali a maschera chiusa per irrorazioni. Visiera integrale per proiezione di schegge.",
            norma: "EN 166 (protezione occhi) — EN 170/172 (filtri UV/IR)",
        },
        {
            nome: "Indumenti da lavoro",
            icona: "👔",
            badge: "Corpo",
            quando: "Sempre sul cantiere. Tuta integrale per irrorazioni con fitosanitari.",
            tipologia:
                "Alta visibilità su strade/spazi pubblici. Tuta tipo 3/4 (EN 14605) per prodotti fitosanitari liquidi.",
            norma: "EN 13034 / EN 14605",
        },
        {
            nome: "Calzature antinfortunistiche",
            icona: "👢",
            badge: "Piedi",
            quando: "Sempre sul cantiere — obbligo D.Lgs. 81/08.",
            tipologia:
                "S1P per uso generico. S3 (suola antiperforazione) per uso di vanghe, zappe, pale.",
            norma: "EN ISO 20345 — Categorie S1 / S2 / S3 in base al rischio specifico",
        },
        {
            nome: "Protezione auricolare",
            icona: "🎧",
            badge: "Udito",
            quando: "Decespugliatore, motosega, trattore — se rumore > 85 dB(A). Obbligo sopra 80 dB(A).",
            tipologia:
                "Tappi monouso (SNR ~35 dB) o cuffie antirumore (SNR 27-33 dB).",
            norma: "EN 352-1/2/3 — Vietato operare senza protezione sopra 87 dB(A)",
        },
        {
            nome: "Elmetto",
            icona: "⛑️",
            badge: "Testa",
            quando: "Lavori di potatura in altezza, rischio caduta oggetti dall'alto, presenza di alberi.",
            tipologia:
                "Classe E (elettrica) se vicino a linee elettriche. Con visiera integrata per uso di motosega.",
            norma: "EN 397 — Elmetti industriali di protezione",
        },
    ],
};

// ============================================================
// CONSTANTS
// ============================================================
const TABS_CFG = [
    { id: "patologie", label: "Patologie", emoji: "🦠" },
    { id: "insetti", label: "Insetti", emoji: "🐛" },
    { id: "infestanti", label: "Infestanti", emoji: "🌱" },
    { id: "ornamentali", label: "Piante", emoji: "🌳" },
    { id: "dpi", label: "DPI", emoji: "🦺" },
];

const EXAM_FIELDS = {
    patologie: [
        { key: "sintomi", label: "Come riconoscere / Sintomi" },
        { key: "piante", label: "Piante colpite" },
        { key: "intervento", label: "Intervento consigliato" },
    ],
    insetti: [
        { key: "sintomi", label: "Come riconoscere / Sintomi" },
        { key: "piante", label: "Piante colpite" },
        { key: "intervento", label: "Intervento consigliato" },
    ],
    infestanti: [
        { key: "aspetto", label: "Aspetto distintivo" },
        { key: "habitat", label: "Habitat preferenziale" },
        { key: "controllo", label: "Metodo di controllo" },
    ],
    ornamentali: [
        { key: "caratteristiche", label: "Caratteristiche distintive" },
        { key: "potatura", label: "Indicazioni di potatura" },
        { key: "note", label: "Note e vulnerabilità" },
    ],
    dpi: [
        { key: "quando", label: "Quando e perché utilizzarlo" },
        { key: "tipologia", label: "Tipologia" },
        { key: "norma", label: "Norma di riferimento" },
    ],
};

const BADGE_COLORS = {
    Fungina: { bg: "#FFF0E0", text: "#9B5C00" },
    Fisiopatia: { bg: "#FFF9CC", text: "#7A6400" },
    Oomicete: { bg: "#F0E8FF", text: "#5C2D8A" },
    Succhiatore: { bg: "#E8F5FF", text: "#005C9B" },
    Acaro: { bg: "#FFE8E8", text: "#9B0000" },
    Defogliatore: { bg: "#E8FFE8", text: "#005C1A" },
    Lepidottero: { bg: "#FFF0F8", text: "#8A0050" },
    Scolitide: { bg: "#E8EFF0", text: "#004A52" },
    Minatore: { bg: "#F5EFE0", text: "#5C4400" },
    Perenne: { bg: "#EAF5EA", text: "#1A5C1A" },
    Annuale: { bg: "#F5F0EA", text: "#5C4400" },
    "Annuale inv.": { bg: "#EAF0F5", text: "#1A405C" },
    Mani: { bg: "#FFF3E0", text: "#8B4500" },
    "Vie resp.": { bg: "#E3F2FD", text: "#0D47A1" },
    Occhi: { bg: "#E8F5E9", text: "#1B5E20" },
    Corpo: { bg: "#FCE4EC", text: "#880E4F" },
    Piedi: { bg: "#F3E5F5", text: "#4A148C" },
    Udito: { bg: "#E0F2F1", text: "#004D40" },
    Testa: { bg: "#FFF8E1", text: "#F57F17" },
    default: { bg: "#EAF5EA", text: "#1A5C1A" },
};

const STORAGE_KEY = "mdv_teacher_cards_v2";

const PRINT_CSS = `
  @media print {
    .no-print { display: none !important; }
    .print-show { display: block !important; }
    body { background: white !important; margin: 0 !important; }
    .app-root { background: white !important; padding: 12px !important; }
    .exam-card { border: 1px solid #888 !important; box-shadow: none !important; page-break-inside: avoid; margin-bottom: 14px; }
    .print-lines { display: block !important; }
    .ref-card { border: 1px solid #ccc !important; box-shadow: none !important; page-break-inside: avoid; }
  }
  .print-show { display: none; }
  .print-lines { display: none; }
`;

// ============================================================
// SHARED MICRO-COMPONENTS
// ============================================================
function Badge({ label }) {
    if (!label) return null;
    const c = BADGE_COLORS[label] || BADGE_COLORS.default;
    return (
        <span
            style={{
                fontSize: "10px",
                padding: "2px 8px",
                borderRadius: "10px",
                background: c.bg,
                color: c.text,
                fontWeight: "700",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
                fontFamily: "sans-serif",
                flexShrink: 0,
            }}
        >
            {label}
        </span>
    );
}

function AbrTag() {
    return (
        <span
            style={{
                fontSize: "9px",
                padding: "1px 5px",
                borderRadius: "8px",
                background: "#D4EDDA",
                color: "#155724",
                fontWeight: "700",
                fontFamily: "sans-serif",
                border: "1px solid #C3E6CB",
            }}
        >
            📍ABR
        </span>
    );
}

function FieldLabel({ children }) {
    return (
        <div
            style={{
                fontSize: "10px",
                letterSpacing: "1.5px",
                color: "#9A8E75",
                textTransform: "uppercase",
                marginBottom: "3px",
                fontFamily: "sans-serif",
                fontWeight: "600",
            }}
        >
            {children}
        </div>
    );
}

function FieldValue({ children }) {
    if (!children) return null;
    return (
        <div
            style={{
                fontSize: "14px",
                color: "#3A3028",
                lineHeight: "1.55",
                marginBottom: "10px",
            }}
        >
            {children}
        </div>
    );
}

function NoteBox({ children }) {
    if (!children) return null;
    return (
        <div
            style={{
                background: "#F5F2E8",
                borderRadius: "6px",
                padding: "10px 12px",
                borderLeft: "3px solid #C4B98C",
                marginTop: "2px",
            }}
        >
            <FieldLabel>Note</FieldLabel>
            <div
                style={{
                    fontSize: "13px",
                    color: "#5A4E35",
                    lineHeight: "1.5",
                }}
            >
                {children}
            </div>
        </div>
    );
}

function Btn({ onClick, active, children, style = {} }) {
    return (
        <button
            onClick={onClick}
            style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "1.5px solid",
                borderColor: active ? "#2D6A1F" : "#C4B98C",
                background: active ? "#2D6A1F" : "#FFFDF6",
                color: active ? "#fff" : "#5A4E35",
                fontFamily: "sans-serif",
                fontSize: "13px",
                fontWeight: active ? "700" : "400",
                cursor: "pointer",
                ...style,
            }}
        >
            {children}
        </button>
    );
}

function SmallBtn({ onClick, children, style = {} }) {
    return (
        <button
            onClick={onClick}
            style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: "1.5px solid #C4B98C",
                background: "#FFFDF6",
                color: "#5A4E35",
                fontFamily: "sans-serif",
                fontSize: "13px",
                cursor: "pointer",
                ...style,
            }}
        >
            {children}
        </button>
    );
}

// ============================================================
// CARD — reference scheda
// ============================================================
function RefCard({ item, isOpen, onToggle }) {
    return (
        <div
            onClick={onToggle}
            className="ref-card"
            style={{
                background: "#FFF",
                borderRadius: "10px",
                border: `1.5px solid ${isOpen ? "#2D6A1F" : "#E0D9C6"}`,
                padding: "14px 18px",
                cursor: "pointer",
                boxShadow: isOpen
                    ? "0 4px 18px rgba(45,106,31,0.13)"
                    : "0 1px 4px rgba(0,0,0,0.05)",
                transition: "all 0.2s",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "8px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                        flex: 1,
                    }}
                >
                    <span style={{ fontSize: "20px" }}>{item.icona}</span>
                    <strong style={{ fontSize: "16px", color: "#1C3A0F" }}>
                        {item.nome}
                    </strong>
                    {item.scientifico && (
                        <span
                            style={{
                                fontSize: "12px",
                                color: "#7A8C70",
                                fontStyle: "italic",
                            }}
                        >
                            {item.scientifico}
                        </span>
                    )}
                    {item.regione === "Abruzzo" && <AbrTag />}
                </div>
                <div
                    style={{
                        display: "flex",
                        gap: "6px",
                        alignItems: "center",
                        flexShrink: 0,
                    }}
                >
                    <Badge label={item.badge} />
                    <span style={{ fontSize: "11px", color: "#7A8C70" }}>
                        {isOpen ? "▲" : "▼"}
                    </span>
                </div>
            </div>
            {isOpen && (
                <div
                    style={{
                        marginTop: "14px",
                        paddingTop: "14px",
                        borderTop: "1px solid #EEE8D6",
                    }}
                >
                    {["sintomi", "aspetto", "caratteristiche", "quando"].map(
                        (k) =>
                            item[k] && (
                                <>
                                    <FieldLabel key={k + "l"}>
                                        {k === "sintomi"
                                            ? "Come riconoscere / Sintomi"
                                            : k === "aspetto"
                                              ? "Aspetto distintivo"
                                              : k === "caratteristiche"
                                                ? "Caratteristiche distintive"
                                                : "Quando utilizzarlo"}
                                    </FieldLabel>
                                    <FieldValue key={k}>{item[k]}</FieldValue>
                                </>
                            ),
                    )}
                    {item.piante && (
                        <>
                            <FieldLabel>Piante colpite</FieldLabel>
                            <FieldValue>{item.piante}</FieldValue>
                        </>
                    )}
                    {item.intervento && (
                        <>
                            <FieldLabel>Intervento</FieldLabel>
                            <FieldValue>{item.intervento}</FieldValue>
                        </>
                    )}
                    {item.habitat && (
                        <>
                            <FieldLabel>Habitat preferenziale</FieldLabel>
                            <FieldValue>{item.habitat}</FieldValue>
                        </>
                    )}
                    {item.controllo && (
                        <>
                            <FieldLabel>Metodo di controllo</FieldLabel>
                            <FieldValue>{item.controllo}</FieldValue>
                        </>
                    )}
                    {item.potatura && (
                        <>
                            <FieldLabel>Indicazioni di potatura</FieldLabel>
                            <FieldValue>{item.potatura}</FieldValue>
                        </>
                    )}
                    {item.tipologia && (
                        <>
                            <FieldLabel>Tipologia</FieldLabel>
                            <FieldValue>{item.tipologia}</FieldValue>
                        </>
                    )}
                    {item.norma && (
                        <>
                            <FieldLabel>Norma di riferimento</FieldLabel>
                            <FieldValue>{item.norma}</FieldValue>
                        </>
                    )}
                    <NoteBox>{item.note}</NoteBox>
                </div>
            )}
        </div>
    );
}

// ============================================================
// VIEW: SCHEDA
// ============================================================
function SchedaView({ data }) {
    const [tab, setTab] = useState("patologie");
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState(null);
    const [abrOnly, setAbrOnly] = useState(false);

    const items = data[tab] || [];
    const filtered = items.filter((it) => {
        const q = search.toLowerCase();
        return (
            (!abrOnly || it.regione === "Abruzzo") &&
            (it.nome.toLowerCase().includes(q) ||
                (it.scientifico || "").toLowerCase().includes(q))
        );
    });

    return (
        <div>
            <div
                className="no-print"
                style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "14px",
                    flexWrap: "wrap",
                    alignItems: "center",
                }}
            >
                <input
                    type="text"
                    placeholder="🔍 Cerca nome o nome scientifico..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setExpanded(null);
                    }}
                    style={{
                        flex: 1,
                        minWidth: "200px",
                        padding: "9px 14px",
                        borderRadius: "8px",
                        border: "1.5px solid #C4B98C",
                        background: "#FFFDF6",
                        fontSize: "14px",
                        fontFamily: "inherit",
                        outline: "none",
                        color: "#1C3A0F",
                    }}
                />
                <Btn
                    onClick={() => {
                        setAbrOnly(!abrOnly);
                        setExpanded(null);
                    }}
                    active={abrOnly}
                >
                    📍 Solo Abruzzo
                </Btn>
                <SmallBtn onClick={() => window.print()}>🖨️ Stampa</SmallBtn>
            </div>
            <div
                className="no-print"
                style={{
                    display: "flex",
                    gap: "6px",
                    marginBottom: "14px",
                    flexWrap: "wrap",
                }}
            >
                {TABS_CFG.map((t) => {
                    const cnt = (data[t.id] || []).length;
                    return (
                        <Btn
                            key={t.id}
                            onClick={() => {
                                setTab(t.id);
                                setSearch("");
                                setExpanded(null);
                                setAbrOnly(false);
                            }}
                            active={tab === t.id}
                        >
                            {t.emoji} {t.label}{" "}
                            <span
                                style={{
                                    fontSize: "10px",
                                    opacity: 0.75,
                                    background:
                                        tab === t.id
                                            ? "rgba(255,255,255,.25)"
                                            : "#E8E0CC",
                                    borderRadius: "10px",
                                    padding: "1px 5px",
                                    marginLeft: "4px",
                                }}
                            >
                                {cnt}
                            </span>
                        </Btn>
                    );
                })}
            </div>
            <div
                style={{
                    fontSize: "11px",
                    color: "#B0A88C",
                    marginBottom: "10px",
                    fontFamily: "sans-serif",
                }}
                className="no-print"
            >
                {filtered.length} voci · tap per espandere
            </div>
            <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
                {filtered.map((it, i) => (
                    <RefCard
                        key={i}
                        item={it}
                        isOpen={expanded === i}
                        onToggle={() => setExpanded(expanded === i ? null : i)}
                    />
                ))}
                {filtered.length === 0 && (
                    <div
                        style={{
                            textAlign: "center",
                            color: "#B0A88C",
                            padding: "40px",
                            fontStyle: "italic",
                        }}
                    >
                        Nessun risultato per "{search}"
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
// VIEW: ESAME
// ============================================================
function EsameView({ data }) {
    const today = new Date().toLocaleDateString("it-IT");
    const [selCats, setSelCats] = useState([
        "patologie",
        "insetti",
        "infestanti",
        "ornamentali",
    ]);
    const [numItems, setNumItems] = useState(5);
    const [examItems, setExamItems] = useState([]);
    const [answers, setAnswers] = useState({});
    const [showAns, setShowAns] = useState(false);
    const [generated, setGenerated] = useState(false);
    const [candidato, setCandidato] = useState("");
    const [data_, setData_] = useState(today);

    function toggleCat(id) {
        setSelCats((p) =>
            p.includes(id) ? p.filter((c) => c !== id) : [...p, id],
        );
    }

    function generate() {
        const pool = [];
        selCats.forEach((cat) =>
            (data[cat] || []).forEach((it) => pool.push({ ...it, _cat: cat })),
        );
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        setExamItems(shuffled.slice(0, Math.min(numItems, shuffled.length)));
        setAnswers({});
        setShowAns(false);
        setGenerated(true);
    }

    function setAns(idx, field, val) {
        setAnswers((p) => ({ ...p, [`${idx}-${field}`]: val }));
    }

    if (!generated)
        return (
            <div
                style={{
                    background: "#FFF",
                    borderRadius: "12px",
                    border: "1.5px solid #E0D9C6",
                    padding: "24px",
                    maxWidth: "600px",
                }}
            >
                <h3
                    style={{
                        margin: "0 0 18px",
                        color: "#1C3A0F",
                        fontSize: "18px",
                    }}
                >
                    ⚙️ Configura la scheda d'esame
                </h3>

                <div style={{ marginBottom: "18px" }}>
                    <div
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "11px",
                            letterSpacing: "1px",
                            color: "#9A8E75",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Categorie da includere
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "8px",
                        }}
                    >
                        {TABS_CFG.map((t) => (
                            <Btn
                                key={t.id}
                                onClick={() => toggleCat(t.id)}
                                active={selCats.includes(t.id)}
                            >
                                {t.emoji} {t.label}
                            </Btn>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: "18px" }}>
                    <div
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "11px",
                            letterSpacing: "1px",
                            color: "#9A8E75",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Numero di voci estratte
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                        {[3, 5, 7, 10].map((n) => (
                            <button
                                key={n}
                                onClick={() => setNumItems(n)}
                                style={{
                                    width: "48px",
                                    height: "48px",
                                    borderRadius: "8px",
                                    border: "1.5px solid",
                                    borderColor:
                                        numItems === n ? "#2D6A1F" : "#C4B98C",
                                    background:
                                        numItems === n ? "#2D6A1F" : "#FFFDF6",
                                    color: numItems === n ? "#fff" : "#5A4E35",
                                    fontFamily: "sans-serif",
                                    fontSize: "16px",
                                    fontWeight: "700",
                                    cursor: "pointer",
                                }}
                            >
                                {n}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: "22px" }}>
                    <div
                        style={{
                            fontFamily: "sans-serif",
                            fontSize: "11px",
                            letterSpacing: "1px",
                            color: "#9A8E75",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Dati candidato (opzionale, per la stampa)
                    </div>
                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            flexWrap: "wrap",
                        }}
                    >
                        <input
                            placeholder="Nome candidato"
                            value={candidato}
                            onChange={(e) => setCandidato(e.target.value)}
                            style={{
                                flex: 1,
                                minWidth: "180px",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "1.5px solid #C4B98C",
                                background: "#FFFDF6",
                                fontFamily: "inherit",
                                fontSize: "14px",
                                outline: "none",
                            }}
                        />
                        <input
                            placeholder="Data"
                            value={data_}
                            onChange={(e) => setData_(e.target.value)}
                            style={{
                                width: "130px",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                border: "1.5px solid #C4B98C",
                                background: "#FFFDF6",
                                fontFamily: "inherit",
                                fontSize: "14px",
                                outline: "none",
                            }}
                        />
                    </div>
                </div>

                <button
                    onClick={generate}
                    disabled={selCats.length === 0}
                    style={{
                        padding: "12px 28px",
                        borderRadius: "8px",
                        border: "none",
                        background: selCats.length ? "#2D6A1F" : "#ccc",
                        color: "#fff",
                        fontFamily: "sans-serif",
                        fontSize: "15px",
                        fontWeight: "700",
                        cursor: selCats.length ? "pointer" : "not-allowed",
                    }}
                >
                    🎲 Genera estrazione casuale
                </button>
            </div>
        );

    return (
        <div>
            {/* Action bar */}
            <div
                className="no-print"
                style={{
                    display: "flex",
                    gap: "8px",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                    alignItems: "center",
                }}
            >
                <SmallBtn onClick={() => setGenerated(false)}>
                    ← Riconfigura
                </SmallBtn>
                <SmallBtn onClick={generate}>🎲 Rigenera</SmallBtn>
                <SmallBtn
                    onClick={() => setShowAns(!showAns)}
                    style={{
                        borderColor: "#8B4513",
                        color: showAns ? "#fff" : "#8B4513",
                        background: showAns ? "#8B4513" : "#FFFDF6",
                    }}
                >
                    {showAns ? "🙈 Nascondi risposte" : "👁️ Mostra risposte"}
                </SmallBtn>
                <SmallBtn onClick={() => window.print()}>
                    🖨️ Stampa scheda vuota
                </SmallBtn>
            </div>

            {/* Print header */}
            <div
                className="print-show"
                style={{
                    marginBottom: "16px",
                    borderBottom: "2px solid #1C3A0F",
                    paddingBottom: "12px",
                }}
            >
                <div
                    style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color: "#1C3A0F",
                    }}
                >
                    🌿 Scheda d'Esame — Manutentore del Verde
                </div>
                <div
                    style={{
                        display: "flex",
                        gap: "30px",
                        marginTop: "8px",
                        fontFamily: "sans-serif",
                        fontSize: "13px",
                        color: "#333",
                    }}
                >
                    <span>
                        Candidato:{" "}
                        <strong>
                            {candidato || "________________________________"}
                        </strong>
                    </span>
                    <span>
                        Data: <strong>{data_}</strong>
                    </span>
                    <span>
                        Voci: <strong>{examItems.length}</strong>
                    </span>
                </div>
                <div
                    style={{
                        marginTop: "8px",
                        fontFamily: "sans-serif",
                        fontSize: "11px",
                        color: "#666",
                    }}
                >
                    Accordo CSR 22/02/2018 · L. 154/2016 art. 12 · Regione
                    Abruzzo
                </div>
            </div>

            {/* Exam cards */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                }}
            >
                {examItems.map((item, i) => {
                    const fields = EXAM_FIELDS[item._cat] || [];
                    const catCfg = TABS_CFG.find((t) => t.id === item._cat);
                    return (
                        <div
                            key={i}
                            className="exam-card"
                            style={{
                                background: "#FFF",
                                borderRadius: "10px",
                                border: "1.5px solid #C8B88A",
                                padding: "18px",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                            }}
                        >
                            {/* Header */}
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    marginBottom: "16px",
                                    paddingBottom: "12px",
                                    borderBottom: "1px solid #EEE8D6",
                                }}
                            >
                                <div
                                    style={{
                                        width: "32px",
                                        height: "32px",
                                        borderRadius: "8px",
                                        background: "#F0EDE3",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontFamily: "sans-serif",
                                        fontWeight: "700",
                                        color: "#5A4E35",
                                        fontSize: "14px",
                                        flexShrink: 0,
                                    }}
                                >
                                    {i + 1}
                                </div>
                                <div>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            flexWrap: "wrap",
                                        }}
                                    >
                                        <span style={{ fontSize: "18px" }}>
                                            {item.icona}
                                        </span>
                                        <strong
                                            style={{
                                                fontSize: "17px",
                                                color: "#1C3A0F",
                                            }}
                                        >
                                            {item.nome}
                                        </strong>
                                        {item.scientifico && (
                                            <span
                                                style={{
                                                    fontSize: "12px",
                                                    color: "#7A8C70",
                                                    fontStyle: "italic",
                                                }}
                                            >
                                                {item.scientifico}
                                            </span>
                                        )}
                                        {item.regione === "Abruzzo" && (
                                            <AbrTag />
                                        )}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "sans-serif",
                                            fontSize: "11px",
                                            color: "#9A8E75",
                                            marginTop: "2px",
                                        }}
                                    >
                                        {catCfg?.emoji} {catCfg?.label}
                                    </div>
                                </div>
                            </div>

                            {/* Fields */}
                            {fields.map((f) => (
                                <div
                                    key={f.key}
                                    style={{ marginBottom: "14px" }}
                                >
                                    <FieldLabel>{f.label}</FieldLabel>
                                    {/* Interactive textarea (screen only) */}
                                    <textarea
                                        className="no-print"
                                        value={answers[`${i}-${f.key}`] || ""}
                                        onChange={(e) =>
                                            setAns(i, f.key, e.target.value)
                                        }
                                        placeholder="Scrivi qui la tua risposta..."
                                        rows={2}
                                        style={{
                                            width: "100%",
                                            padding: "8px 12px",
                                            borderRadius: "6px",
                                            border: "1.5px solid #DDD8C6",
                                            fontFamily: "inherit",
                                            fontSize: "14px",
                                            background: "#FFFDF6",
                                            resize: "vertical",
                                            outline: "none",
                                            boxSizing: "border-box",
                                            color: "#3A3028",
                                        }}
                                    />
                                    {/* Print blank lines */}
                                    <div className="print-lines">
                                        <div
                                            style={{
                                                borderBottom: "1px solid #999",
                                                marginBottom: "10px",
                                                minHeight: "26px",
                                            }}
                                        />
                                        <div
                                            style={{
                                                borderBottom: "1px solid #999",
                                                marginBottom: "10px",
                                                minHeight: "26px",
                                            }}
                                        />
                                    </div>
                                    {/* Answer reveal */}
                                    {showAns && item[f.key] && (
                                        <div
                                            className="no-print"
                                            style={{
                                                background: "#EAF5EA",
                                                borderLeft: "3px solid #2D6A1F",
                                                padding: "8px 12px",
                                                borderRadius: "0 6px 6px 0",
                                                marginTop: "4px",
                                                fontSize: "13px",
                                                color: "#1C3A0F",
                                                lineHeight: "1.5",
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontFamily: "sans-serif",
                                                    fontSize: "10px",
                                                    color: "#2D6A1F",
                                                    textTransform: "uppercase",
                                                    fontWeight: "700",
                                                    letterSpacing: "1px",
                                                    display: "block",
                                                    marginBottom: "3px",
                                                }}
                                            >
                                                ✓ Risposta
                                            </span>
                                            {item[f.key]}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>

            {/* Print footer */}
            <div
                className="print-show"
                style={{
                    marginTop: "28px",
                    borderTop: "1px solid #ccc",
                    paddingTop: "8px",
                    fontFamily: "sans-serif",
                    fontSize: "10px",
                    color: "#999",
                    textAlign: "center",
                }}
            >
                Manutentore del Verde · Accordo CSR 22 febbraio 2018 n. 50 · L.
                154/2016 art. 12
            </div>
        </div>
    );
}

// ============================================================
// VIEW: AGGIUNGI (docente)
// ============================================================
const EMPTY_FORM = {
    tab: "patologie",
    nome: "",
    scientifico: "",
    icona: "🌿",
    badge: "",
    sintomi: "",
    piante: "",
    intervento: "",
    aspetto: "",
    habitat: "",
    controllo: "",
    caratteristiche: "",
    potatura: "",
    quando: "",
    tipologia: "",
    norma: "",
    note: "",
    regione: "",
};

function AggiungiView({ teacherCards, onSave }) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [msg, setMsg] = useState("");

    function set(k, v) {
        setForm((p) => ({ ...p, [k]: v }));
        setMsg("");
    }

    async function handleSave() {
        if (!form.nome.trim()) {
            setMsg("⚠️ Il nome è obbligatorio.");
            return;
        }
        const updated = JSON.parse(JSON.stringify(teacherCards));
        if (!updated[form.tab]) updated[form.tab] = [];
        const card = {};
        Object.entries(form).forEach(([k, v]) => {
            if (v && k !== "tab") card[k] = v;
        });
        if (!card.icona) card.icona = "🌿";
        updated[form.tab].push(card);
        onSave(updated);
        setMsg("✅ Voce salvata!");
        setForm(EMPTY_FORM);
    }

    async function handleDelete(tab, idx) {
        const updated = JSON.parse(JSON.stringify(teacherCards));
        if (updated[tab]) updated[tab].splice(idx, 1);
        onSave(updated);
    }

    const tabFields = EXAM_FIELDS[form.tab] || [];
    const allCards = Object.entries(teacherCards).flatMap(([tab, items]) =>
        items.map((it, i) => ({ ...it, _tab: tab, _i: i })),
    );
    const input = (k, label, multi = false) => (
        <div key={k} style={{ marginBottom: "12px" }}>
            <FieldLabel>{label}</FieldLabel>
            {multi ? (
                <textarea
                    value={form[k]}
                    onChange={(e) => set(k, e.target.value)}
                    rows={3}
                    style={{
                        width: "100%",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        border: "1.5px solid #DDD8C6",
                        fontFamily: "inherit",
                        fontSize: "14px",
                        background: "#FFFDF6",
                        outline: "none",
                        resize: "vertical",
                        boxSizing: "border-box",
                    }}
                />
            ) : (
                <input
                    value={form[k]}
                    onChange={(e) => set(k, e.target.value)}
                    style={{
                        width: "100%",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        border: "1.5px solid #DDD8C6",
                        fontFamily: "inherit",
                        fontSize: "14px",
                        background: "#FFFDF6",
                        outline: "none",
                        boxSizing: "border-box",
                    }}
                />
            )}
        </div>
    );

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
            }}
        >
            {/* Form col */}
            <div
                style={{
                    background: "#FFF",
                    borderRadius: "12px",
                    border: "1.5px solid #E0D9C6",
                    padding: "20px",
                }}
            >
                <h3
                    style={{
                        margin: "0 0 16px",
                        color: "#1C3A0F",
                        fontSize: "17px",
                    }}
                >
                    ➕ Aggiungi voce (docente)
                </h3>
                <div style={{ marginBottom: "14px" }}>
                    <FieldLabel>Categoria</FieldLabel>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "6px",
                        }}
                    >
                        {TABS_CFG.map((t) => (
                            <Btn
                                key={t.id}
                                onClick={() => set("tab", t.id)}
                                active={form.tab === t.id}
                                style={{
                                    padding: "5px 12px",
                                    fontSize: "12px",
                                }}
                            >
                                {t.emoji} {t.label}
                            </Btn>
                        ))}
                    </div>
                </div>
                {input("nome", "Nome comune *")}
                {input("scientifico", "Nome scientifico")}
                {input("icona", "Emoji icona")}
                {input("badge", "Badge")}
                {input("regione", "Regione (es. Abruzzo)")}
                {tabFields.map((f) => input(f.key, f.label, true))}
                {form.tab === "ornamentali" && input("note", "Note", true)}
                <button
                    onClick={handleSave}
                    style={{
                        padding: "10px 24px",
                        borderRadius: "8px",
                        border: "none",
                        background: "#2D6A1F",
                        color: "#fff",
                        fontFamily: "sans-serif",
                        fontSize: "14px",
                        fontWeight: "700",
                        cursor: "pointer",
                    }}
                >
                    💾 Salva
                </button>
                {msg && (
                    <span
                        style={{
                            marginLeft: "12px",
                            fontFamily: "sans-serif",
                            fontSize: "13px",
                            color: msg.startsWith("✅") ? "#2D6A1F" : "#C0392B",
                        }}
                    >
                        {msg}
                    </span>
                )}
            </div>

            {/* Teacher cards col */}
            <div>
                <h3
                    style={{
                        margin: "0 0 14px",
                        color: "#1C3A0F",
                        fontSize: "17px",
                    }}
                >
                    📚 Voci aggiunte dai docenti ({allCards.length})
                </h3>
                {allCards.length === 0 ? (
                    <div
                        style={{
                            color: "#B0A88C",
                            fontStyle: "italic",
                            fontSize: "14px",
                            padding: "24px",
                            background: "#FFF",
                            borderRadius: "12px",
                            border: "1.5px solid #E0D9C6",
                            textAlign: "center",
                        }}
                    >
                        Nessuna voce aggiunta ancora.
                    </div>
                ) : (
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                        }}
                    >
                        {allCards.map((it, gi) => {
                            const catCfg = TABS_CFG.find(
                                (t) => t.id === it._tab,
                            );
                            return (
                                <div
                                    key={gi}
                                    style={{
                                        background: "#FFF",
                                        borderRadius: "10px",
                                        border: "1.5px solid #E0D9C6",
                                        padding: "12px 16px",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <div>
                                        <span
                                            style={{
                                                fontSize: "16px",
                                                marginRight: "8px",
                                            }}
                                        >
                                            {it.icona || "🌿"}
                                        </span>
                                        <strong style={{ color: "#1C3A0F" }}>
                                            {it.nome}
                                        </strong>
                                        <span
                                            style={{
                                                fontFamily: "sans-serif",
                                                fontSize: "11px",
                                                color: "#9A8E75",
                                                marginLeft: "8px",
                                            }}
                                        >
                                            {catCfg?.emoji} {catCfg?.label}
                                        </span>
                                        {it.regione && (
                                            <span style={{ marginLeft: "6px" }}>
                                                <AbrTag />
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        onClick={() =>
                                            handleDelete(it._tab, it._i)
                                        }
                                        style={{
                                            background: "none",
                                            border: "none",
                                            color: "#C0392B",
                                            cursor: "pointer",
                                            fontSize: "18px",
                                            padding: "0 4px",
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
// ROOT APP
// ============================================================
export default function App() {
    const [mode, setMode] = useState("scheda");
    const [teacherCards, setTeacherCards] = useState({});
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) setTeacherCards(JSON.parse(raw));
        } catch (e) {}
        setLoaded(true);
    }, []);

    function saveTeacherCards(cards) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
        } catch (e) {}
        setTeacherCards(cards);
    }

    // Merge base + teacher
    const allData = {};
    TABS_CFG.forEach((t) => {
        allData[t.id] = [
            ...(BASE_DATA[t.id] || []),
            ...(teacherCards[t.id] || []),
        ];
    });
    Object.keys(teacherCards).forEach((tab) => {
        if (!allData[tab]) allData[tab] = [...teacherCards[tab]];
    });

    const NAV = [
        { id: "scheda", label: "📖 Scheda" },
        { id: "esame", label: "📝 Esame" },
        { id: "aggiungi", label: "👩‍🏫 Docente" },
    ];

    return (
        <div
            className="app-root"
            style={{
                fontFamily: "'Georgia','Times New Roman',serif",
                background: "#F8F5ED",
                minHeight: "100vh",
                padding: "20px 16px 48px",
            }}
        >
            <style>{PRINT_CSS}</style>

            <div
                className="no-print"
                style={{ textAlign: "center", marginBottom: "18px" }}
            >
                <h1
                    style={{
                        fontSize: "24px",
                        color: "#1C3A0F",
                        margin: "0 0 4px",
                        fontWeight: "700",
                    }}
                >
                    🌿 Manutentore del Verde
                </h1>
                <div
                    style={{
                        fontSize: "11px",
                        color: "#7A6E55",
                        fontFamily: "sans-serif",
                        letterSpacing: "0.5px",
                    }}
                >
                    Accordo CSR 22/02/2018 · Regione Abruzzo · L. 154/2016 art.
                    12
                </div>
            </div>

            <div
                className="no-print"
                style={{
                    display: "flex",
                    gap: "8px",
                    justifyContent: "center",
                    marginBottom: "24px",
                }}
            >
                {NAV.map((n) => (
                    <button
                        key={n.id}
                        onClick={() => setMode(n.id)}
                        style={{
                            padding: "10px 22px",
                            borderRadius: "24px",
                            border: "1.5px solid",
                            borderColor: mode === n.id ? "#2D6A1F" : "#C4B98C",
                            background: mode === n.id ? "#2D6A1F" : "#FFFDF6",
                            color: mode === n.id ? "#fff" : "#5A4E35",
                            fontFamily: "sans-serif",
                            fontSize: "14px",
                            fontWeight: mode === n.id ? "700" : "400",
                            cursor: "pointer",
                        }}
                    >
                        {n.label}
                    </button>
                ))}
            </div>

            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                {!loaded ? (
                    <div
                        style={{
                            textAlign: "center",
                            color: "#9A8E75",
                            padding: "40px",
                            fontFamily: "sans-serif",
                        }}
                    >
                        Caricamento...
                    </div>
                ) : (
                    <>
                        {mode === "scheda" && <SchedaView data={allData} />}
                        {mode === "esame" && <EsameView data={allData} />}
                        {mode === "aggiungi" && (
                            <AggiungiView
                                teacherCards={teacherCards}
                                onSave={saveTeacherCards}
                            />
                        )}
                    </>
                )}
            </div>

            <div
                className="no-print"
                style={{
                    textAlign: "center",
                    marginTop: "32px",
                    fontSize: "10px",
                    color: "#C0B898",
                    fontFamily: "sans-serif",
                }}
            >
                Basata su Allegato B — Accordo CSR 22 febbraio 2018, n. 50 ·{" "}
                {Object.values(allData).flat().length} voci totali
            </div>
        </div>
    );
}
