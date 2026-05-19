"use strict";

/*
	Opdateer die welkom boodskap boaan die admin bladsy met 'n welkom boodskap wat die gebruiker se naam vertoon
*/
function opdateerWelkomBoodskap() {
	var naam = sessionStorage.getItem("gebruiker");
	if (naam != "null") { // Compare met string weergawe van "null" implaas van normale null, is omdat wanneer mens sessionStorage.getItem() na 'n variable stoor word dit as 'n string gestoor
		document.getElementById("gebruikerWelkom").innerHTML += " " + naam;
	}
}

/*
	Verfris alle tabelle op die bladsy deur op die tabelle te hergenereer
*/
function refreshTabelle() {
	document.getElementById("jag").innerHTML = maakTabel("jag", true);
	document.getElementById("verblyf").innerHTML = maakTabel("verblyf", true);
	document.getElementById("produk").innerHTML = maakTabel("produk", true);
	document.getElementById("kategorie").innerHTML = maakTabel("kategorie", true, ["Kategorie Naam", "Hoeveelheid Produkte", "Kategorie Emoji"]);
	document.getElementById("besprekings_verblyf").innerHTML = maakBesprekingsEditTabel("verblyf", "verblyf_tipe", ["Datum", "Verblyf Tipes"]);
	document.getElementById("besprekings_jag").innerHTML = maakBesprekingsEditTabel("jag", null, ["Datum", "Bespreek"]);
	document.getElementById("gebruikers").innerHTML = maakTabel("gebruikers", true, ["Gebruikers Naam", "Wagwoord"]);
	stelKorrekteMinimum();
}

/*
	Hierdie funksie is bedoel vir as 'n gebruiker toegang kry to die admin bladsy sonder dat hulle ingeteken het

	Steek alle forms op die bladsy weg deur hulle 'n css klas te gee wat display: none; bevat
*/
function steekFormsWeg() {
	document.getElementById("jag").parentElement.classList.add("geen-display");
	document.getElementById("verblyf").parentElement.classList.add("geen-display");
	document.getElementById("produk").parentElement.classList.add("geen-display");
	document.getElementById("kategorie").parentElement.classList.add("geen-display");
	document.getElementById("besprekings_verblyf").parentElement.classList.add("geen-display");
	document.getElementById("besprekings_jag").parentElement.classList.add("geen-display");
	document.getElementById("gebruikers").parentElement.classList.add("geen-display");
	document.getElementById("resetForm").parentElement.classList.add("geen-display");
}

/*
	Hierdie funksie is bedoel vir die kategorie tabelle

	Stel minimum van die hoeveelheid na 1, omdat 'n hoeveelheid van 0 probleme gee
*/
function stelKorrekteMinimum() {
	for(var i = 0; i < kategorie_produk.length; i++) {
		var element = document.getElementById("kategorie_" + i + "_0_1");
		element.min = 1;
		if (element.value == 0) {
			element.value = 1;
		}
	}
}

// Hanteer form submits
function checkFormSubmit() {
	// 'n Lys van die name van elke form, in orde soos op die admin bladsy
	var forms = [
		"jag",
		"verblyf",
		"produk",
		"kategorie",
		"besprekings_verblyf",
		"besprekings_jag",
		"gebruikers"
	];

	// Gaan deur elke form
	for(var form = 0; form < document.forms.length; form++) {
		document.forms[form].onsubmit = function(event) {
			var pressed_button = event.submitter; // Kry knoppie wat die form submit het
			var index = Array.from(document.forms).indexOf(event.currentTarget); // Kry die index van die form. Word gebruik met die forms skikking hierbo

			var keys = Object.keys(skikkingDB);
			keys = keys.filter(key => key.startsWith(forms[index])); // Filter localStorage skikkings na die form

			// Kry die operation van die knoppie wat submit het
			switch (pressed_button.value) {
				case "Vee Uit":
					// As dit die "Vee Uit" knoppie was, kry die index van daardie ry deur om die id daarvan te strip na die regte nommer. Dan roep die veeTabelRyUit() funksie.
					if (keys[0].startsWith("besprekings_")) {
						var index = pressed_button.id.replace(new RegExp('^' + keys[0] + '_\\s*'), '');
					} else {
						var index = pressed_button.id.replace(new RegExp('^' + keys[0].split('_')[0] + '_\\s*'), '');
					}
					for(var i = 0; i < keys.length; i++) {
						veeTabelRyUit(keys[i], parseInt(index, 10));
					}
				break;
				case "Opdateer Tabel":
					// As dit die "Opdateer Tabel" knoppie was, gaan deur elke input in die tabel deur gebruik te maak van die id's wat volgens hulle indeks in die skikking benoem is en roep die opdateerTabelRy() funksie 
					var tabel = keys[0].split('_')[0];
					for(var i = 0; i < keys.length; i++) {
						for(var j = 0; j < kryTabelHoeveelheidRye(keys[i]); j++) {
							var element = document.getElementById(tabel + '_' + j + '_' + i);
							if (element) {
								opdateerTabelRy(keys[i], j, element.value);
							} else {
								for(var k = 0; k < keyTabelHoeveelheidSkikkingRye(keys[i]); k++) {
									element = document.getElementById(tabel + '_' + j + '_' + i + '_' + k);
									if (element) {
										opdateerTabelRy(keys[i], j, element.value, k);
									}
								}
							}
						}
					}
				break;
				case "Voeg By":
					// As dit die "Voeg By" knoppie was, roep net die voegTabelRyBy() funksie vir elke skikking van daardie tabel
					for(var i = 0; i < keys.length; i++) {
						voegTabelRyBy(keys[i]);
					}
				break;
				case "Reset na defaults":
					// As dit die "Reset na defaults" knoppie was, roep die resetLocalStorageDBNaDefaults() funksie.
					resetLocalStorageDBNaDefaults();
				break;
			}

			refreshTabelle(); // Verfris die tabelle

			return false; // Return false sodat die form nie die default action uitvoer nie
		}
	}
};

checkFormSubmit();

// Kyk of gebruiker ingeteken is en as nie, vertoon 'n 403 Fout Boodskap, wat beteken die gebruiker het nie toegang na die bladsy nie
if (isIngeteken()) {
	refreshTabelle();
} else {
	document.getElementById("fout_boodskap").classList.remove("geen-display");
	steekFormsWeg();
}

opdateerWelkomBoodskap();