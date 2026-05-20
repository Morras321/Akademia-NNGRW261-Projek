"use strict";

/*
	Kyk of gebruiker ingeteken is
	Kyk of sessionStorage boolean variable waar is
*/
function isIngeteken() {
	return sessionStorage.getItem('ingeteken') === 'true';
}

/*
	Funksie wat gebruik word om alle nodige variables te stel om in te teken
	Gebruik sessionStorage variable wat data hou vir 'n "Session", wat beteken die data word gehou vir solank as wat die browser oop bly. Die bladsy kan toegemaak en weer oopgemaak word en die data sal steeds daar wees

	Kyk ook of daar ten minste een gebruiker gerigestreer is. As daar nie is nie maak die funksie 'n nuwe gebruiker met die naam admin en wagwoord admin.
	Daarna kyk of naam en wagwoord by een van die gebruikers in die databasis pas. Ek is bewus dat hierdie geen sekuriteit bied nie, maar die gebruiker funksie is bedoel om net 'n demonstrasie te wees en nie 'n regte webtuiste met sekuriteit nie.
	As of naam of wagwoord nie reg is nie, gee fout boodskap
	As regte naam en wagwoord ingevul opdateer die nav met nuwe admin bladsy en teken uit knoppie, daarna stuur gebruiker na admin bladsy
*/
function tekenIn(gebruiker, wagwoord) {
	if (gebruikers_admin.length == 0) {
		gebruikers_admin.push(["admin", "admin"]);
		opdateerLocalStorageDB();
	}
	var index = gebruikers_admin.findIndex(item => item[0] === gebruiker);
	if (index != -1) {
		if (gebruikers_admin[index][1] === wagwoord) {
			sessionStorage.setItem("ingeteken", true);
			sessionStorage.setItem("gebruiker", gebruiker);
			setNavItems();
			window.location.href = "admin.html";
		} else {
			alert("Verkeerde wagwoord!");
		}
	} else {
		alert("Gebruiker bestaan nie!");
	}
}

/*
	Stel sessionStorage variables na uitgeteken fase en opdateer nav om admin bladsy weg te vat en teken uit knoppie na teken in bladsy te verander
*/
function tekenUit() {
	sessionStorage.setItem("ingeteken", false);
	sessionStorage.setItem("gebruiker", null);
	setNavItems();
}

/*
	Stel korrekte nav items volgens inteken status
*/
function setNavItems() {
	if (isIngeteken()) {
		document.getElementById("Navigasie").innerHTML += '\
			<li><a href="admin.html">Admin</a></li>\
			<li><a href="index.html" onclick="tekenUit()">Teken Uit</a></li>\
		';
	} else {
		document.getElementById("Navigasie").innerHTML += '\
			<li><a href="teken_in.html">Teken In</a></li>\
		';
	}
}

/*
	Hierdie funksie word gebruik om enige eenvoudige tabel te genereer, gebaseer op die localStorage variables
	Tabelle wat hierdie funksie ondersteun:
		- jag
		- verblyf
		- produk
		- gebruikers
	Die rede dat hierdie funksie net hierdie tabelle ondersteun is omdat hierdie tabelle se data oor verskeie skikkings versprei is. As ek 'n regte databasis gebruik het sou die funksie veel eenvoudiger wees en sal ook enige tabel kan ondersteun

	Die manier om hierdie funksie te gebruik is soos volg:
	- Stel die tabel_naam parameter met een van die tabelle hierbo
	- Stel die editable parameter om dit of net 'n normale tabel te maak, of 'n tabel wat inputs het (Word gebruik vir die admin bladsy)
	- Stel die custom_cols skikking met 'n lys van strings om die kolomme se titel custom name te gee, anders sal die funksie probeer om die name vir elke kolom te gee
	- Stel die custom_row_prefix parameter om 'n prefix vir al die rye in 'n kolom te gee (Soos vir geld data wat 'n R vooraan kort)
*/
function maakTabel(tabel_naam, editable = false, custom_cols = [], custom_row_prefix = []) {
	var tabelHTML = '\
	<table>\
		<caption>' + tabel_naam + '</caption>\
		<colgroup>\
			<col id="eersteKol" />\
			<col id="anderKols" span="3" />\
		</colgroup>\
		<thead>\
			<tr>\
	';
	var keys = Object.keys(skikkingDB); // Kry skikking name van tabelle
	var kategorie = keys.filter(key => key === "kategorie_" + tabel_naam); // Kyk of daar 'n kategorie skikking vir die tabel is
	keys = keys.filter(key => key.startsWith(tabel_naam)); // Kry skikking name vir die tabel

	// Voeg custom kolom name in, anders kry tweede deel van skikking naam vir elke kolom se Titel
	if (custom_cols.length > 0) {
		for (var i = 0; i < custom_cols.length; i++) {
			tabelHTML += '<th>' + custom_cols[i] + '</th>';
		}
	} else {
		let regex = new RegExp("^" + tabel_naam + "_" + "\\s*", "i");
		for (var i = 0; i < keys.length; i++) {
			var titel = keys[i].replace(regex, "");
			tabelHTML += '<th>' + titel.charAt(0).toUpperCase() + titel.slice(1) + '</th>';
		}
	}

	if (editable) {
		tabelHTML += '<th>Delete</th>';
	}

	tabelHTML += '\
			</tr>\
		</thead>\
		<tbody>\
	';

	var kategorie_teller = 0;
	if (kategorie.length > 0) {
		var kategorie_hoeveelheid = 0;
	} else {
		var kategorie_hoeveelheid = null;
	}

	var colspan = (custom_cols.length ? custom_cols.length : keys.length) + (editable ? 1 : 0);
	if (skikkingDB[keys[0]].length > 0) {
		for (var row = 0; row < skikkingDB[keys[0]].length; row++) {
			// Voeg kategoriee by as daar is
			if (kategorie_hoeveelheid !== null && row >= kategorie_hoeveelheid) {
				if (skikkingDB[kategorie[0]][kategorie_teller]) {
					if (skikkingDB[kategorie[0]][kategorie_teller][1] != 0) {
						tabelHTML += '\
						<tr>\
						<th colspan="' + colspan + '" class="subCategory">' + skikkingDB[kategorie[0]][kategorie_teller][2] + skikkingDB[kategorie[0]][kategorie_teller][0] + skikkingDB[kategorie[0]][kategorie_teller][2] + '</th>\
						</tr>\
						';
						kategorie_hoeveelheid += skikkingDB[kategorie[0]][kategorie_teller][1];
					}
					kategorie_teller++;
				} else {
					tabelHTML += '\
					<tr>\
					<th colspan="' + colspan + '" class="subCategory">Ongekategorieseerde Produkte</th>\
					</tr>\
					';
					kategorie_hoeveelheid = null;
				}
			}
			// Kry data van skikkings en vul die tabel daarmee
			tabelHTML += '<tr>';
			for (var col = 0; col < keys.length; col++) {
				if (Array.isArray(skikkingDB[keys[col]][row])) {
					for (var k = 0; k < skikkingDB[keys[col]][row].length; k++) {
						tabelHTML += '<td>';
						if (editable) {
							var type = kryTabelInputTipe(keys[col], k);
							tabelHTML += '<input id="' + tabel_naam + '_' + row + '_' + col + '_' + k + '" value="' + skikkingDB[keys[col]][row][k] + '" type="' + type + '">';
						} else {
							tabelHTML += (custom_row_prefix[col] ? custom_row_prefix[col] : "") + skikkingDB[keys[col]][row][k];
						}
						tabelHTML += '</td>';
					}
				} else {
					tabelHTML += '<td>';
					if (editable) {
						var type = kryTabelInputTipe(keys[col]);
						tabelHTML += '<input id="' + tabel_naam + '_' + row + '_' + col + '" value="' + skikkingDB[keys[col]][row] + '" type="' + type + '">';
					} else {
						tabelHTML += (custom_row_prefix[col] ? custom_row_prefix[col] : "") + skikkingDB[keys[col]][row];
					}
					tabelHTML += '</td>';
				}
			}

			if (editable) {
				tabelHTML += '<td><input class="button" id="' + tabel_naam + '_' + row + '" type="submit" value="Vee Uit"></td>';
			}

			tabelHTML += '</tr>';
		}
	} else {
		tabelHTML += '\
		<tr>\
			<th colspan="' + colspan + '" class="error">Geen items in Tabel nie</th>\
		</tr>\
		';
	}

	tabelHTML += '\
		</tbody>\
	</table>\
	';

	if (editable) {
		tabelHTML +='\
		<div class="buttonContainer">\
		<input class="button" type="submit" value="Voeg By">\
		<input class="button" type="submit" value="Opdateer Tabel">\
		</div>\
		';
	}

	return tabelHTML;
}

/*
	Hierdie funksie word gebruik om 'n meer komplekse tabel te maak, spesifiek vir besprekings
	Tabelle wat hierdie funksie ondersteun:
		- verblyf
	Besprekings gaan altyd 'n 3D skikking wees, met elke ry wat bestaan uit 'n datum vir die bespreking gevolg deur 'n skikking van die data vir die bespreking

	Die manier om hierdie funksie te gebruik is soos volg:
	- Stel die tabel_naam parameter met een van die tabelle hierbo
	- Stel die tipe_skikking_naam na die naam van die skikking warvoor die indekse van die besprekings is
	- Stel die custom_cols skikking met 'n lys van strings om die kolomme se titel custom name te gee, anders sal die funksie probeer om die name vir elke kolom te gee
*/
function maakBesprekingsEditTabel(tabel_naam, tipe_skikking_naam, custom_cols = []) {
	var tabelHTML = '\
	<table>\
		<caption>' + tabel_naam + ' Besprekings</caption>\
		<colgroup>\
			<col id="eersteKol" />\
			<col id="anderKols" span="3" />\
		</colgroup>\
		<thead>\
			<tr>\
	';

	if (custom_cols.length > 0) {
		for (var i = 0; i < custom_cols.length; i++) {
			tabelHTML += '<th>' + custom_cols[i] + '</th>';
		}
	} else {
		tabelHTML += '<th>Datum</th><th>Data</th>';
	}

	tabelHTML += '<th>Delete</th>';

	tabelHTML += '\
			</tr>\
		</thead>\
		<tbody>\
	';

	var colspan = (custom_cols.length ? custom_cols.length : 2) + 1;
	// Vul tabel met data van skikking
	if (skikkingDB["besprekings_" + tabel_naam].length > 0) {
		for (var row = 0; row < skikkingDB["besprekings_" + tabel_naam].length; row++) {
			tabelHTML += '<tr>';
			for (var col = 0; col < skikkingDB["besprekings_" + tabel_naam][row].length; col++) {
				tabelHTML += '<td><input id="' + 'besprekings_' + tabel_naam + '_' + row + '_' + col + '" value="';
				if (Array.isArray(skikkingDB["besprekings_" + tabel_naam][row][col])) {
					var temp = [];
					for (var k = 0; k < skikkingDB["besprekings_" + tabel_naam][row][col].length; k++) {
						if (tipe_skikking_naam === null) {
							temp.push("Bespreking");
						} else {
							temp.push(skikkingDB[tipe_skikking_naam][skikkingDB["besprekings_" + tabel_naam][row][col][k]]);
						}
					}
					tabelHTML += temp.join(",");
				} else {
					var temp = new Date(skikkingDB["besprekings_" + tabel_naam][row][col]);
					tabelHTML += temp.toLocaleDateString();
				}
				tabelHTML += '" disabled></td>';
			}

			tabelHTML += '<td><input class="button" id=besprekings_' + tabel_naam + '_' + row + '" type="submit" value="Vee Uit"></td>';

			tabelHTML += '</tr>';
		}
	} else {
		tabelHTML += '\
		<tr>\
			<th colspan="' + colspan + '" class="error">Geen items in Tabel nie</th>\
		</tr>\
		';
	}

	tabelHTML += '\
		</tbody>\
	</table>\
	';

	return tabelHTML;
}

setNavItems();