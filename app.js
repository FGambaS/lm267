"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
const map=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
const mode={car:["🚗","Carro / taxi"],walk:["🚶","A pie"],mixed:["🚶🚗","A pie / carro"],site:["🏛️","Visita a pie"],food:["🍽️","Comida"],hotel:["🏨","Hotel"],flight:["✈️","Vuelo"],airport:["🧳","Aeropuerto"]};
let scenario="base";try{if(localStorage.getItem("lima-scenario")==="sur")scenario="sur"}catch(e){}
const status={F:["Definido","fixed"],O:["Posibilidad","optional"],R:["Reserva","reserved"]};
const chip=(str,cls)=>'<span class="chip '+cls+'">'+esc(str)+'</span>';
const feeClass=p=>p.fee.startsWith("Libre")||p.fee.startsWith("Gratis")?"free":"fee";
const dayWithScenario=d=>scenario==="sur"&&SOUTH[d.date]?{...d,...SOUTH[d.date],options:d.options.filter(e=>!e.text.includes("plan playas del sur")&&!e.text.includes("si se elige el plan")&&!e.text.includes("si se eligen playas del sur")&&!e.text.includes("Pantanos → San Bartolo"))}:d;
const allIds=d=>new Set([...d.events,...d.options,...(SOUTH[d.date]?.events||[])].flatMap(e=>e.ids));
const dateLabel=date=>D.find(d=>d.date===date)?.label||date;
const pin=p=>'<a class="event-place" href="'+esc(map(p.query))+'" target="_blank" rel="noopener">📍 '+esc(p.name)+'</a>';
const pinList=ids=>ids.map(id=>P[id]?pin(P[id]):"").join("");
const contactActions=p=>'<div class="actions"><a class="action primary" target="_blank" rel="noopener" href="'+esc(map(p.query))+'">📍 Mapa</a>'+(p.phone?'<a class="action" href="tel:'+p.phone.replace(/[^+\d]/g,"")+'">📞 Llamar</a>':'')+(p.wa?'<a class="action whatsapp" target="_blank" rel="noopener" href="https://wa.me/'+p.wa.replace(/\D/g,"")+'">💬 WhatsApp</a>':'')+(p.web?'<a class="action" target="_blank" rel="noopener" href="'+esc(p.web)+'">🌐 Web</a>':'')+(p.id==="pucllana"?'<a class="action primary" target="_blank" rel="noopener" href="https://bit.ly/ReservaPucllana">Reservar visita</a>':'')+'</div>';
function eventMarkup(e,simple=false){
 const m=mode[e.mode]||["•",""];
 const fees=e.ids.map(id=>P[id]).filter(p=>p?.fee&&!p.fee.startsWith("Libre")&&!p.fee.startsWith("Exterior libre"));
 const label=e.status==="R"?chip("Reserva","reserved"):e.status==="O"?chip("Posibilidad","optional"):"";
 const feeText=fees.map(p=>chip(p.fee==="Gratis"?"Gratis: "+p.name:p.name+" · "+p.fee,feeClass(p))).join(" ");
 if(simple)return '<div class="simple-row"><b>'+esc(e.time)+'<span class="mode">'+esc(m[0]+" "+m[1])+'</span></b><div>'+esc(e.text)+' '+label+(fees.length?'<div>'+feeText+'</div>':'')+'<div>'+pinList(e.ids)+'</div></div></div>';
 return '<div class="event"><div class="time">'+esc(e.time)+'<span class="mode">'+esc(m[0]+" "+m[1])+'</span></div><div class="event-text">'+esc(e.text)+' '+label+(e.note?'<p class="event-note">'+esc(e.note)+'</p>':'')+(fees.length?'<div class="event-status">'+feeText+'</div>':'')+(e.ids.length?'<div>'+pinList(e.ids)+'</div>':'')+'</div></div>';
}
function renderDays(){
 const openFull=new Set([...document.querySelectorAll("#days details[open]")].map(x=>x.dataset.date));
 const openSimple=new Set([...document.querySelectorAll("#simpleDays details[open]")].map(x=>x.dataset.date));
 $("scenario").innerHTML='<div class="scenario" aria-label="Alternativa de recorrido"><button data-scenario="base" class="'+(scenario==="base"?"active":"")+'" aria-pressed="'+(scenario==="base")+'">Plan principal</button><button data-scenario="sur" class="'+(scenario==="sur"?"active":"")+'" aria-pressed="'+(scenario==="sur")+'">Playas del sur</button></div><p class="small-note">'+(scenario==="sur"?"Alternativa activa: La Herradura el 24, ruta nocturna el 26 y San Bartolo / Embajadores el 29.":"Plan principal: Makaha, La Punta y La Herradura. Playas del sur es una alternativa para los días 24, 26 y 29.")+'</p>';
 $("scenario").querySelectorAll("button").forEach(b=>b.onclick=()=>{scenario=b.dataset.scenario;try{localStorage.setItem("lima-scenario",scenario)}catch(e){}renderDays()});
 $("simpleScenario").textContent=scenario==="sur"?"Alternativa playas del sur activa.":"Plan principal. Para cambiar de alternativa, abrir Itinerario.";
 $("days").innerHTML=D.map(original=>{const d=dayWithScenario(original);return '<details class="day" id="day-'+d.date+'" data-date="'+d.date+'" '+(openFull.has(d.date)?"open":"")+'><summary><div><strong>'+esc(d.label)+'</strong><span>'+esc(d.title)+'</span><small class="level">'+esc(d.level)+'</small></div><b>⌄</b></summary><div class="events">'+d.events.map(e=>eventMarkup(e)).join("")+(d.options.length?'<div class="opt-head">Si hay tiempo o ganas</div>'+d.options.map(e=>eventMarkup(e)).join(""):"")+'</div></details>'}).join("");
 $("simpleDays").innerHTML=D.map(original=>{const d=dayWithScenario(original);return '<details class="simple-day" id="simple-'+d.date+'" data-date="'+d.date+'" '+(openSimple.has(d.date)?"open":"")+'><summary><b>'+esc(d.label)+'</b><span>'+esc(d.title)+'</span></summary><div class="simple-list">'+d.events.map(e=>eventMarkup(e,true)).join("")+'</div></details>'}).join("");
}
function go(id){document.querySelectorAll(".screen").forEach(s=>{s.classList.toggle("active",s.id===id);s.setAttribute("aria-hidden",s.id===id?"false":"true")});document.querySelectorAll(".navbtn").forEach(b=>{const a=b.dataset.target===id;b.classList.toggle("active",a);if(a)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});$(id).scrollTop=0;}
function openDay(date,id="itinerario"){go(id);const el=$((id==="simple"?"simple-":"day-")+date);if(el){el.open=true;el.scrollIntoView({block:"start",behavior:"instant"})}}
const peruToday=()=>new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"America/Lima"}).format(new Date());
$("today").onclick=()=>openDay(D.some(d=>d.date===peruToday())?peruToday():D[0].date);
document.querySelectorAll(".navbtn").forEach(b=>b.onclick=()=>go(b.dataset.target));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
$("reservations").innerHTML=RES.map(r=>'<button type="button" class="reservation" style="text-align:left;color:var(--ink)" data-date="'+r.date+'"><b>'+esc(dateLabel(r.date)+' · '+r.time)+'</b><div>'+esc(P[r.id].name)+'</div></button>').join("");
$("reservations").querySelectorAll("button").forEach(b=>b.onclick=()=>openDay(b.dataset.date));
$("extras").innerHTML=EXTRA.map(x=>'<article class="card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.note)+'</p>'+pinList(x.ids)+'</article>').join("");
function normalize(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
const categories=[...new Set(Object.values(P).map(p=>p.cat))].sort((a,b)=>a.localeCompare(b,"es"));
$("category").innerHTML+=[...categories].map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
$("dayfilter").innerHTML+=D.map(d=>'<option value="'+d.date+'">'+esc(d.label)+'</option>').join("");
function renderPlaces(){const s=normalize($("search").value.trim()),cat=$("category").value,date=$("dayfilter").value,ids=date?allIds(D.find(d=>d.date===date)):null;
 const pList=Object.values(P).filter(p=>(!cat||p.cat===cat)&&(!ids||ids.has(p.id))&&(!s||normalize([p.name,p.addr,p.cat,p.note,p.fee].join(" ")).includes(s)));
 $("placecount").textContent=pList.length+" lugares"+(date?" · "+dateLabel(date):"");
 $("places").innerHTML=pList.map(p=>'<article class="place-card" id="place-'+p.id+'"><h3>'+esc(p.name)+'</h3><p class="cat">'+esc(p.cat)+'</p><p>'+esc(p.addr)+'</p>'+(p.fee?chip(p.fee,feeClass(p)):"")+(p.note?'<p>'+esc(p.note)+'</p>':"")+(p.phone?'<p><b>'+esc(p.phone.trim())+'</b></p>':"")+contactActions(p)+'</article>').join("")||'<p class="noresult">No se encontraron lugares. Prueba otro nombre o categoría.</p>';
}
$("search").addEventListener("input",renderPlaces);$("category").onchange=renderPlaces;$("dayfilter").onchange=renderPlaces;
$("infocards").innerHTML=
'<div class="card"><h3>Vuelo de ida · LA4906</h3><p><b>21 diciembre</b> · Bogotá → Lima</p><p>12:00 salida de casa · 13:10 El Dorado · 16:10 vuelo · 21:00 arribo estimado al hotel.</p><div class="actions"><a class="action primary" target="_blank" rel="noopener" href="'+esc(map(P.dor.query))+'">📍 El Dorado</a><a class="action" target="_blank" rel="noopener" href="https://www.latamairlines.com/co/es">LATAM</a></div></div>'+
'<div class="card"><h3>Vuelo de regreso · LA2386</h3><p><b>2 enero</b> · Lima → Bogotá</p><p>08:30–09:00 salida del hotel · 10:00–10:45 Jorge Chávez · 13:00 vuelo · 19:00 arribo estimado a casa.</p><div class="actions"><a class="action primary" target="_blank" rel="noopener" href="'+esc(map(P.airport.query))+'">📍 Jorge Chávez</a><a class="action" target="_blank" rel="noopener" href="https://www.lima-airport.com/">Aeropuerto</a></div></div>'+
'<div class="card"><h3>'+esc(P.hotel.name)+'</h3><p>'+esc(P.hotel.addr)+'</p><p><b>'+esc(P.hotel.phone.trim())+'</b></p>'+contactActions(P.hotel)+'</div>'+
'<div class="card"><h3>Reservas y restaurantes elegidos</h3>'+RES.map(r=>'<p><b>'+esc(dateLabel(r.date)+' · '+r.time)+'</b> — '+esc(P[r.id].name)+' '+pin(P[r.id])+'</p>').join("")+'<p>22 dic · 14:00 Kauza Miraflores</p><p>28 dic · 18:30 Hakka</p><p>30 dic · 18:30 Chung Tong</p><p>'+esc(P.rosa.note)+'</p></div>'+
'<div class="card"><h3>Cómo movernos</h3><p>🚶 A pie: recorridos dentro de cada sector. 🚗 Carro/taxi: aeropuerto, desplazamientos entre distritos, subidas desde Costa Verde y excursiones hacia el sur. 🚶🚗 Elegir según distancia, tráfico y energía. El transporte público es alternativa donde resulte práctico.</p><p>Los tiempos son orientativos excepto las reservas y vuelos. Llevar documentos para descuentos de entradas. Verificar horarios especiales, tarifas y condiciones de playa.</p></div>'+
'<div class="card"><h3>Teléfonos de emergencia en Perú</h3><div class="actions"><a class="action" href="tel:105">Policía · 105</a><a class="action" href="tel:116">Bomberos · 116</a><a class="action" href="tel:106">SAMU · 106</a></div></div>'+
'<div class="card"><h3>Uso sin conexión</h3><p>El itinerario y el directorio se guardan en el dispositivo tras cargar la app por completo. Los mapas, webs y WhatsApp requieren conexión; las llamadas, señal telefónica.</p><p class="source-note">Versión del 20/12/2026 · Lima 2026–2027.</p></div>';
renderDays();renderPlaces();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").then(r=>r.update()).catch(()=>{}));
