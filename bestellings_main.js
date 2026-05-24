"use strict";

// Verfris Produkte Tabel en Form Data
function stelBladsyDefaults() {
	document.getElementById("produkTabel").innerHTML = maakTabel("produk", false, ["Produk", "Prys (ZAR)", "Gebruik / Besonderhede", "Hoeveelheid Oor"], ["", "Vanaf R"]);
	populateProdukKeuse();
	stelKorrekteHoeveelheid(0);
}

// Gaan trek produkte van skikking en vul select met options
function populateProdukKeuse() {
	var produkHTML = "";

	var kategorie_teller = 0;
	var kategorie_hoeveelheid = 0;

	for (var i = 0; i < produk_naam.length; i++) { // Gaan deur elke produk
		if (i >= kategorie_hoeveelheid) { // Om emoji vir kategorie by te sit
			kategorie_hoeveelheid += kategorie_produk[kategorie_teller][1];
			kategorie_teller++;
		}
		produkHTML += '\
		<option value="' + i + '">' + kategorie_produk[kategorie_teller - 1][2] + produk_naam[i] + '</option>\
		';
	}

	document.getElementById("produksoorte").innerHTML = produkHTML;
}

// Stel max na regte hoeveelheid oor
function stelKorrekteHoeveelheid(produk_nommer) {
	document.getElementById("items").max = produk_hoeveelheid[produk_nommer];
}

// Trek hoeveelheid af van produk hoeveelheid
function opdateerProdukHoeveelheid(produk_nommer, hoeveelheid) {
	produk_hoeveelheid[produk_nommer] -= hoeveelheid;
	opdateerLocalStorageDB();
	document.getElementById("produkTabel").innerHTML = maakTabel("produk", false, ["Produk", "Prys (ZAR)", "Gebruik / Besonderhede", "Hoeveelheid Oor"], ["", "Vanaf R"]);
}

// Vertoon 'n dankie alert met naam wat ingevoer was
function vertoonDankieAlert() {
	var naam = document.getElementById("naam").value;
	alert("Dankie vir jou bestelling " + naam + "!");
}

// Kry resultate van soektog en vertoon tabel van resultate
function soektogResultateForm(produkNaam, produkPrys, produkHoeveelheid) {
	// Default vir as niks gevind word nie
	var soekHTML = "<div class='error'>Geen Produkte gevind nie</div>";
	// Skikking vir indekse wat gevind is
	var matchIndekse = [];

	if (typeof produkNaam !== 'undefined') {
		// Ou soek algoritme (Kon nie deur duplikate soek nie)
			// Filter name met soektog naam waar altwee na klein letters gevat is en waar naam die soektog naam erens in bevat
			//var matches = produk_naam.filter(naam => naam.toLowerCase().includes(produkNaam.toLowerCase()));
			// Kry indekse van matches
			//matchIndekse = matches.map(filter => produk_naam.indexOf(filter));

		// Nuwe soek algoritme (Kan deur duplikate soek)
		produk_naam.forEach((naam, indeks) => { // Gaan deur elke item in produk_naam
			if (naam.toLowerCase().includes(produkNaam.toLowerCase())) { // As soek naam in produk naam is, push indeks na matchIndekse
				matchIndekse.push(indeks);
			}
		});
	} else if (typeof produkPrys !== 'undefined') { // Fix issue van as daar meer as een produkte is wat dieselfde prys het wys hy net eerste produk twee keer
		// Ou soek algoritme (Kon nie deur duplikate soek nie)
			//var matches = produk_prys.filter(prys => prys >= produkPrys);
			//matchIndekse = matches.map(filter => produk_prys.indexOf(filter));

		// Nuwe soek algoritme (Kan deur duplikate soek)
		produk_prys.forEach((prys, indeks) => { // Gaan deur elke item in produk_prys
			if (prys >= produkPrys) { // As prys groter of gelyk aan produk prys is, push indeks na matchIndekse
				matchIndekse.push(indeks);
			}
		});
	} else if (typeof produkHoeveelheid !== 'undefined') {
		// Ou soek algoritme (Kon nie deur duplikate soek nie)
			//var matches = produk_hoeveelheid.filter(hoeveelheid => hoeveelheid >= produkHoeveelheid);
			//matchIndekse = matches.map(filter => produk_hoeveelheid.indexOf(filter));

		// Nuwe soek algoritme (Kan deur duplikate soek)
		produk_hoeveelheid.forEach((hoeveelheid, indeks) => { // Gaan deur elke item in produk_hoeveelheid
			if (hoeveelheid >= produkHoeveelheid) { // As hoeveelheid groter of gelyk aan produk hoeveelheid is, push indeks na matchIndekse
				matchIndekse.push(indeks)
			}
		});
	}
	
	// As enigeiets gevind is wys tabelm et resultate
	if (matchIndekse.length > 0) {
		soekHTML = '\
		<table>\
		<caption>Resultate</caption>\
		<colgroup>\
		<col id="eersteKol" />\
		<col id="anderKols" span="3" />\
		</colgroup>\
		<thead>\
		<tr>\
		<th rowspan="2">Produk</th>\
		<th rowspan="2">Prys (ZAR)</th>\
		<th rowspan="2">Gebruik / Besonderhede</th>\
		<th rowspan="2">Hoeveelheid Oor</th>\
		</tr>\
		</thead>\
		<tbody>\
		';

		for (var i = 0; i < matchIndekse.length; i++) {
			soekHTML += "\
			<tr>\
			<th>" + produk_naam[matchIndekse[i]] + "</th>\
			<td>Vanaf R" + produk_prys[matchIndekse[i]] + "</td>\
			<td>" + produk_besonderhede[matchIndekse[i]] + "</td>\
			<td>" + produk_hoeveelheid[matchIndekse[i]] + "</td>\
			</tr>\
			";
		}

		soekHTML += "\
		</tbody>\
		</table>\
		";
	}

	document.getElementById("resultate").innerHTML = soekHTML;
}

// Wat resultate weg en sit alle inputs weer aan
function kanselleerSoektog() {
	document.getElementById("resultate").innerHTML = "";
	turnOnInput();
}

// Sit tipe input aan. As tipe nie gegee is nie sit alle inputs aan
function turnOnInput(type = "") {
	var naamInput = document.getElementById("produknaam");
	var prysInput = document.getElementById("produkprys");
	var hoeveelheidInput = document.getElementById("produkhoeveelheid");

	// Sit alle inputs nie disabled nie
	function enableAll() {
		naamInput.disabled = false;
		prysInput.disabled = false;
		hoeveelheidInput.disabled = false;
	}

	switch (type) {
		case "naam":
			if (naamInput.value != "") {
				naamInput.disabled = false;
				prysInput.disabled = true;
				hoeveelheidInput.disabled = true;
				prysInput.value = "";
				hoeveelheidInput.value = "";
			} else {
				enableAll();
			}
		break;
		case "prys":
			if (prysInput.value != "") {
				naamInput.disabled = true;
				prysInput.disabled = false;
				hoeveelheidInput.disabled = true;
				naamInput.value = "";
				hoeveelheidInput.value = "";
			} else {
				enableAll();
			}
		break;
		case "hoeveelheid":
			if (hoeveelheidInput.value != "") {
				naamInput.disabled = true;
				prysInput.disabled = true;
				hoeveelheidInput.disabled = false;
				prysInput.value = "";
				prysInput.value = "";
			} else {
				enableAll();
			}
		break;
		default:
			enableAll();
		break;
	}
}

// Voeg 'n nuwe bestelling by die sessionStorage mandjie
function plaasBestellingInMandjie(produk_nommer, hoeveelheid) {
	var mandjie = JSON.parse(sessionStorage.getItem('mandjie')) || [];
	mandjie.push([produk_naam[produk_nommer], hoeveelheid]);
	sessionStorage.setItem('mandjie', JSON.stringify(mandjie));
}

// Gaan kry mandjie geskiedenis van sessionStorage variable af en maak tabel om inligting te wys
function maakMandjie() {
	var tabelHTML = '\
	<table>\
		<caption>Mandjie</caption>\
		<colgroup>\
			<col id="eersteKol" />\
			<col id="anderKols" span="1" />\
		</colgroup>\
		<thead>\
			<tr>\
				<th>Produk</th>\
				<th>Hoeveelheid</th>\
			</tr>\
		</thead>\
		<tbody>\
	';

	var mandjie = JSON.parse(sessionStorage.getItem('mandjie')) || [];

	if (mandjie.length > 0) {
		for (var i = 0; i < mandjie.length; i++) {
			tabelHTML += '\
			<tr>\
				<th>' + mandjie[i][0] + '</th>\
				<td>' + mandjie[i][1] + '</td>\
			</tr>\
			';
		}
	} else {
		tabelHTML += '\
		<tr>\
			<th colspan="2" class="error">Geen Produkte in mandjie nie</th>\
		</tr>\
		';
	}

	tabelHTML += '\
		</tbody>\
	</table>\
	';

	// Sit betaal knoppie by as mandjie iets in het
	if (mandjie.length > 0) {
		tabelHTML += '\
		<div class="vormKnoppies"><input class="button" type="submit" value="Betaal Nou"></div>\
		';
	}

	document.getElementById("produkMandjie").innerHTML = tabelHTML;
}

// Hanteer form submits
function checkFormSubmit() {
	console.log(document.forms.length);
	// Wys soek resultate
	document.forms[0].onsubmit = function() {
		if (this.checkValidity()) {
			var produkNaam = document.getElementById("produknaam").value || undefined;
			var produkPrys = document.getElementById("produkprys").value || undefined;
			var produkHoeveelheid = document.getElementById("produkhoeveelheid").value || undefined;
			soektogResultateForm(produkNaam, produkPrys, produkHoeveelheid);
		}

		return false;
	}

	// Opdateer tabel
	document.forms[1].onsubmit = function() {
		if (this.checkValidity()) {
			var produk_nommer = document.getElementById("produksoorte").value;
			var hoeveelheid = document.getElementById("items").value;
			opdateerProdukHoeveelheid(produk_nommer, hoeveelheid);
			kanselleerSoektog();
			stelKorrekteHoeveelheid(produk_nommer);
			plaasBestellingInMandjie(produk_nommer, hoeveelheid);
			maakMandjie();
			vertoonDankieAlert();
		}

		return false;
	};
};

maakMandjie();
checkFormSubmit();
stelBladsyDefaults();