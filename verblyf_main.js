"use strict";

// Vul select met options van verblyf tabel
function populateVerblyfSoorte() {
	var verblyfHTML = "";

	for (var i = 0; i < verblyf_tipe.length; i++) {
		verblyfHTML += '\
		<option value="' + i + '">' + verblyf_tipe[i] + '</option>\
		';
	}

	document.getElementById("verblyfsoorte").innerHTML = verblyfHTML;
}

// Stel max vanaf verblyd tabel
function stelKorrekteGasteMax(verblyf_nommer) {
	document.getElementById("gaste").max = verblyf_kapasiteit[verblyf_nommer];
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
		var verblyf_tipe_indeks = parseInt(document.getElementById("verblyfsoorte").value, 10);

		if (isDaeBespreek(beginDatum, eindDatum, "besprekings_verblyf", verblyf_tipe_indeks)) {
			alert("Datums is klaar bepreek!");
			return false;
		}

		if (this.checkValidity()) {
			stelBespreking(beginDatum, eindDatum, "besprekings_verblyf", "verblyf_tipe", verblyf_tipe_indeks);
			vertoonDankieAlert();
		}

		return false;
	};
};

var thisDay = new Date();

createCalendar(thisDay, "besprekings_verblyf", "verblyf_tipe");
checkFormSubmit()
document.getElementById("verblyfTabel").innerHTML = maakTabel("verblyf", false, ["Verblyf Tipe", "Kapasiteit", "Prys per Nag (ZAR)", "Aktiwiteite Ingesluit", "Beskrywing"], ["", "", "Vanaf R"]);
populateVerblyfSoorte();
stelKorrekteGasteMax(0);