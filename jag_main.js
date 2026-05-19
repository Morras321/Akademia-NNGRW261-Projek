"use strict";

// Vul select met boksoorte van tabel
function populateBokSoorte() {
	var jagHTML = "";

	for (var i = 0; i < jag_boksoort.length; i++) {
		jagHTML += '\
		<option value="' + i + '">' + jag_boksoort[i] + '</option>\
		';
	}

	document.getElementById("boksoorte").innerHTML = jagHTML;
}

// Vertoon dankie alert met naam in form
function vertoonDankieAlert() {
	var naam = document.getElementById("naam").value;
	alert("Dankie vir jou bespreking " + naam + "!");
}

// Hanteer form submit
function checkFormSubmit() {
	document.forms[0].onsubmit = function() {
		var beginDatum = new Date(document.getElementById("begin").value);
		var eindDatum = new Date(document.getElementById("eind").value);
		var tipe_indeks = 0;

		if (isDaeBespreek(beginDatum, eindDatum, "besprekings_jag", tipe_indeks)) {
			alert("Datums is klaar bepreek!");
			return false;
		}

		if (this.checkValidity()) {
			stelBespreking(beginDatum, eindDatum, "besprekings_jag", null, tipe_indeks);
			vertoonDankieAlert();
		}

		return false;
	};
};

var thisDay = new Date();

createCalendar(thisDay, "besprekings_jag", null);
checkFormSubmit()
document.getElementById("jagTabel").innerHTML = maakTabel("jag", false, ["Boksoort", "Gem. Vleisopbrengs (kg)", "Prysreeks (ZAR)", "Besonderhede", "Seisoen Beskikbaarheid"], ["", "", "Vanaf R"]);
populateBokSoorte();