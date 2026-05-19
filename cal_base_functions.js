"use strict";

// Stel min eind datum na begin datum + 1
function stelDatumEindMin(begin, eindID) {
	var beginDatum = new Date(begin.value);
	
	var dag = beginDatum.getDate();
	beginDatum.setDate(dag);

	document.getElementById(eindID).min = beginDatum.toISOString().split('T')[0];
}

// Stel min datums na vandag se datum
function stelDatumMin() {
	var thisDay = new Date();
	var today = thisDay.toISOString().split('T')[0];
	document.getElementById("begin").min = today;
	document.getElementById("eind").min = today;
}

/* Function to generate the calendar table */
function createCalendar(calDate, besprekings_tabel_naam, tipe_skikking_naam) {
	createPrevNextButtons(calDate, besprekings_tabel_naam, tipe_skikking_naam);
	var calendarHTML = "<table>";
	calendarHTML += calCaption(calDate);
	calendarHTML += calWeekdayRow();
	calendarHTML += calDays(calDate, besprekings_tabel_naam, tipe_skikking_naam);
	calendarHTML += "</table>";
	document.getElementById("calendar").innerHTML = calendarHTML;
}

// Maak volgende en vorige knoppies
function createPrevNextButtons(calDate, besprekings_tabel_naam, tipe_skikking_naam) {
	var HTML = "\
	<button class='button' onclick='previousMonth(\"" + calDate + "\", \"" + besprekings_tabel_naam + "\", \"" + tipe_skikking_naam + "\")'>Vorige</button>\
	<button class='button' onclick='nextMonth(\"" + calDate + "\", \"" + besprekings_tabel_naam + "\", \"" + tipe_skikking_naam + "\")'>Volgende</button>\
	";

	document.getElementById("calendar_buttons").innerHTML = HTML;
}

// Hergenireer kalender maar met een maand aan
function nextMonth(calDate, besprekings_tabel_naam, tipe_skikking_naam) {
	calDate = new Date(calDate);
	calDate.setMonth(calDate.getMonth() + 1);
	createCalendar(calDate, besprekings_tabel_naam, tipe_skikking_naam);
}

// Hergenireer kalender maar met een maand terug
function previousMonth(calDate, besprekings_tabel_naam, tipe_skikking_naam) {
	calDate = new Date(calDate);
	calDate.setMonth(calDate.getMonth() - 1);
	createCalendar(calDate, besprekings_tabel_naam, tipe_skikking_naam);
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
function calDays(calDate, besprekings_tabel_naam, tipe_skikking_naam) {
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
		var index = skikkingDB[besprekings_tabel_naam].findIndex(ry => ry[0] === day.toISOString());
		if (index !== -1 && skikkingDB[besprekings_tabel_naam][index][1].length > 0) {
			for (var j = 0; j < skikkingDB[besprekings_tabel_naam][index][1].length; j++) {
				if (tipe_skikking_naam === null) {
					data += "<br /><div>Bespreking</div>";
				} else {
					data += "<br /><div>" + skikkingDB[tipe_skikking_naam][skikkingDB[besprekings_tabel_naam][index][1][j]] + " Bespreking</div>";
				}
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
function stelBespreking(beginDatum, eindDatum, besprekings_tabel_naam, tipe_skikking_naam, tipe_indeks) {
	var currentDatum = new Date(beginDatum);
	while (currentDatum <= eindDatum) {
		var index = skikkingDB[besprekings_tabel_naam].findIndex(ry => ry[0] === currentDatum.toISOString());
		if (index === -1) {
			skikkingDB[besprekings_tabel_naam].push([
				currentDatum.toISOString(),
				[tipe_indeks]
			]);
		} else {
			skikkingDB[besprekings_tabel_naam][index][1].push(tipe_indeks);
		}

		currentDatum.setDate(currentDatum.getDate() + 1);
	}

	opdateerLocalStorageDB();
	createCalendar(thisDay, besprekings_tabel_naam, tipe_skikking_naam);
}

// Kyk of bespreeking op een van die voorgestelde dae klaar gemaak is
function isDaeBespreek(beginDatum, eindDatum, besprekings_tabel_naam, tipe_indeks) {
	beginDatum.setHours(0, 0, 0, 0);
	eindDatum.setHours(0, 0, 0, 0);
	for (var i = 0; i < skikkingDB[besprekings_tabel_naam].length; i++) {
		var tempDatum = new Date(skikkingDB[besprekings_tabel_naam][i][0]);
		if ((tempDatum >= beginDatum && tempDatum <= eindDatum) && (skikkingDB[besprekings_tabel_naam][i][1].includes(tipe_indeks))) {
			return true;
		}
	}

	return false;
}

// Hardloop die funksie
stelDatumMin();