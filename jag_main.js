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

document.getElementById("jagTabel").innerHTML = maakTabel("jag", false, ["Boksoort", "Gem. Vleisopbrengs (kg)", "Prysreeks (ZAR)", "Besonderhede", "Seisoen Beskikbaarheid"], ["", "", "Vanaf R"]);
populateBokSoorte();