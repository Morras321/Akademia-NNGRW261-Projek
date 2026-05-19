"use strict";

/*
	Normale js skikkings wat funksies kan gebruik.
	Die rede dat die skikkings opgedeel is in verskillende skikkings vir een tabel, is sodat data beter uitgele en leesbaar is, en sodat dit minder kompleks is om te hanteer, implaas van een groot skikking met verskillende dimensie grootes wat al die data vir een tabel hou

	Skikkings word opgedeel soos volg:
	- Eenvoudige tabelle:
		- Vir enige eenvoudige tabelle word die hoeveelheid skikkings bepaal deur die hoeveelheid kollome van die tabel
		- Elke skikking se naam word bepaal deur die tabel se naam vooraan te gebruik (Daar moet geen underscores in die naam wees nie), gevolg deur 'n underscore en dan die kolom se naam (Ook sonder enige underscores)
		- Elke skikking (in ander woorde kolom) kan of net 'n lys van strings of net 'n lys van integers wees. As ek se "net 'n lys" bedoel ek daar kan geen ander datatipes saam ingevoeg word nie
		- Elke skikking se groote moet presies dieselfde grootte as die ander in tabel he
		- Wat ek hierbo gese het is nie heeltemal waar nie, daar kan ook in 'n skikking net 'n lys van nog skikkings kom. Daar is beperkings hieraan. Elke 2D skikking moet die reels hierbo volg(Dit moet net een datatipe bevat) en elke 2D skikking moet die selfde groote van dieselfde datatipes he
		- Hiers 'n voorbeeld van hoe die skikkings vir een tabel kan lyk:
			test_kolom1 = [45, 67, 89];
			test_kolom2 = ["Toets", "Test", "Hello"];
			test_kolom3 = [["hi", "hello"], ["ja", "nee"], ["bye", "goodbye"]];
		// Sien hoe datatipes konstant in skikking bly en hoe elke skikking die selfde hoeveelheid items as elke ander skikking het
	- Kategorie tabelle:
		- Hierdie skikking gaan hand aan hand met 'n eenvoudige tabel. Die kategriee deel items in die eenvoudige tabel op, maar die kategorie kry ook sy eie tabel om kategoriee te verander
		- Kategoriee het 'n hoeveelheid attribuut. Items in die eenvoudige tabel word verdeel deur om een ver een deur elke ry te gaan en en te kyk of die hoeveelheid bereik is. Daarna gaan hy na die volgende kategorie en volg die selfde stappe totdat alle kategoriee gebruik is
		- Die benaming van 'n kategorie tabel is "kategorie_" gevolg deur die naam van die eenvoudige tabel waarmee dit gepaard gaan
		- 'n Kategorie skikking het 'n baie spesifieke struktuur. Elke ry is 'n 2D skikking wat die naam van die kategorie bevat, die hoeveelheid produkte wat in die kategorie is en 'n emoji om die kategorie beter te label
		- Hiers 'n voorbeeld van hoe 'n kategorie skikking kan lyk. Ek gebruik die eenvoudige tabel voorbeeld wat hierbo gebruik is
			kategorie_test = [["Toetse", 2, "🧪"], ["Hellos", 1, "👋"]]
		// Hierdie voorbeeld kategorie gaan die eerste twee items ("Toets" en "Test") in die "Toetse" kategorie sit en die laaste item ("Hello") in die "Hellos" kategorie sit
	- Besprekings Tabelle:
		- Hierdie skikking gaan ook gepaard met 'n eenvoudige tabel, nou nie so veel soos die kategorie tabel nie.
		- 'n Bespreking word gemaak deur die gebruik van die kalender funksie.
		- Die benaming van die skikking is "besprekings_" gevolg deur die naam van die eenvoudige tabel waarmee dit gepaard gaan
		- Die besprekings skikking se struktuur is soos volg. Dit is 'n 2D skikking waar die datum van die bespreking as 'n ISO string gestoor word, gevolg deur 'n 3D skikking wat die tipe besprekings se indeks stoor stoor
		- Daar is nie 'n limiet op hoeveel besprekings gestoor word nie, die enigste beperking is dat die datums uniek moet wees vir elke bespreking met geen tyd ingesluit nie
		- Hiers 'n voorbeeld van hoe 'n besprekings skikking kan lyk. Datums is vereenvoudig om beter te lees, dit moet eintlik as 'n ISO string gestoor word:
			besprekings_test = [[13/01/2026, [0, 2]], [18/01/2026, [1, 2]]];
		// Hierdie besprekings stel "Toets" en "Hello" as bespreek op die eerste datum en "Test" en "Hello" as bespreek op die 2de datum
*/
// =========================
var jag_boksoort = [];
var jag_gewig = [];
var jag_prys = [];
var jag_besonderhede = [];
var jag_beskikbaarheid = [];
var verblyf_tipe = [];
var verblyf_kapasiteit = [];
var verblyf_prys = [];
var verblyf_aktiwiteite = [];
var verblyf_beskrywing = [];
var produk_naam = [];
var produk_prys = [];
var produk_besonderhede = [];
var produk_hoeveelheid = [];
var kategorie_produk = [];
var gebruikers_admin = [];
var besprekings_verblyf = [];
var besprekings_jag = [];
// =========================

// Stel objek op met skikkings.
// Die rede dat alles saam in 'n objek kom is:
// 	1. Eerstens, die maak tabel funksie kan 'n string gebruik om vir 'n spesifieke skikking te soek
// 	2. Tweedens, dit maak dit baie makliker om te lees en skryf na localStorage toe. Net een objek om elke keer te lees en skryf in plaas van al die skikkings hierbo
var skikkingDB = {
	jag_boksoort: jag_boksoort,
	jag_gewig: jag_gewig,
	jag_prys: jag_prys,
	jag_besonderhede: jag_besonderhede,
	jag_beskikbaarheid: jag_beskikbaarheid,
	verblyf_tipe: verblyf_tipe,
	verblyf_kapasiteit: verblyf_kapasiteit,
	verblyf_prys: verblyf_prys,
	verblyf_aktiwiteite: verblyf_aktiwiteite,
	verblyf_beskrywing: verblyf_beskrywing,
	produk_naam: produk_naam,
	produk_prys: produk_prys,
	produk_besonderhede: produk_besonderhede,
	produk_hoeveelheid: produk_hoeveelheid,
	kategorie_produk: kategorie_produk,
	gebruikers_admin: gebruikers_admin,
	besprekings_verblyf: besprekings_verblyf,
	besprekings_jag: besprekings_jag
};

// Hierdie objek wys die presiese datatipes van elke skikking, sodat ons later die met die regte datatipe kan stoor en die regte input tipes gebruik
var skikkingDatatipes = {
	jag_boksoort: "",
	jag_gewig: "",
	jag_prys: 0,
	jag_besonderhede: "",
	jag_beskikbaarheid: "",
	verblyf_tipe: "",
	verblyf_kapasiteit: 0,
	verblyf_prys: 0,
	verblyf_aktiwiteite: "",
	verblyf_beskrywing: "",
	produk_naam: "",
	produk_prys: 0,
	produk_besonderhede: "",
	produk_hoeveelheid: 0,
	kategorie_produk: ["", 0, ""],
	gebruikers_admin: ["", ""],
	besprekings_verblyf: ["", [0]],
	besprekings_jag: ["", [0]]
};

/* Funksies */
// =========================
/*
	Skryf objek na localStorage
	Het 'n parameter van db vir as ander objek gebruik wil word (Soos in die resetLocalStorageDBNaDefaults() funksie)
*/
function opdateerLocalStorageDB(db = skikkingDB) {
	localStorage.setItem("skikkingDB", JSON.stringify(db));
}

/*
	Lees vanaf localStorage. As niks gevind is nie los objek soos dit is
*/
function leesLocalStorageDB() {
	const stoorData = localStorage.getItem("skikkingDB");
	if (stoorData) {
		var tempskikkingDB = JSON.parse(stoorData);
	}

	var keys = Object.keys(skikkingDB);

	for(var i = 0; i < keys.length; i++) {
		var key = keys[i];

		if (Array.isArray(skikkingDB[key]) && Array.isArray(tempskikkingDB[key])) {
			skikkingDB[key].length = 0;
			skikkingDB[key].push(...tempskikkingDB[key]);
		}
	}
}

/*
	Kry die regte datatipe vir 'n spesifieke tabel. As die tabel nog 'n skikking in het gebruik indeks parameter om daarvoor te soek
*/
function kryTabelInputTipe(tabel_naam, indeks = -1) {
	var datatipe;
	if (indeks == -1) {
		datatipe = skikkingDatatipes[tabel_naam];
	} else {
		datatipe = skikkingDatatipes[tabel_naam][indeks];
	}
	switch (datatipe) {
		case "":
			return "text";
		break;
		case 0:
			return "number";
		break;
	}
}

/*
	Maak 'n nuwe kopie van die tabel skikking wat in die skikkingDatatipes gestoor is, omdat hierdie klaar die regte data bevat wat niks inhet nie.
	Voeg die kopie by die regte skikking in en opdateer die localStorage
*/
function voegTabelRyBy(tabel_naam) {
	skikkingDB[tabel_naam].push(structuredClone(skikkingDatatipes[tabel_naam]));
	opdateerLocalStorageDB();
}

/*
	Verwyder die ry van tabel skikking deur gebruik te maak van die splice() funksie en die ry se indeks as parameter
	Opdateer die localStorage daarna
*/
function veeTabelRyUit(tabel_naam, ry_indeks) {
	skikkingDB[tabel_naam].splice(ry_indeks, 1);
	opdateerLocalStorageDB();
}

/*
	Kry net die hoeveelheid rye van 'n spesifieke tabel se skikking
*/
function kryTabelHoeveelheidRye(tabel_naam) {
	return skikkingDB[tabel_naam].length;
}

/*
	Kry hoeveelheid rye vanaf die skikkingDatatipe objek af
*/
function keyTabelHoeveelheidSkikkingRye(tabel_naam) {
	return skikkingDatatipes[tabel_naam].length;
}

/*
	Opdateer 'n spesifieke tabel se ry se data. As die ry 'n skikking is, voeg 'n ekstra indeks met die skikkingIndeks parameter in
	Funksie opdateer die localStorage ook na opdatering van skikking
*/
function opdateerTabelRy(tabel_naam, ry_indeks, data, skikkingIndeks = -1) {
	if (kryTabelInputTipe(tabel_naam, skikkingIndeks) === "number") {
		data = parseInt(data, 10);
	}
	if (skikkingIndeks == -1) {
		skikkingDB[tabel_naam][ry_indeks] = data;
	} else {
		skikkingDB[tabel_naam][ry_indeks][skikkingIndeks] = data;
	}
	opdateerLocalStorageDB();
}

/*
	Stel alle skikkings na default waardes soos dit oorspronklik was.
*/
function resetLocalStorageDBNaDefaults() {
	var jag_boksoort = [
		"Impala",
		"Blesbok",
		"Springbok",
		"Kudu",
		"Nyala",
		"Gemsbok",
		"Hartebees",
		"Eland",
		"Waterbok"
	];

	var jag_gewig = [
		"25 - 30",
		"30 – 35",
		"20 – 25",
		"60 – 80",
		"40 – 50",
		"70 – 90",
		"50 – 60",
		"120 – 150",
		"70 – 85"
	];

	var jag_prys = [
		4500,
		5000,
		3500,
		12000,
		9000,
		15000,
		10000,
		20000,
		14000
	];

	var jag_besonderhede = [
		"Gewild vir beginners. Dis 'n volop en ligter jagervaring.",
		"Sterk en gesogte vleis, ideaal vir middelvlak jagters",
		"Klein en vinnig met uitstekende biltongvleis.",
		"Groot wild en mooi horings. Baie vleis.",
		"Eksklusief en gesog. Het 'n pragtige vel en goeie vleis.",
		"Groot en kragtig. Dis 'n uitstekende jagervaring en hoë vleisopbrengs.",
		"Sterk en vinnige bok. Hy's uitdagend en gewild onder ervare jagters.",
		"Die grootste boksoort. Bring enorme vleisopbrengs en indrukwekkende jagervaring.",
		"Bekend vir sappige vleis. Hy hou van waterige gebiede, uitdagend om te jag."
	];

	var jag_beskikbaarheid = [
		"Heeljaar",
		"Heeljaar",
		"Heeljaar",
		"Mei - September",
		"Heeljaar",
		"April - Augustus",
		"Mei – Oktober",
		"Junie – September",
		"Mei – September"
	];

	/* Verblyf Data */

	var verblyf_tipe = [
		"Bosveld Chalet",
		"Wildkamp Lodge",
		"Safari Tentkamp",
		"Rivierhuis",
		"Jagterskamp",
		"Leeuspoor Luukse Chalet"
	];

	var verblyf_kapasiteit = [
		4,
		6,
		2,
		8,
		10,
		2
	];

	var verblyf_prys = [
		1800,
		2800,
		1200,
		3500,
		4000,
		2800
	];

	var verblyf_aktiwiteite = [
		"Plaaswandeling, Kampvuur-ete",
		"Jagtoer, Leeus kyk, Plaas explore",
		"Veldrit, Sononderdrankie",
		"Bootvaart, Visvang, Plaas explore",
		"Jagtoer, Vleisbraai, Kampvuurstories",
		"Leeus kyk, Spa behandeling, Sononderdrankie"
	];

	var verblyf_beskrywing = [
		"Knus chalet met privaat badkamer, kombuis en uitsig oor die veld. Ideaal vir gesinne of klein groepe.",
		"Ruim lodge met oop leefarea, buitebraai en toegang tot die kampvuurkring. Perfek vir avontuurlustige groepe.",
		"Luukse tent met houtdek en uitsig oor die rivier. Romantiese opsie vir paartjies.",
		"Groot huis langs die rivier met kombuis, eetarea en veranda. Ideaal vir groot groepe of families.",
		"Tradisionele jagkamp met slaapsale, eetarea en vuurkring. Gesellig en vol karakter.",
		"Eksklusiewe chalet vir paartjies wat luuksheid en stilte soek."
	];

	/* Bestellings Data */

	var produk_naam = [
		"Biltong Pakket (1kg)", "Droëwors Pakket (1kg)", "Geskenkpakkette", "Plaas Dekor Item (Houtwerk)",
		"Jagmes (Handgemaak)", "Gegraveerde Jagmes",
		"Krokodilvel Beursie", "Krokodilvel Belt",
		"Volstruisleer Handsak", "Volstruisvere Dekor",
		"Slangevel Belt", "Slangevel Sleutelhanger",
		"Leeumotief Houtbeeldjie"
	];

	var produk_prys = [
		300, 300, 1000, 600,
		1200, 1500,
		2500, 1800,
		3000, 400,
		2200, 250,
		800
	];

	var produk_besonderhede = [
		"Vars wildsvleis; ideaal vir geskenke of persoonlike gebruik.", "Tradisionele plaasproduk; gewild vir kampeer en veldtoere.", "Kombinasie van biltong, droëwors en leeritem; perfek vir spesiale geleenthede.", "Handgemaakte houtbeeldjies of dekor; bring die veldhuis-atmosfeer tuis.",
		"Hoë kwaliteit staal; ideaal vir veldwerk en vleissny.", "Gepersonaliseerde mes met naam of datum; perfekte geskenk.",
		"Eksklusiewe leerproduk; stylvol en duursaam.", "Handgemaakte belt; unieke tekstuur en luukse afwerking.",
		"Luukse handsak van volstruisleer; uniek en stylvol.", "Versierings of geskenke; lig en elegant.",
		"Eksotiese leeritem; sterk en opvallend.", "Klein geskenkitem; eksklusief en uniek.",
		"Dekorbeeldjie van ’n leeu; simboliseer krag en veldkarakter."
	];

	var produk_hoeveelheid = [
		40, 35, 10, 20,
		25, 10,
		8, 15,
		6, 30,
		10, 50,
		18
	];

	var kategorie_produk = [
		["PlaasProdukte", 4, "🦌"],
		["Messe", 2, "🔪"],
		["Krokodil Produkte", 2, "🐊"],
		["Volstruis Produkte", 2, "🪶"],
		["Slang Produkte", 2, "🐍"],
		["Leeu Produkte", 1, "🦁"]
	];

	// Besprekings tabel is heeltemal herwerk om nie indekse as datums te gebruik nie, maar om eerder datums te gebruik en van daar af die kalender te bou
	var besprekings_verblyf = [
		[new Date(2025, 0, 10).toISOString(), [0, 2]],
		[new Date(2025, 0, 11).toISOString(), [1, 3, 5]],
		[new Date(2025, 0, 12).toISOString(), [0, 4]],

		[new Date(2025, 2, 14).toISOString(), [2, 5]],
		[new Date(2025, 2, 15).toISOString(), [0, 1, 4]],
		[new Date(2025, 2, 16).toISOString(), [3, 5]],

		[new Date(2025, 6, 25).toISOString(), [1, 2]],
		[new Date(2025, 6, 26).toISOString(), [0, 3, 4]],
		[new Date(2025, 6, 27).toISOString(), [2, 5]],

		[new Date(2025, 9, 3).toISOString(), [0, 1, 5]], 
		[new Date(2025, 9, 4).toISOString(), [2, 4]], 
		[new Date(2025, 9, 5).toISOString(), [3, 5]], 

		[new Date(2025, 11, 19).toISOString(), [0, 2, 4]], 
		[new Date(2025, 11, 20).toISOString(), [1, 3]], 
		[new Date(2025, 11, 21).toISOString(), [0, 5]], 

		[new Date(2026, 1, 13).toISOString(), [2, 3]],
		[new Date(2026, 1, 14).toISOString(), [0, 1, 4]],
		[new Date(2026, 1, 15).toISOString(), [5]],

		[new Date(2026, 3, 17).toISOString(), [0, 2, 5]],
		[new Date(2026, 3, 18).toISOString(), [1, 3, 4]],
		[new Date(2026, 3, 19).toISOString(), [0, 5]],

		[new Date(2026, 4, 9).toISOString(), [2, 4]],
		[new Date(2026, 4, 10).toISOString(), [0, 1, 4]],
		[new Date(2026, 4, 11).toISOString(), [0, 1, 4]],
		[new Date(2026, 4, 15).toISOString(), [3, 5]],
		[new Date(2026, 4, 16).toISOString(), [0, 2, 4]],
		[new Date(2026, 4, 17).toISOString(), [1, 5]]
	];

	var besprekings_jag = [
		[new Date(2025, 0, 10).toISOString(), [0]],
		[new Date(2025, 0, 11).toISOString(), [0]],
		[new Date(2025, 0, 12).toISOString(), [0]],

		[new Date(2025, 2, 14).toISOString(), [0]],
		[new Date(2025, 2, 15).toISOString(), [0]],
		[new Date(2025, 2, 16).toISOString(), [0]],

		[new Date(2025, 6, 25).toISOString(), [0]],
		[new Date(2025, 6, 26).toISOString(), [0]],
		[new Date(2025, 6, 27).toISOString(), [0]],

		[new Date(2025, 9, 3).toISOString(), [0]], 
		[new Date(2025, 9, 4).toISOString(), [0]], 
		[new Date(2025, 9, 5).toISOString(), [0]], 

		[new Date(2025, 11, 19).toISOString(), [0]], 
		[new Date(2025, 11, 20).toISOString(), [0]], 
		[new Date(2025, 11, 21).toISOString(), [0]], 

		[new Date(2026, 1, 13).toISOString(), [0]],
		[new Date(2026, 1, 14).toISOString(), [0]],
		[new Date(2026, 1, 15).toISOString(), [0]],

		[new Date(2026, 3, 17).toISOString(), [0]],
		[new Date(2026, 3, 18).toISOString(), [0]],
		[new Date(2026, 3, 19).toISOString(), [0]],

		[new Date(2026, 4, 9).toISOString(), [0]],
		[new Date(2026, 4, 10).toISOString(), [0]],
		[new Date(2026, 4, 11).toISOString(), [0]],
		[new Date(2026, 4, 15).toISOString(), [0]],
		[new Date(2026, 4, 16).toISOString(), [0]],
		[new Date(2026, 4, 17).toISOString(), [0]]
	];

	var gebruikers_admin = [
		["admin", "admin"],
		["Piet", "1234"]
	];

	// Stel objek op met default data, vir as localStorage nog nie opgestel is nie
	var skikkingDB = {
		jag_boksoort: jag_boksoort,
		jag_gewig: jag_gewig,
		jag_prys: jag_prys,
		jag_besonderhede: jag_besonderhede,
		jag_beskikbaarheid: jag_beskikbaarheid,
		verblyf_tipe: verblyf_tipe,
		verblyf_kapasiteit: verblyf_kapasiteit,
		verblyf_prys: verblyf_prys,
		verblyf_aktiwiteite: verblyf_aktiwiteite,
		verblyf_beskrywing: verblyf_beskrywing,
		produk_naam: produk_naam,
		produk_prys: produk_prys,
		produk_besonderhede: produk_besonderhede,
		produk_hoeveelheid: produk_hoeveelheid,
		kategorie_produk: kategorie_produk,
		gebruikers_admin: gebruikers_admin,
		besprekings_verblyf: besprekings_verblyf,
		besprekings_jag: besprekings_jag
	};

	opdateerLocalStorageDB(skikkingDB);
	leesLocalStorageDB();
}
// =========================

// Lees elke keer die localStorage sodat die bladsy opgedateer is met nuutste data
leesLocalStorageDB();