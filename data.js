/* Lima · 20 diciembre 2026. Itinerario y directorio, sin datos privados. */
const P={};
function place(id,name,cat,addr,fee="",phone="",wa="",web="",note="",query=""){P[id]={id,name,cat,addr,fee,phone,wa,web,note,query:query||name+", "+addr+", Perú"}}
place("hotel","José Antonio Executive","Hotel","Calle Colón 325, Miraflores, Lima","","+51 1 445 5228","","https://www.hotelesjoseantonio.com/es/hoteles/jose-antonio-executive.html","Desayuno incluido; punto de partida y retorno.");
place("airport","Aeropuerto Internacional Jorge Chávez","Transporte","Nueva terminal, Av. Morales Duárez, Callao","","","","https://www.lima-airport.com/","Usar la entrada a la nueva terminal y prever tráfico.");
place("dor","Aeropuerto El Dorado","Transporte","Av. El Dorado, Bogotá, Colombia","","","","https://eldorado.aero/","","Aeropuerto Internacional El Dorado, Bogotá, Colombia");
place("sopas","Siete Sopas Miraflores","Gastronomía","Av. Petit Thouars 5541, Miraflores","","","","https://www.mesa247.pe/lima/restaurante/siete-sopas","Cena tras el arribo.");
place("kennedy","Parque Kennedy","Parque","Av. José Larco, Miraflores","Libre");
place("central","Parque Central de Miraflores / 7 de Junio","Parque","Av. Diagonal y Av. Larco, Miraflores","Libre");
place("virgen","Iglesia Virgen Milagrosa","Iglesia","Parque Kennedy, Miraflores","Libre");
place("larcoave","Av. José Larco","Paseo","Av. José Larco, Miraflores","Libre");
place("lum","Lugar de la Memoria (LUM)","Museo","Bajada San Martín 151, Miraflores","Gratis","+51 1 714 0102","","https://lum.cultura.pe/node/899","Martes a domingo 10–18 h. Llevar pasaporte. Ingreso peatonal por la bajada San Martín.");
place("grau","Parque Grau","Parque","Malecón de la Marina, Miraflores","Libre");
place("ninos","Parque de los Niños","Parque","Malecón de la Marina, Miraflores","Libre");
place("raimondi","Parque Antonio Raimondi","Parque","Malecón Cisneros, Miraflores","Libre");
place("artes","Mercado Indio / mercados artesanales","Compras","Av. Petit Thouars, cuadras 52–54, Miraflores","Libre","","","","Varios mercados y galerías; escoger según tiempo.","Mercado Indio Miraflores, Avenida Petit Thouars, Lima, Perú");
place("kauza","Kauza Miraflores","Gastronomía","Calle Tarata 248, Miraflores","","+51 981 029 866","","","Sede Miraflores, no San Isidro.");
place("makaha","Playa Makaha","Playa","Circuito de Playas, Costa Verde, Miraflores","Libre","","","","Playa de piedras; zona de surf. Consultar oleaje y bandera antes de ingresar.");
place("waikiki","Playa Waikiki","Playa","Circuito de Playas, Miraflores","Libre");
place("villena","Puente Villena Rey","Paseo","Malecón de la Reserva / Malecón Cisneros, Miraflores","Libre");
place("amor","Parque del Amor","Parque","Malecón Cisneros, Miraflores","Libre");
place("salazar","Parque Salazar","Parque","Malecón de la Reserva 610, Miraflores","Libre");
place("larcomar","Larcomar","Compras","Malecón de la Reserva 610, Miraflores","Libre");
place("bon","La Bonbonniere Larcomar","Gastronomía","Malecón de la Reserva 610, tienda 242, Miraflores","","+51 946 468 553","+51946468553","https://www.labonbonniere.pe/locales-v1/larcomar/","Terraza para café y atardecer.");
place("osma","Museo Pedro de Osma","Museo","Av. Pedro de Osma 421, Barranco","S/ 35 extranjero adulto; jubilado S/ 30 con acreditación","","","https://www.museopedrodeosma.org/planea-tu-visita","El 23/12 cierra a las 13:00; iniciar a las 10:00.");
place("saenz","Paseo Sáenz Peña","Paseo","Paseo Sáenz Peña, Barranco","Libre");
place("jade","Jade Rivera World","Galería","Barranco, Lima","Consultar","","","","Visita complementaria si hay tiempo.");
place("isolina","Isolina Taberna Peruana","Gastronomía","Av. San Martín 101, Barranco","","+51 943 833 031","+51943833031","https://isolina.pe/","Reserva 23/12 · 13:00.");
place("mac","MAC Lima","Museo","Av. Grau 1511, Barranco","De pago","","","https://maclima.pe/","Museo de Arte Contemporáneo.");
place("suspiros","Puente de los Suspiros","Paseo","Jr. Batallón de Ayacucho, Barranco","Libre");
place("bajada","Bajada de Baños","Paseo","Bajada de Baños, Barranco","Libre","","","","Descenso hacia la costa; regreso en vehículo para evitar subida larga.");
place("catalina","Mirador Catalina Recavarren","Mirador","Bajada de Baños, Barranco","Libre");
place("ermita","La Ermita de Barranco","Iglesia","Bajada de Baños, Barranco","Exterior libre");
place("barranco","Parque Municipal de Barranco","Parque","Av. Pedro de Osma / Av. San Martín, Barranco","Libre");
place("biblio","Biblioteca Municipal de Barranco","Patrimonio","Parque Municipal de Barranco","Exterior libre");
place("playab","Costa de Barranco / Los Yuyos","Playa","Circuito de Playas, Barranco","Libre");
place("electric","Museo de la Electricidad","Museo","Av. Pedro de Osma 105, Barranco","Consultar","","","https://www.museoelectricidad.org/");
place("dedalo","Dédalo Arte y Artesanía","Compras","Paseo Sáenz Peña 295, Barranco","Libre");
place("sanfranb","Plaza San Francisco","Parque","Jr. Colón, Barranco","Libre");
place("surquillo","Mercado Nº 1 de Surquillo","Compras","Av. Paseo de la República y Jr. Narciso de la Colina, Surquillo","Libre");
place("reducto","Parque Reducto Nº 2","Parque","Av. Benavides 1000, Miraflores","Libre");
place("zonico","Zönico · nhow Lima","Gastronomía","Calle Atahualpa 155, piso 3, Miraflores","","+51 1 628 2222","","https://www.zonicobar.com/es/","Cena de Navidad reservada: 24/12, 21:00.");
place("larcom","Museo Larco","Museo","Ingreso: calle Navarra 169, Pueblo Libre (Av. Simón Bolívar 1515)","S/ 50 general; S/ 35 +60 acreditado. Online S/ 45 / S/ 30 según tarifario publicado.","+51 1 461 1312","","https://www.museolarco.org/planea-tu-visita/","25/12 abierto 9–18 h; consultar importe final en la compra.");
place("larcocafe","Museo Larco Café-Restaurant","Gastronomía","Jardines del Museo Larco, calle Navarra 169, Pueblo Libre","","+51 1 461 1312","+51962491696","https://cafe.museolarco.org/","25/12 horario reducido 12–18 h; última reserva 16:00. No exige entrada al museo.");
place("bolivar","Plaza Bolívar / de los Libertadores","Parque","Av. General Vivanco, Pueblo Libre","Libre");
place("quinta","Quinta de los Libertadores","Patrimonio","Plaza Bolívar, Pueblo Libre","Exterior libre");
place("magdalena","Iglesia Santa María Magdalena","Iglesia","Av. San Martín, Pueblo Libre","Libre");
place("criollismo","Boulevard del Criollismo","Paseo","Pueblo Libre, Lima","Libre");
place("queirolo","Antigua Taberna Queirolo","Gastronomía","Av. San Martín 1090, Pueblo Libre","","","","","Consultar atención en Navidad.");
place("mna","Museo Nacional de Arqueología, Antropología e Historia","Museo","Plaza Bolívar, Pueblo Libre","Consultar","","","https://mnaahp.cultura.pe/","Solo si está abierto.");
place("manuela","Parque Manuela Sáenz","Parque","Pueblo Libre, Lima","Libre");
place("carmen","Parque El Carmen / entorno Julia Codesido","Parque","Pueblo Libre, Lima","Libre");
place("agua","Circuito Mágico del Agua","Atracción","Jr. Madre de Dios s/n, Parque de la Reserva, Cercado de Lima","S/ 7 general; descuento +65 sujeto a documento aceptado","","","https://circuitomagicodelagua.pe/","Horario publicado 15–22 h. Espectáculos 19:15, 20:15 y 21:10; revisar horario navideño en sitio.");
place("felipe","Fortaleza del Real Felipe","Patrimonio","Plaza Independencia s/n, Callao","De pago","","","","Consultar tour y tarifas en boletería.");
place("callao","Callao Monumental","Paseo","Jr. Constitución / Pasaje José Gálvez, Callao","Libre en calles");
place("galvez","Pasaje José Gálvez","Paseo","Callao Monumental, Callao","Libre");
place("matriz","Iglesia Matriz del Callao","Iglesia","Jr. Constitución, Callao","Libre");
place("plazagrau","Plaza Grau del Callao","Parque","Jr. Constitución, Callao","Libre");
place("anclas","Paseo de las Anclas","Paseo","Frente al muelle, Callao","Libre");
place("darsena","Muelle Dársena","Paseo","Callao Monumental, Callao","Libre / lancha de pago");
place("chucuito","Chucuito","Paseo","Av. Agustín Gamarra, Callao","Libre");
place("manolo","Restaurant Manolo","Gastronomía","Malecón Pardo 1515, La Punta, Callao","","+51 1 502 2742","","","Opción de almuerzo en La Punta.");
place("caleta","La Caleta de La Punta","Gastronomía","Malecón Pardo 180, La Punta, Callao","","+51 999 560 333","","","Alternativa de almuerzo en La Punta.");
place("cantolao","Playa Cantolao","Playa","Malecón Figueredo, La Punta, Callao","Libre");
place("pardo","Malecón Pardo","Paseo","La Punta, Callao","Libre");
place("figueredo","Malecón Figueredo","Paseo","La Punta, Callao","Libre");
place("lancha","Paseo en lancha · muelle Callao","Atracción","Muelle Dársena, Callao","De pago; precio según operador","","","","Decidir en terreno según salidas, mar y tiempo.");
place("naval","Museo Naval del Perú","Museo","Av. Jorge Chávez 123, Callao","Consultar");
place("abtao","Museo de Sitio Naval Submarino Abtao","Museo","Av. Jorge Chávez, Callao","De pago");
place("pach","Santuario y Museo de Sitio Pachacámac","Patrimonio","Carretera Panamericana Sur km 31, Lurín","S/ 15 general; consultar descuento +60 / docente","+51 1 321 5606","","https://pachacamac.cultura.pe/visita","Domingo abre desde las 9:00. Exposición y sitio arqueológico. Protección solar.");
place("pueblo","Pueblo de Pachacámac","Paseo","Plaza de Armas de Pachacámac, Lima","Libre");
place("salvador","Iglesia Santísimo Salvador","Iglesia","Plaza de Armas de Pachacámac, Lima","Libre");
place("pucllana","Huaca Pucllana","Patrimonio","Calle General Borgoño, cuadra 8, Miraflores","De pago; confirmar tarifa nocturna","+51 1 617 7148","","https://www.miraflores.gob.pe/","Recorrido nocturno sujeto a cupos, turno y horario especial.");
place("pucrest","Restaurante Huaca Pucllana","Gastronomía","Calle General Borgoño, cuadra 8, Miraflores","","","","https://www.resthuacapucllana.com/","Posible cena tras la visita nocturna; no reservada.");
place("sanmartin","Plaza San Martín","Parque","Av. Nicolás de Piérola, Cercado de Lima","Libre");
place("bolivarhotel","Gran Hotel Bolívar","Patrimonio","Jr. de la Unión 958, Cercado de Lima","Exterior libre");
place("union","Jirón de la Unión","Paseo","Cercado de Lima","Libre");
place("merced","Basílica de La Merced","Iglesia","Jr. de la Unión 621, Cercado de Lima","Libre");
place("mayor","Plaza Mayor de Lima","Parque","Cercado de Lima","Libre");
place("catedral","Catedral de Lima","Patrimonio","Plaza Mayor, Cercado de Lima","Museo/visita turística de pago");
place("arzobispal","Palacio Arzobispal","Museo","Jr. Carabaya, Plaza Mayor, Cercado de Lima","De pago interior; exterior libre");
place("gobierno","Palacio de Gobierno · cambio de guardia","Patrimonio","Plaza Mayor, Cercado de Lima","Libre desde la plaza","","","","Horario y realización de la ceremonia sujetos a la agenda oficial.");
place("sanfran","Convento de San Francisco y Catacumbas","Museo","Jr. Áncash / Jr. Lampa, Cercado de Lima","De pago","","","https://museocatacumbas.com/");
place("chabuca","Alameda Chabuca Granda","Paseo","Jr. Camaná junto al río Rímac, Cercado de Lima","Libre");
place("literatura","Casa de la Literatura Peruana","Centro cultural","Jr. Áncash 207, Cercado de Lima","Gratis","+51 983 098 984","","https://www.casadelaliteratura.gob.pe/","Antigua estación Desamparados. Cerrada lunes; visita interior el 30.");
place("santodom","Convento Santo Domingo","Patrimonio","Jr. Camaná 170, Cercado de Lima","De pago interior");
place("aliaga","Casa de Aliaga","Patrimonio","Jr. de la Unión 224, Cercado de Lima","De pago; visita concertada");
place("muralla","Parque de la Muralla","Parque","Jr. Amazonas, Cercado de Lima","Libre");
place("sanpedro","Iglesia San Pedro","Iglesia","Jr. Azángaro y Jr. Ucayali, Cercado de Lima","Libre");
place("nazarenas","Santuario de Las Nazarenas","Iglesia","Av. Tacna, Cercado de Lima","Libre");
place("santarosa","Santuario de Santa Rosa de Lima","Iglesia","Av. Tacna, Cercado de Lima","Libre");
place("hakka","Restaurante Hakka","Gastronomía","Av. Aviación 2877, San Borja","","+51 940 220 660","","","Chifa cantonés · dim sum. Cena 28/12, 18:30.");
place("primavera","Real Plaza Primavera","Compras","Av. Angamos Este 2681, San Borja","Libre");
place("pantanos","Refugio de Vida Silvestre Pantanos de Villa","Naturaleza","Av. Hernando Lavalle, Chorrillos","De pago","","","https://prohvilla.munlima.gob.pe/","Consultar ingreso y tarifa del circuito Marvilla.");
place("marvilla","Laguna Marvilla","Naturaleza","Pantanos de Villa, Chorrillos","De pago dentro del refugio");
place("morro","Morro Solar","Mirador","Chorrillos, Lima","Libre","","","","Acceso vehicular, sujeto a vías habilitadas.");
place("herradura","Playa La Herradura","Playa","Circuito de Playas, Chorrillos","Libre","","","","Almuerzo marino local. Playa según oleaje y condiciones.");
place("faro","Faro de la Marina","Mirador","Malecón Cisneros, Miraflores","Libre");
place("chino","Parque Chino de Miraflores","Parque","Malecón de la Marina, Miraflores","Libre","","","","Ir antes del cierre del recinto.");
place("reiche","Parque María Reiche","Parque","Malecón de la Marina, Miraflores","Libre","","","","Visita nocturna para ver las líneas iluminadas, si funcionan.");
place("bartolo","San Bartolo · malecón","Playa","Malecón de San Bartolo, Lima","Libre");
place("bufadero","Bufadero de San Bartolo","Mirador","Acantilado, San Bartolo, Lima","Libre");
place("embajadores","Playa Embajadores","Playa","Santa María del Mar, Lima","Libre");
place("pucusana","Pucusana","Playa","Distrito de Pucusana, Lima","Libre");
place("naplo","Playa Naplo","Playa","Pucusana, Lima","Libre");
place("silencio","Playa El Silencio","Playa","Punta Hermosa, Lima","Libre");
place("mali","Museo de Arte de Lima (MALI)","Museo","Av. 9 de Diciembre 125, Parque de la Exposición, Cercado de Lima","S/ 40 adulto extranjero; consultar gratuidad +65 con documento","+51 969 046 254","","https://mali.pe/es/visitas/","Abierto el 30/12; cerrado 24, 25 y 31/12 y 1/1.");
place("expo","Parque de la Exposición","Parque","Av. 9 de Diciembre, Cercado de Lima","Libre");
place("italiano","Museo de Arte Italiano","Museo","Av. Paseo de la República 250, Cercado de Lima","De pago");
place("colon","Paseo Colón / Av. 9 de Diciembre","Paseo","Cercado de Lima","Libre");
place("torre","Palacio de Torre Tagle","Patrimonio","Jr. Ucayali 363, Cercado de Lima","Exterior libre");
place("bchino","Barrio Chino · calle Capón","Paseo","Jr. Ucayali, Cercado de Lima","Libre");
place("mercado","Mercado Central","Compras","Jr. Andahuaylas / Jr. Huallaga, Cercado de Lima","Libre");
place("metropolitano","Museo Metropolitano de Lima","Museo","Av. 28 de Julio, Parque de la Exposición, Cercado de Lima","De pago");
place("bolognesi","Plaza Bolognesi","Parque","Av. 9 de Diciembre, Cercado de Lima","Libre");
place("justicia","Palacio de Justicia","Patrimonio","Av. Paseo de la República, Cercado de Lima","Exterior libre");
place("mucen","Museo Central (MUCEN)","Museo","Jr. Ucayali 271, Cercado de Lima","Gratis","","","https://mucen.bcrp.gob.pe/");
place("chung","Gran Chifa Chung Tong","Gastronomía","Av. Alfredo Benavides 3590, Santiago de Surco","","+51 1 497 4326","","","Chifa tradicional · dim sum. Cena 30/12, 18:30.");
place("amistad","Parque de la Amistad","Parque","Av. Caminos del Inca, Santiago de Surco","Libre; atracciones de pago");
place("huallamarca","Huaca Huallamarca","Patrimonio","Av. Nicolás de Rivera 201, San Isidro","De pago","","","","Sujeta a apertura el 31/12.");
place("olivar","Bosque El Olivar","Parque","Av. Los Incas / Calle La República, San Isidro","Libre");
place("pilar","Parroquia Nuestra Señora del Pilar","Iglesia","Av. Camino Real 595, San Isidro","Libre");
place("amano","Museo Amano","Museo","Calle Retiro 160, Miraflores","De pago","","","https://museoamano.org/","Alternativa si abre el 31/12.");
place("marina","Museo Marina Núñez del Prado","Museo","Calle Ántero Aspíllaga 300, San Isidro","Consultar");
place("ccolivar","Centro Cultural El Olivar","Centro cultural","Calle La República 455, San Isidro","Consultar");
place("terraza","La Terraza del Pardo · DoubleTree by Hilton","Gastronomía","Jr. Independencia 141, Miraflores","","+51 1 617 1000","","https://www.hilton.com/es/hotels/limpudt-el-pardo-lima/dining/","Cena Año Nuevo reservada: 31/12, 22:00.");
place("bicentenario","Parque Bicentenario","Parque","Malecón de la Reserva, Miraflores","Libre");
place("paz","Puente de la Paz","Paseo","Malecón de la Reserva, Miraflores","Libre");
place("domo","Parque Domodossola","Parque","Malecón de la Reserva, Miraflores","Libre");
place("rosa","La Rosa Náutica","Gastronomía","Espigón 4, Circuito de Playas, Miraflores","","+51 1 445 0149","","https://www.larosanautica.com/","Reserva 01/01, 14:00. Vestimenta casual, sport elegante o elegante; sin ropa mojada, bikinis, bibidis, shorts de playa, sandalias ni ropa deportiva.");
place("intihua","Parque Intihuatana","Parque","Malecón Cisneros, Miraflores","Libre");
place("rimac","Alameda de los Descalzos","Paseo","Rímac, Lima","Libre");
place("aguas","Paseo de Aguas","Paseo","Rímac, Lima","Libre");
place("acho","Plaza de Acho","Patrimonio","Jr. Hualgayoc, Rímac","Exterior libre");
place("presb","Cementerio Presbítero Maestro","Patrimonio","Jr. Áncash 1690, Barrios Altos","Tour de pago; consultar programación");
place("candelaria","La Candelaria","Gastronomía","Av. Bolognesi 292, Barranco","Espectáculo de pago");
place("oro","Museo Oro del Perú","Museo","Av. Alonso de Molina 1100, Santiago de Surco","De pago");
place("ricardo","Casa Museo Ricardo Palma","Museo","Calle General Suárez 189, Miraflores","Consultar");
place("porras","Instituto Raúl Porras Barrenechea","Centro cultural","Calle Colina 398, Miraflores","Consultar");
place("trad","Parque Tradiciones","Parque","Av. Ricardo Palma, Miraflores","Libre");
place("huantille","Huaca Huantille","Patrimonio","Av. Castilla, Magdalena del Mar","Consultar");
place("magmerc","Mercado de Magdalena","Compras","Jr. Bolognesi, Magdalena del Mar","Libre");
Object.assign(P.pucllana,{fee:"S/ 17 general nocturna; S/ 8,50 tarifa reducida para docentes acreditados, entre otros.",web:"https://mspucllana.wixsite.com/museodesitiopucllana/contact-3",note:"Miércoles a domingo 18:30–21:15, con reserva de turno. No incluye la Gran Pirámide. Reserva: https://bit.ly/ReservaPucllana"});
// Los horarios son del itinerario, no garantizan apertura. R = reserva; F = definido; O = posibilidad.
const E=(time,mode,text,ids=[],status="F",note="")=>({time,mode,text,ids,status,note});
const B=()=>E("08:00–09:00","hotel","Desayuno en el hotel",["hotel"]);
const D=[
{date:"2026-12-21",label:"Lun 21 dic",title:"Llegada a Lima",level:"Viaje",events:[
E("12:00","car","Salida de casa al aeropuerto",["dor"]),E("13:10","airport","Estar en El Dorado",["dor"]),E("16:10","flight","LA4906 · Bogotá → Lima"),E("21:00 aprox.","car","Arribo al hotel y check-in",["hotel"]),E("Después","car","Cena en Siete Sopas Miraflores",["sopas"],"O","Si el horario de llegada lo permite; retorno al hotel.")],options:[]},
{date:"2026-12-22",label:"Mar 22 dic",title:"Miraflores · LUM · Costa Verde",level:"Moderado",events:[
B(),E("09:00–10:00","walk","Reconocimiento de Miraflores: Kennedy, 7 de Junio, iglesia y Larco",["kennedy","central","virgen","larcoave"]),E("10:00–10:15","car","Traslado al LUM",["lum"]),E("10:15–11:15","site","Lugar de la Memoria",["lum"]),E("11:15–12:00","walk","Malecón: Parque Grau, de los Niños y Raimondi, según el tramo",["grau","ninos","raimondi"]),E("12:00–13:50","mixed","Zona comercial y mercados artesanales; vehículo del malecón a Petit Thouars, luego a pie",["artes","kennedy"]),E("14:00–15:15","food","Almuerzo en Kauza Miraflores",["kauza"]),E("15:30–17:00","car","Bajar a Costa Verde y disfrutar de Playa Makaha o Waikiki",["makaha","waikiki"],"F","Traslado en carro para evitar pendientes; baños de mar según bandera y oleaje."),E("17:00–19:00","walk","Atardecer desde la playa y/o malecón; Puente Villena Rey iluminado",["villena","amor"],"F","Subida al malecón en carro si están en la playa; paseo arriba a pie.")],options:[E("Si sobra tiempo","walk","Parque Salazar y Larcomar",["salazar","larcomar"],"O"),E("Café","walk","La Bonbonniere, si apetece; también prevista como posibilidad el 1/1",["bon"],"O")]},
{date:"2026-12-23",label:"Mié 23 dic",title:"Barranco · arte y costa",level:"Intenso",events:[
B(),E("09:20–10:00","car","Hotel → Museo Pedro de Osma",["osma"]),E("10:00–11:10","site","Museo Pedro de Osma",["osma"]),E("11:10–12:50","walk","Av. Pedro de Osma, casonas y Paseo Sáenz Peña",["saenz"]),E("13:00–14:30","food","Almuerzo en Isolina",["isolina"],"R"),E("14:30–14:50","mixed","Isolina → MAC (a pie o carro según energía)",["mac"]),E("14:50–16:00","site","Museo de Arte Contemporáneo",["mac"]),E("16:00–17:00","walk","Murales, galerías, Puente de los Suspiros y Ermita",["suspiros","ermita"]),E("17:00–18:30","walk","Bajada de Baños, mirador Catalina Recavarren y costa",["bajada","catalina","playab"]),E("Noche","car","Subir en vehículo al Barranco bohemio, Parque Municipal y biblioteca (exterior)",["barranco","biblio"],"F","Paseo corto a pie; retorno en vehículo.")],options:[E("Antes de Isolina","walk","Jade Rivera World; Dédalo o Museo de la Electricidad",["jade","dedalo","electric"],"O"),E("Si hay tiempo","walk","Plaza San Francisco",["sanfranb"],"O")]},
{date:"2026-12-24",label:"Jue 24 dic",title:"Miraflores · Nochebuena",level:"Moderado",events:[
B(),E("09:30–11:00","walk","Mercado de Surquillo y alrededores",["surquillo"],"O"),E("11:00–13:20","walk","Parque Reducto Nº 2 y centro de Miraflores",["reducto","kennedy"],"O"),E("13:30–14:30","food","Almuerzo en Miraflores"),E("15:00–17:30","hotel","Regreso al hotel y descanso",["hotel"]),E("17:30–18:30","walk","Café cerca del hotel"),E("18:30–20:15","hotel","Alistarse con tranquilidad",["hotel"]),E("20:15–21:00","walk","Hotel → nhow Lima",["zonico"]),E("21:00–23:00","food","Cena de Navidad en Zönico",["zonico"],"R"),E("23:00","walk","Regreso al hotel",["hotel"])],options:[E("Mañana","mixed","Alternativa: La Herradura (si se elige el plan playas del sur)",["herradura"],"O","Almorzar allí como máximo a las 13:00; regresar al hotel hacia las 15:00. No combinar con Reducto.")]},
{date:"2026-12-25",label:"Vie 25 dic",title:"Pueblo Libre · Circuito Mágico del Agua",level:"Moderado",events:[
B(),E("09:15–10:00","car","Traslado al Museo Larco",["larcom"]),E("10:00–13:00","site","Museo Larco: colecciones, depósitos y jardines",["larcom"]),E("13:30–15:00","food","Almuerzo en Museo Larco Café-Restaurant",["larcocafe"]),E("15:00–16:40","mixed","Pueblo Libre: Plaza Bolívar, Quinta de los Libertadores, Santa María Magdalena y Boulevard del Criollismo",["bolivar","quinta","magdalena","criollismo"],"F","Vehículo al centro de Pueblo Libre; luego a pie. Visitas exteriores si cierran."),E("17:00–18:00","car","Traslado al Parque de la Reserva",["agua"]),E("18:00–20:30","site","Circuito Mágico del Agua · fuentes y espectáculo nocturno",["agua"],"F","Funciones publicadas 19:15, 20:15, 21:10."),E("20:30","car","Regreso a Miraflores",["hotel"])],options:[E("Pueblo Libre","walk","Antigua Taberna Queirolo; Museo Nacional de Arqueología (si abre); parques Manuela Sáenz y El Carmen",["queirolo","mna","manuela","carmen"],"O")]},
{date:"2026-12-26",label:"Sáb 26 dic",title:"Real Felipe · Callao Monumental · La Punta",level:"Moderado",events:[
B(),E("08:30–09:30","car","Hotel → Real Felipe",["felipe"]),E("09:30–11:00","site","Fortaleza del Real Felipe",["felipe"]),E("11:00–13:00","walk","Callao Monumental: Plaza Independencia, Pasaje Gálvez, galerías, Iglesia Matriz, Plaza Grau, Paseo de las Anclas y Muelle Dársena",["callao","galvez","matriz","plazagrau","anclas","darsena"]),E("13:00–14:00","car","Traslado a La Punta por Chucuito",["chucuito","pardo"]),E("14:00–15:30","food","Almuerzo en La Punta: Manolo o La Caleta",["manolo","caleta"],"F","Elegir uno en terreno."),E("15:30–18:00","walk","Playa Cantolao, malecones Pardo y Figueredo, arquitectura de La Punta",["cantolao","pardo","figueredo"]),E("18:00 en adelante","car","Regreso a Miraflores; noche libre",["hotel"])],options:[E("Antes o después del almuerzo","site","Paseo en lancha",["lancha"],"O","Según salida del operador y condiciones del mar; no sacrificar playa ni almuerzo."),E("Callao","walk","Museo Naval o Submarino Abtao",["naval","abtao"],"O"),E("Noche","mixed","Ruta nocturna Faro–Parque Chino–María Reiche si se eligen playas del sur el 29",["faro","chino","reiche"],"O","Hacer una vez, no repetir el 29.")]},
{date:"2026-12-27",label:"Dom 27 dic",title:"Pachacámac · Huaca Pucllana de noche",level:"Intenso",events:[
B(),E("08:15–09:15","car","Hotel → Pachacámac",["pach"]),E("09:15–12:15","site","Santuario arqueológico y Museo de Sitio",["pach"],"F","Circuito del santuario a pie o según modalidad permitida, con pausas."),E("12:15–13:00","car","Traslado al pueblo de Pachacámac",["pueblo"]),E("13:00–14:30","food","Almuerzo local en el pueblo"),E("14:30–15:15","walk","Plaza de Armas e Iglesia Santísimo Salvador",["pueblo","salvador"]),E("15:15–17:00","car","Retorno al hotel y descanso",["hotel"]),E("18:15–18:45","car","Hotel → Huaca Pucllana",["pucllana"],"O"),E("18:45–20:00","site","Visita nocturna de Huaca Pucllana",["pucllana"],"O","Reservar turno en el enlace del lugar; horario de referencia."),E("20:00–21:30","food","Posible cena en restaurante Huaca Pucllana",["pucrest"],"O","Según disponibilidad e interés; no hay reserva confirmada.")],options:[]},
{date:"2026-12-28",label:"Lun 28 dic",title:"Centro Histórico · Hakka",level:"Moderado",events:[
B(),E("08:30–09:15","car","Hotel → Plaza San Martín",["sanmartin"]),E("09:15–11:15","walk","Plaza San Martín, Gran Hotel Bolívar, Jirón de la Unión, La Merced, Plaza Mayor, Catedral y Palacio Arzobispal",["sanmartin","bolivarhotel","union","merced","mayor","catedral","arzobispal"]),E("11:45–12:15","walk","Cambio de guardia en Palacio de Gobierno",["gobierno"],"F","Sujeto a la ceremonia efectiva."),E("12:15–13:25","walk","Entorno de Plaza Mayor; estación Desamparados (exterior)",["mayor","literatura"]),E("13:30–14:15","food","Almuerzo ligero en Centro Histórico"),E("14:15–16:30","walk","San Francisco y Catacumbas, Alameda Chabuca Granda",["sanfran","chabuca"]),E("16:30–17:45","car","Traslado a San Borja y pausa",["hakka"]),E("18:30–20:00","food","Cena en Hakka",["hakka"]),E("20:00 en adelante","mixed","Real Plaza Primavera o retorno a Miraflores para caminar después de cenar",["primavera","kennedy"])],options:[E("Centro Histórico","walk","Santo Domingo, Casa de Aliaga (concertar), Parque de la Muralla, San Pedro, Las Nazarenas o Santa Rosa",["santodom","aliaga","muralla","sanpedro","nazarenas","santarosa"],"O")]},
{date:"2026-12-29",label:"Mar 29 dic",title:"Pantanos de Villa · La Herradura · malecón nocturno",level:"Moderado",events:[
B(),E("08:30–09:00","car","Hotel → Pantanos de Villa",["pantanos"]),E("09:00–11:00","site","Pantanos de Villa · circuito Marvilla",["pantanos","marvilla"]),E("11:00–13:20","car","Traslado y miradores costeros de Chorrillos",["morro","herradura"]),E("13:30–15:00","food","Almuerzo marino local en La Herradura",["herradura"]),E("15:00–16:30","walk","Tarde de playa La Herradura",["herradura"]),E("16:30–17:45","car","Regreso y pausa en Miraflores; acercarse al Faro",["faro"]),E("17:45–18:40","walk","Faro de la Marina y atardecer",["faro"]),E("18:40–19:15","walk","Parque Chino",["chino"]),E("19:15–20:00","walk","Parque María Reiche · líneas iluminadas",["reiche"]),E("20:00","car","Retorno al hotel",["hotel"])],options:[E("Alternativa día entero","car","Pantanos → San Bartolo → Embajadores en Santa María del Mar",["pantanos","bartolo","bufadero","embajadores"],"O","Seleccionar el plan playas del sur para sustituir La Herradura y ajustar la ruta nocturna."),E("Otra playa del sur","car","Playa El Silencio o Pucusana y Naplo (alternativas, no acumulativas)",["silencio","pucusana","naplo"],"O")]},
{date:"2026-12-30",label:"Mié 30 dic",title:"MALI · Parque de la Exposición · Chung Tong",level:"Intenso",events:[
B(),E("09:30–10:30","car","Hotel → MALI",["mali"]),E("10:30–12:15","site","Museo de Arte de Lima (MALI)",["mali"]),E("12:15–13:25","walk","Parque de la Exposición: pabellones, fuente china y Paseo Colón",["expo","colon"]),E("13:30–14:15","food","Almuerzo ligero"),E("14:15–14:40","mixed","Traslado al entorno de la Casa de la Literatura",["literatura"]),E("14:40–16:15","walk","Casa de la Literatura, Palacio Torre Tagle (exterior), calle Capón y Mercado Central",["literatura","torre","bchino","mercado"]),E("16:15–17:45","car","Traslado a Surco y pausa",["chung"]),E("18:30–20:00","food","Cena en Chung Tong",["chung"]),E("20:00 en adelante","mixed","Paseo corto en Surco o retorno a Miraflores",["amistad","kennedy"])],options:[E("En el entorno del MALI","walk","Museo de Arte Italiano, Museo Metropolitano, Plaza Bolognesi o Palacio de Justicia",["italiano","metropolitano","bolognesi","justicia"],"O"),E("Centro Histórico","walk","MUCEN o Iglesia San Pedro",["mucen","sanpedro"],"O")]},
{date:"2026-12-31",label:"Jue 31 dic",title:"San Isidro · Año Nuevo",level:"Moderado",events:[
B(),E("09:30–10:00","car","Hotel → San Isidro",["huallamarca"]),E("10:00–11:00","site","Huaca Huallamarca",["huallamarca"],"O","Solo si abre; si está cerrada comenzar en El Olivar."),E("11:00–13:15","walk","Bosque El Olivar, Iglesia Nuestra Señora del Pilar y entorno de San Isidro",["olivar","pilar"]),E("13:30–14:45","food","Almuerzo en San Isidro"),E("14:45–16:30","mixed","Paseo por San Isidro o Museo Amano si abre",["olivar","amano"],"O","Café y caminata tranquila si no hay museos abiertos."),E("17:00","car","Llegar al hotel, descanso y alistarse",["hotel"]),E("21:15","mixed","Salida hacia DoubleTree El Pardo",["terraza"],"F","Caminata o vehículo según conveniencia."),E("22:00","food","Cena de Año Nuevo · La Terraza del Pardo",["terraza"],"R"),E("Después","mixed","Retorno al hotel",["hotel"])],options:[E("San Isidro","walk","Museo Marina Núñez del Prado, Centro Cultural El Olivar o centro financiero (según apertura)",["marina","ccolivar"],"O")]},
{date:"2027-01-01",label:"Vie 1 ene",title:"Despedida de Lima · La Rosa Náutica",level:"Ligero",events:[
E("08:00–09:30","hotel","Desayuno tranquilo en el hotel",["hotel"]),E("10:00–11:45","walk","Paseo por el malecón: Parque Bicentenario, Puente de la Paz o Domodossola",["bicentenario","paz","domo"],"F","Sin playa ni baño antes de La Rosa Náutica."),E("12:00–13:15","hotel","Hotel · cambio de ropa y preparación",["hotel"],"F","Casual, sport elegante o elegante. Sin ropa mojada, bikini, bibidi, short de playa, sandalias ni ropa deportiva."),E("13:15–13:45","car","Traslado a La Rosa Náutica",["rosa"]),E("14:00–16:00","food","Almuerzo en La Rosa Náutica",["rosa"],"R"),E("16:00–17:00","car","Subida al malecón: Parque del Amor / Intihuatana",["amor","intihua"]),E("17:00–18:45","walk","Larcomar y Parque Salazar; café y atardecer de despedida",["larcomar","salazar","bon"],"F","La Bonbonniere como opción si está abierta.")],options:[]},
{date:"2027-01-02",label:"Sáb 2 ene",title:"Regreso a Bogotá",level:"Viaje",events:[
E("07:00–08:30","hotel","Desayuno y check-out",["hotel"]),E("08:30–09:00","car","Salida del hotel al aeropuerto",["airport"]),E("10:00–10:45","airport","Llegada a Jorge Chávez",["airport"]),E("13:00","flight","LA2386 · Lima → Bogotá"),E("19:00 aprox.","car","Arribo a casa")],options:[]}
];
const SOUTH={
"2026-12-24":{title:"Chorrillos · La Herradura · Nochebuena",events:[B(),E("09:00–10:00","car","Hotel → Chorrillos",["herradura"]),E("10:00–12:45","walk","Miradores y playa La Herradura",["herradura","morro"],"O"),E("13:00–14:00","food","Almuerzo marino local",["herradura"],"O"),E("14:00–15:00","car","Retorno al hotel",["hotel"],"O","Salir temprano si hay tráfico; proteger el descanso y la cena."),...D[3].events.slice(4)]},
"2026-12-26":{title:D[5].title,events:[...D[5].events.slice(0,-1),E("18:00–19:00","car","La Punta → malecón Miraflores",["faro"],"O"),E("19:00–20:15","walk","Faro de la Marina, Parque Chino y Parque María Reiche iluminado",["faro","chino","reiche"],"O","Parque Chino antes del cierre; si no resulta, hacer ruta otro día."),E("20:15","car","Regreso al hotel",["hotel"])]},
"2026-12-29":{title:"Pantanos de Villa · San Bartolo · Embajadores",events:[B(),E("08:30–09:00","car","Hotel → Pantanos de Villa",["pantanos"]),E("09:00–10:30","site","Circuito Marvilla",["pantanos","marvilla"],"O"),E("10:30–12:00","car","Traslado a San Bartolo",["bartolo"],"O"),E("12:00–13:20","walk","Malecón de San Bartolo y Bufadero",["bartolo","bufadero"],"O"),E("13:30–14:45","food","Almuerzo local en San Bartolo",["bartolo"],"O"),E("14:45–15:15","car","San Bartolo → Santa María del Mar",["embajadores"],"O"),E("15:15–17:00","walk","Playa Embajadores",["embajadores"],"O"),E("17:00 en adelante","car","Regreso a Lima según tráfico",["hotel"],"O","Si no hicieron la ruta nocturna el 26, dejarla para otra noche según energía.")]}}
const RES=[{date:"2026-12-23",time:"13:00",id:"isolina"},{date:"2026-12-24",time:"21:00",id:"zonico"},{date:"2026-12-31",time:"22:00",id:"terraza"},{date:"2027-01-01",time:"14:00",id:"rosa"}];
const EXTRA=[
{title:"Centro Histórico y Rímac",ids:["rimac","aguas","acho","presb"],note:"Recorrido de día, preferir vehículo en los tramos largos. Presbítero Maestro solo con tour y horario confirmado."},
{title:"Noche cultural",ids:["candelaria","mayor","sanmartin"],note:"Música y danzas o centro histórico iluminado, si hay programación y energía."},
{title:"Miraflores y Magdalena",ids:["ricardo","porras","trad","huantille","magmerc","reducto"],note:"Complementos de proximidad para un tramo que termine antes de lo previsto."},
{title:"Surco",ids:["amistad","oro"],note:"Alternativas cercanas a la zona del chifa del 30, no obligatorias."}
];
