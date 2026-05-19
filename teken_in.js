"use strict";

// Hanteer form submits
function checkFormSubmit() {
	document.forms[0].onsubmit = function() {
		if (this.checkValidity()) {
			var gebruiker = document.getElementById("gebruikernaam").value;
			var wagwoord = document.getElementById("wagwoord").value;
			tekenIn(gebruiker, wagwoord); // Roep tekenIn() funksie met ingevoerde data van form
		}

		return false;
	};
};

checkFormSubmit();