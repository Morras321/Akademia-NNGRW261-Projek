"use strict";

// Stel min eind datum na begin datum + 1
function stelDatumEindMin(begin, eindID) {
	var beginDatum = new Date(begin.value);
	
	var dag = beginDatum.getDate();
	beginDatum.setDate(dag + 1);

	document.getElementById(eindID).min = beginDatum.toISOString().split('T')[0];
}

// Stel min datums na vandag se datum
function stelDatumMin() {
	var thisDay = new Date();
	var today = thisDay.toISOString().split('T')[0];
	document.getElementById("begin").min = today;
	document.getElementById("eind").min = today;
}

// Hardloop die funksie
stelDatumMin();