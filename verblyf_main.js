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

/* Function to generate the calendar table */
function createCalendar(calDate) {
	createPrevNextButtons(calDate);
	var calendarHTML = "<table>";
	calendarHTML += calCaption(calDate);
	calendarHTML += calWeekdayRow();
	calendarHTML += calDays(calDate);
	calendarHTML += "</table>";
	document.getElementById("calendar").innerHTML = calendarHTML;
}

// Maak volgende en vorige knoppies
function createPrevNextButtons(calDate) {
	var HTML = "\
	<button class='button' onclick='previousMonth(\"" + calDate + "\")'>Vorige</button>\
	<button class='button' onclick='nextMonth(\"" + calDate + "\")'>Volgende</button>\
	";

	document.getElementById("calendar_buttons").innerHTML = HTML;
}

// Hergenireer kalender maar met een maand aan
function nextMonth(calDate) {
	calDate = new Date(calDate);
	calDate.setMonth(calDate.getMonth() + 1);
	createCalendar(calDate);
}

// Hergenireer kalender maar met een maand terug
function previousMonth(calDate) {
	calDate = new Date(calDate);
	calDate.setMonth(calDate.getMonth() - 1);
	createCalendar(calDate);
}

/* Function to write the calendar caption */
function calCaption(calDate) {
	// monthName array contains the list of month names
	var monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

	// Determine the current month
	var thisMonth = calDate.getMonth();

	// Determine the current year
	var thisYear = calDate.getFullYear();

	// Write the caption
	return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {
	// Array of weekday abbreviations
	var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
	var rowHTML = "<colgroup><col id='anderKols' span='7'></colgroup><thead><tr>";

	// Loop through the dayName array
	for (var i = 0; i < dayName.length; i++) {
		rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
	}

	rowHTML += "</tr></thead>";
	return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {
	// Array of days in each month
	var dayCount = [31,28,31,30,31,30,31,31,30,31,30,31];

	// Extract the four digit year and month value
	var thisYear = calDate.getFullYear();
	var thisMonth = calDate.getMonth();

	// Revise the days in February for leap years
	if (thisYear % 4 === 0) {
		if ((thisYear % 100 != 0) || (thisYear % 400 === 0)) {
			dayCount[1] = 29;
		}
	}

	// Return the number of days for the current month
	return dayCount[thisMonth];
}

function lastDayInMonth(year, month) {
	// Array of days in each month
	var dayCount = [31,28,31,30,31,30,31,31,30,31,30,31];

	// Revise the days in February for leap years
	if (year % 4 === 0) {
		if ((year % 100 != 0) || (year % 400 === 0)) {
			dayCount[1] = 29;
		}
	}

	// Return the number of days for the current month
	return dayCount[month];
}

/* Function to write table rows for each day of the month */
function calDays(calDate) {
	var year = calDate.getFullYear();
	var month = calDate.getMonth();

	// Determine the starting day of the month
	var day = new Date(year, month, 1);
	var weekDay = day.getDay();

	// Write blank cells preceding the starting day
	var htmlCode = "<tbody><tr>";
	for (var i = 0; i < weekDay; i++) {
		htmlCode += "<td class='calendar_none'></td>";
	}

	// Write cells for each day of the month
	var totalDays = daysInMonth(calDate);
	var highlightDay = new Date();
	for (var i = 1; i <= totalDays; i++) {
		day.setDate(i);
		weekDay = day.getDay();
		var data = "";
		var index = besprekings_verblyf.findIndex(ry => ry[0] === day.toISOString());
		if (index !== -1 && besprekings_verblyf[index][1].length > 0) {
			for (var j = 0; j < besprekings_verblyf[index][1].length; j++) {
				data += "<br /><div>" + verblyf_tipe[besprekings_verblyf[index][1][j]] + " Bespreking</div>";
			}
		}
		if (weekDay === 0) htmlCode += "<tr>";
		if (i === highlightDay.getDate() && month === highlightDay.getMonth() && year === highlightDay.getFullYear()) {
			htmlCode += "<td class='calendar_dates calendar_today'>" + i + data + "</td>";
		} else {
			htmlCode += "<td class='calendar_dates'>" + i + data + "</td>";
		}
		if (weekDay === 6) htmlCode += "</tr>";
	}
	htmlCode += "</tbody>";

	return htmlCode;
}

// As bespreking gemaak is opdateer kalender. Kan oor verskeie maande bespreek
function stelBespreking(beginDatum, eindDatum) {
	var verblyf_tipe_indeks = parseInt(document.getElementById("verblyfsoorte").value, 10);

	var currentDatum = new Date(beginDatum);
	while (currentDatum <= eindDatum) {
		var index = besprekings_verblyf.findIndex(ry => ry[0] === currentDatum.toISOString());
		if (index === -1) {
			besprekings_verblyf.push([
				currentDatum.toISOString(),
				[verblyf_tipe_indeks]
			]);
		} else {
			besprekings_verblyf[index][1].push(verblyf_tipe_indeks);
		}

		currentDatum.setDate(currentDatum.getDate() + 1);
	}

	opdateerLocalStorageDB();
	createCalendar(thisDay);
}

// Kyk of bespreeking op een van die voorgestelde dae klaar gemaak is
function isDaeBespreek(beginDatum, eindDatum) {
	var verblyf_tipe_indeks = parseInt(document.getElementById("verblyfsoorte").value, 10);

	beginDatum.setHours(0, 0, 0, 0);
	eindDatum.setHours(0, 0, 0, 0);
	for (var i = 0; i < besprekings_verblyf.length; i++) {
		var tempDatum = new Date(besprekings_verblyf[i][0]);
		if ((tempDatum >= beginDatum && tempDatum <= eindDatum) && (besprekings_verblyf[i][1].includes(verblyf_tipe_indeks))) {
			return true;
		}
	}

	return false;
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

		if (isDaeBespreek(beginDatum, eindDatum)) {
			alert("Datums is klaar bepreek!");
			return false;
		}

		if (this.checkValidity()) {
			stelBespreking(beginDatum, eindDatum);
			vertoonDankieAlert();
		}

		return false;
	};
};

var thisDay = new Date();

createCalendar(thisDay);
checkFormSubmit()
document.getElementById("verblyfTabel").innerHTML = maakTabel("verblyf", false, ["Verblyf Tipe", "Kapasiteit", "Prys per Nag (ZAR)", "Aktiwiteite Ingesluit", "Beskrywing"], ["", "", "Vanaf R"]);
populateVerblyfSoorte();
stelKorrekteGasteMax(0);