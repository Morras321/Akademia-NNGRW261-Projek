"use strict";

// Skikkings vir alle tabelle op alle, bladsye
// Hierdie data moet na 'n databasis skuif

/* Jag Data */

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

var produk_kategorie = [
	["PlaasProdukte", 4, "🦌"],
	["Messe", 2, "🔪"],
	["Krokodil Produkte", 2, "🐊"],
	["Volstruis Produkte", 2, "🪶"],
	["Slang Produkte", 2, "🐍"],
	["Leeu Produkte", 1, "🦁"]
];

/* Funksies */

// Vul jag tabel rye
function jagTableRows() {
	var jagHTML = "";

	for (var i = 0; i < jag_boksoort.length; i++) {
		jagHTML += "\
		<tr>\
		<th>" + jag_boksoort[i] + "</th>\
		<td>" + jag_gewig[i] + "</td>\
		<td>Vanaf R" + jag_prys[i] + "</td>\
		<td>" + jag_besonderhede[i] + "</td>\
		<td>" + jag_beskikbaarheid[i] + "</td>\
		</tr>\
		";
	}

	document.getElementById("jagRye").innerHTML = jagHTML;
}

// Vul verblyf tabel rye
function verblyfTableRows() {
	var verblyfHTML = "";

	for (var i = 0; i < verblyf_tipe.length; i++) {
		verblyfHTML += "\
		<tr>\
		<th>" + verblyf_tipe[i] + "</th>\
		<td>" + verblyf_kapasiteit[i] + "</td>\
		<td>Vanaf R" + verblyf_prys[i] + "</td>\
		<td>" + verblyf_aktiwiteite[i] + "</td>\
		<td>" + verblyf_beskrywing[i] + "</td>\
		</tr>\
		";
	}

	document.getElementById("verblyfRye").innerHTML = verblyfHTML;
}

// Vul produk tabel rye
function produkTableRows() {
	var produkHTML = "";

	var kategorie_teller = 0;
	var kategorie_hoeveelheid = 0;

	for (var i = 0; i < produk_naam.length; i++) {
		if (i >= kategorie_hoeveelheid) { // Kyk wanneer kategorie verander
			produkHTML += '\
			<tr>\
			<th colspan="4" class="subCategory">' + produk_kategorie[kategorie_teller][2] + produk_kategorie[kategorie_teller][0] + produk_kategorie[kategorie_teller][2] + '</th>\
			</tr>\
			';
			kategorie_hoeveelheid += produk_kategorie[kategorie_teller][1];
			kategorie_teller++;
		}
		produkHTML += "\
		<tr>\
		<th>" + produk_naam[i] + "</th>\
		<td>Vanaf R" + produk_prys[i] + "</td>\
		<td>" + produk_besonderhede[i] + "</td>\
		<td>" + produk_hoeveelheid[i] + "</td>\
		</tr>\
		";
	}

	document.getElementById("produkRye").innerHTML = produkHTML;
}