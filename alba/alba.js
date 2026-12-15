const services=[
['Bótox','149.990','Frente y ojos','Expresión','Consulta por toxina botulínica para las líneas de expresión de la frente, el entrecejo y el contorno de los ojos.','¿Qué gestos quiero conservar al sonreír o levantar las cejas?'],
['Ácido hialurónico','199.990','Labios','Perfil y volumen','Revisamos la forma y la proporción de tus labios y conversamos sobre definición y volumen.','¿Qué diferencia hay entre definir el borde y aportar volumen?'],
['Bioestimuladores','289.990','Mejillas','Piel','Consulta por bioestimulación de colágeno y plantea tus dudas sobre la firmeza de las mejillas.','¿Cómo se planifican las sesiones y cuándo se evalúan los cambios?'],
['Perfilado de mentón','219.990','Mentón','Perfil y volumen','Explora la relación entre el mentón y el resto de tu perfil en una evaluación de armonización facial.','¿Cómo se evalúan las proporciones de frente y de perfil?'],
['Skinbooster','159.990','Piel del rostro','Piel','Conversa sobre hidratación, textura y tus expectativas respecto a los tratamientos inyectables para la piel.','¿Qué opciones existen y qué incluye el presupuesto completo?'],
['Rinomodelación','239.990','Nariz','Perfil y volumen','Revisa tus objetivos para el perfil nasal y conversa sobre los límites, riesgos y alternativas al procedimiento.','¿En qué casos se descarta el procedimiento y qué alternativas hay?'],
['Evaluación inicial','','Rostro completo','','Conversemos sobre tus prioridades y las opciones disponibles para tu rostro.']]
const general=services.length-1
const $=id=>document.getElementById(id)
const paths={
flower:'M12 22C-2 14 2 5 2 5s7 0 10 8c3-8 10-8 10-8s4 9-10 17ZM12 22C6 15 5 7 12 1c7 6 6 14 0 21Z',
calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
pin:'M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
arrow:'M3 12h18m-7-7 7 7-7 7',up:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',
x:'M5 5l14 14M19 5 5 19',menu:'M2 6h20M2 12h20M2 18h20',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',check:'m4 12 5 5L20 6',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
sunset:'M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M12 3v5m-3-3 3 3 3-3M3 10l2 2m14 0 2-2'}
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='flower'?1.1:1.65)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function menuState(open){
 $('menu').classList.toggle('open',open)
 $('toggle').setAttribute('aria-expanded',open)
 $('toggle').innerHTML=icon(open?'x':'menu')
}
$('toggle').onclick=()=>menuState(!$('menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!$('toggle').contains(e.target)&&$('menu').classList.contains('open'))menuState(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuState(false)})
const modalEl=$('modal')
function show(title,html,kind=''){
 modalEl.className=kind
 modalEl.setAttribute('aria-label',title)
 $('content').innerHTML=html
 if(!modalEl.open)modalEl.showModal()
 modalEl.scrollTop=0
 const head=modalEl.querySelector('h2,h3')
 if(head){head.tabIndex=-1;head.focus({preventScroll:true})}
}
function tabs(id,list,select){
 const group=$(id)
 group.innerHTML=list.map(s=>'<button>'+s+'</button>').join('')
 Array.from(group.children).forEach((button,i)=>button.onclick=()=>{
  for(const item of group.children)item.setAttribute('aria-pressed',item===button)
  select(i,list[i])
 })
 group.firstChild.click()
}
function pic(i){return previewPhoto(db.catalog[i].photo)}
function previewPhoto(i){
 return '<span class="pic" style="--bg:url('+(i<3?'inyectables.jpg':'estudio.jpg')+');--pos:'+(i%3)*50+'% '+(i<3?'50':'100')+'%;--size:'+(i<3?'302% auto':'302% 201%')+'"><i>'+icon('up')+'</i></span>'
}
const tz='America/Santiago'
const iso=d=>d.toISOString().slice(0,10)
const dateOf=s=>new Date(s+'T12:00:00Z')
const move=(s,n)=>iso(new Date(+dateOf(s)+n*86400000))
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:tz})
const cap=s=>s[0].toUpperCase()+s.slice(1)
const format=(s,options)=>cap(dateOf(s).toLocaleDateString('es-CL',{...options,timeZone:'UTC'}))
const dayText=s=>format(s,{weekday:'long',day:'numeric',month:'long'})
const monthText=s=>format(s,{month:'long',year:'numeric'})
const times=['10:00','10:30','11:00','11:30','12:00','12:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30']

const key='alba-studio-1'
const weekdays=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
const states=['Confirmada','Pendiente','Atendida','Cancelada']
const standard=times.slice()
const allTimes=Array.from({length:24},(_,i)=>String(8+Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'30':'00'))
const template=services.map(s=>s.slice())
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const weekday=d=>dateOf(d).getUTCDay()
const active=a=>a.status<2
const dayShort=d=>format(d,{day:'numeric',month:'short'})
const nowTime=()=>new Date().toLocaleTimeString('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
let saved=null,draft,start,end,month,cached=true
function sample(){
 const week=weekdays.map((_,n)=>n<2?[]:standard.slice())
 const visits=[],names=['Valentina M.','Antonia S.','Daniela R.','Camila V.','Paula L.','Javiera B.','Isidora C.','Francisca P.','Catalina A.','Florencia D.','María J.','Andrea T.']
 for(let n=-2;n<15;n++){
  const date=move(today(),n)
  if(weekday(date)<2)continue
  const hours=n===0?['10:00','11:00','12:30','14:00','15:30','17:00']:['10:30','12:00','14:30','16:30'].slice(0,2+Math.abs(n)%3)
  for(const time of hours){
   const j=visits.length
   visits.push({id:'demo'+j,alias:names[j%names.length],date,time,i:j%7,status:n<0||(!n&&time<nowTime())?2:+(j%3===0)})
  }
 }
 return {week,visits,overrides:{},catalog:template.map((s,i)=>({data:s.slice(),photo:i%6,live:true}))}
}
function initial(){
 try{
  const existing=JSON.parse(localStorage.getItem(key))
  if(existing?.catalog&&existing.week&&existing.visits)return existing
 }catch{cached=false}
 const data=sample()
 try{
  const legacy=JSON.parse(localStorage.getItem('alba-demo-v2'))
  if(legacy&&Number.isInteger(legacy.i)&&template[legacy.i]&&/^\d{4}-\d\d-\d\d$/.test(legacy.date)&&legacy.date>=today()&&allTimes.includes(legacy.time)){
   data.visits=data.visits.filter(a=>a.date!==legacy.date||a.time!==legacy.time)
   data.visits.push({...legacy,id:'web',status:0,alias:'Visitante web'})
  }
 }catch{}
 return data
}
let db=initial()
function published(i){return db.catalog[i]?.live}
function sync(){
 services.splice(0,services.length,...db.catalog.map(c=>c.data.map(esc)))
 saved=db.visits.find(a=>a.id==='web'&&active(a)&&a.date>=today())||null
}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(db));cached=true}catch{cached=false}
 sync()
}
persist()
function valid(c){
 return c&&Number.isInteger(c.i)&&!!services[c.i]&&/^\d{4}-\d\d-\d\d$/.test(c.date)&&iso(dateOf(c.date))===c.date&&allTimes.includes(c.time)
}
function save(c){
 db.visits=db.visits.filter(a=>a.id!=='web')
 if(c)db.visits.push({...c,id:'web',alias:'Visitante web',status:0})
 persist();refresh()
}
function planned(date){return db.overrides[date]??db.week[weekday(date)]}
function available(date,skip=''){
 if(!date)return []
 const taken=db.visits.filter(a=>a.date===date&&a.id!==skip&&a.status!==3)
 return planned(date).filter(t=>!taken.some(a=>a.time===t))
}
function firstFree(from){
 for(let d=from;d<=end;d=move(d,1))if(available(d).length)return d
 return ''
}
function refresh(){
 start=move(today(),1);end=move(start,89)
 const first=firstFree(start)
 $('soon').textContent=first?format(first,{weekday:'short',day:'numeric',month:'short'})+' · '+available(first)[0]+' h':'Sin horas disponibles'
 $('mine').classList.toggle('filled',!!saved)
 const days=[1,2,3,4,5,6,0].filter(i=>db.week[i].length).map(i=>weekdays[i].slice(0,3))
 $('weekly').textContent=days.length?days.join(' · ')+' | Horarios según agenda':'Atención según disponibilidad'
}
function book(i=general,edit=false){
 refresh()
 const date=edit&&saved&&saved.date>=start&&saved.date<=end&&available(saved.date).length?saved.date:firstFree(start)
 if(!date){draft=null;return show('Sin disponibilidad','<div class="panel"><small>Alba · Demo</small><h2>Sin horas disponibles</h2><p>No hay cupos en los próximos 90 días. Puedes consultar por nuevas fechas.</p><button class="primary" onclick="whatsapp()">Consultar por WhatsApp</button></div>')}
 draft={i:published(i)?i:general,date,time:''}
 month=date.slice(0,7)+'-01'
 calendar()
}

function catalogView(){
 $('filters').replaceChildren();$('zones').replaceChildren()
 tabs('filters',['Todos','Expresión','Perfil y volumen','Piel'],(k,name)=>{
 $('grid').innerHTML=services.map(([title,price,zone,group],i)=>i===general||!published(i)||k&&group!==name?'':'<button class="card" onclick="detail('+i+')">'+pic(i)+'<small>'+zone+'</small><h3>'+title+'</h3><span class="price">Desde $'+price+' CLP</span></button>').join('')||'<p>No hay tratamientos disponibles en esta categoría.</p>'
})

 const ids=services.map((_,i)=>i).filter(i=>published(i)&&i!==general).concat(general)
 const points=[[51,26],[52,58],[68,47],[52,65],[34,46],[51,48]]
 $('markers').innerHTML=points.map(([x,y],i)=>published(i)?'<button aria-label="'+services[i][2]+'" class="marker" data-zone="'+i+'" style="left:'+x+'%;top:'+y+'%"></button>':'').join('')
 $('markers').onclick=e=>{if(e.target.dataset.zone)$('zones').children[ids.indexOf(Number(e.target.dataset.zone))].click()}
 tabs('zones',ids.map(i=>services[i][2]),k=>{
  const i=ids[k]
  Array.from($('markers').children).forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.zone)===i))
  $('zoneInfo').innerHTML='<h3>'+services[i][0]+'</h3><p>'+services[i][4]+'</p>'
  $('fromZone').onclick=()=>book(i)
 })
}
catalogView()
refresh()
function detail(i){
 const [name,price,zone,,info,q]=services[i]
 show(name,'<div class="detailPic">'+pic(i)+'</div><div class="panel"><small>'+zone+'</small><h2>'+name+'</h2><b>Desde $'+price+' CLP</b><p>'+info+'</p><div class="note"><small>Para conversar en consulta</small>'+q+'</div><p>La evaluación es gratuita. El procedimiento se cotiza y agenda por separado.</p><button class="primary" onclick="book('+i+')">Agendar evaluación '+icon('arrow')+'</button></div>','detail')
}
function gallery(i){
 const room=i===2?'Sala de atención':'Recepción'
 show(room,'<div class="panel"><h3>'+room+'</h3><div class="studio '+(i===2?'room':'reception')+'"></div><button class="text" onclick="gallery('+(3-i)+')">'+(i===2?'Ver recepción':'Ver sala de atención')+' '+icon('arrow')+'</button></div>')
}
function options(i){return [general,...services.map((_,k)=>k).filter(k=>k!==general&&(published(k)||k===i))].map(k=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+services[k][0]+'</option>').join('')}
function whatsapp(){
 show('WhatsApp','<div class="panel"><small>WhatsApp · Vista previa</small><h2>Consulta a Alba</h2><label>Motivo de consulta<select id="interest">'+options(general)+'</select></label><div id="message" class="note"></div><p>Simulación de contacto. No se enviará ningún mensaje.</p><button class="primary" id="go">Ver agenda '+icon('arrow')+'</button></div>')
 $('interest').onchange=()=>{
  const i=Number($('interest').value)
  $('message').textContent='¡Hola, Alba! Me interesa '+(i===general?'una evaluación inicial':db.catalog[i].data[0].toLowerCase())+'. ¿Qué horarios tienen disponibles?'
  $('go').onclick=()=>book(i)
 }
 $('interest').onchange()
}


function steps(n){
 return '<div class="steps">'+['Horario','Revisión','Confirmación'].map((s,i)=>`<span class="${n>i?'done':n===i?'current':''}"><b>${n>i?icon('check'):i+1}</b>${s}</span>`).join('')+'</div>'
}
function side(){
 return `<aside><small>Alba · Agenda de muestra</small><h2>${saved?'Cambiar mi cita':'Agenda tu visita'}</h2>
 <div class="host"><div class="studio portrait"></div><div><b>Emilia</b><br>Estudio Alba</div></div>
 <label>Motivo de consulta<select id="service" onchange="draft.i=Number(this.value)">${options(draft.i)}</select></label>
 <div class="facts"><span>${icon('clock')}20 minutos · Sin costo</span><span>${icon('pin')}Presencial en Providencia</span></div>
 <p>La hora corresponde a una evaluación inicial. El procedimiento se agenda por separado.</p>
 ${saved?'<div class="prior">Cita actual · <b>'+dayText(saved.date)+' · '+saved.time+'</b> · Se conserva hasta confirmar el cambio.</div>':''}</aside>`
}
function calendar(){
 show('Agenda de evaluación',side()+`<div class="planner">${steps(0)}
 <div class="row planTitle"><h3>Elige día y hora</h3><button class="jump" onclick="jump()">Primera hora libre</button></div>
 <div class="schedule">
 <div class="dates"><div class="row"><button class="monthNav" id="prev" aria-label="Mes anterior" onclick="changeMonth(-1)">${icon('left')}</button><b id="month" aria-live="polite"></b><button class="monthNav" id="next" aria-label="Mes siguiente" onclick="changeMonth(1)">${icon('right')}</button></div>
 <div id="days" role="group" aria-label="Días disponibles"></div>
 <div class="legend"><span>Disponible</span><span>Sin cupos</span></div>
 <p>Hora de Santiago de Chile</p></div>
 <div id="slots" aria-live="polite"></div></div>
 <div class="bar"><div id="picked" aria-live="polite"></div><button class="primary" id="continue" disabled onclick="review()">Continuar ${icon('arrow')}</button></div>
 </div>`,'agenda')
 renderMonth()
}
function shifted(n){
 const d=dateOf(month);d.setUTCMonth(d.getUTCMonth()+n);return iso(d)
}
function changeMonth(n){
 month=shifted(n)
 draft.date=firstFree(month<start?start:month);if(draft.date>=shifted(1))draft.date=''
 if(draft.date>end)draft.date=''
 draft.time=''
 renderMonth()
}
function jump(){
 if(!firstFree(start))return book()
 draft.date=firstFree(start);draft.time=available(draft.date)[0]
 month=draft.date.slice(0,7)+'-01'
 renderMonth()
}
function renderMonth(){
 $('month').textContent=monthText(month)
 $('prev').disabled=month<=start
 $('next').disabled=shifted(1)>end
 let html=['Lu','Ma','Mi','Ju','Vi','Sá','Do'].map(s=>'<span>'+s+'</span>').join('')
 html+='<span></span>'.repeat((dateOf(month).getUTCDay()+6)%7)
 const after=shifted(1)
 for(let d=month;d<after;d=move(d,1)){
  const enabled=d>=start&&d<=end&&available(d).length
  html+=`<button data-date="${d}" aria-label="${dayText(d)}" ${enabled?'':'disabled'}>${Number(d.slice(-2))}</button>`
 }
 $('days').innerHTML=html
 $('days').onclick=e=>{
  const d=e.target.dataset.date
  if(!d||e.target.disabled)return
  draft.date=d;draft.time=''
  renderSlots()
  if(matchMedia('(max-width:620px)').matches)modalEl.scrollTo({top:modalEl.scrollHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 renderSlots()
}
function renderSlots(){
 for(const b of $('days').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.date===draft.date)
 const list=available(draft.date)
 let html=draft.date?'<b>'+dayText(draft.date)+'</b>':'<p>Este mes no tiene horas libres.</p>'
 for(const am of [true,false]){
  const group=list.filter(t=>(t<'13:00')===am)
  if(group.length)html+=`<div class="period">${icon(am?'sun':'sunset')}${am?'Mañana':'Tarde'}</div><div class="hours">${group.map(t=>'<button aria-pressed="false">'+t+'</button>').join('')}</div>`
 }
 $('slots').innerHTML=html
 $('slots').onclick=e=>{
  if(e.target.tagName!=='BUTTON')return
  draft.time=e.target.textContent
  picked()
 }
 picked()
}
function picked(){
 for(const b of $('slots').querySelectorAll('button'))b.setAttribute('aria-pressed',b.textContent===draft.time)
 $('picked').innerHTML=draft.time?'<b>'+dayText(draft.date)+'</b><br>'+draft.time+' h · 20 min':'Selecciona una hora para continuar'
 $('continue').disabled=!draft.time
}
function ticket(c){
 return `<div class="ticket"><div>${icon('calendar')}<div><b>${dayText(c.date)} de ${c.date.slice(0,4)}</b><br>${c.time} – ${c.time.slice(0,3)}${Number(c.time.slice(3))+20} h · Santiago</div></div>
 <div>${icon('flower')}<div><b>${services[c.i][0]}</b><br>Evaluación con Emilia · Sin costo</div></div>
 <div>${icon('pin')}<div><b>Alba Estudio Facial</b><br>Providencia, Santiago</div></div></div>`
}
function review(){
 if(!valid(draft)||!available(draft.date).includes(draft.time))return
 show('Revisar cita',`<div class="panel">${steps(1)}<h2>Revisa tu cita</h2>${ticket(draft)}
 ${saved?'<p class="prior">Se reemplazará la cita del '+dayText(saved.date)+' a las '+saved.time+' h.</p>':''}
 <p>Esta reserva es de prueba. Solo se guarda en este navegador y no genera una cita real.</p>
 <div class="row"><button class="text" onclick="calendar()">Editar</button><button class="primary" id="confirm" onclick="confirmBooking()">${saved?'Confirmar cambio':'Confirmar reserva'} ${icon('check')}</button></div></div>`,'summary')
}
function confirmBooking(){
 if(!published(draft.i)||!available(draft.date).includes(draft.time))return book()
 if(draft.date<=today()){book(draft.i);if($('picked'))$('picked').textContent='Elige una fecha vigente.';return}
 const replacing=!!saved;save({...draft});manage(replacing?'Cambio confirmado':'Reserva confirmada')
}
function manage(title=''){
 if(!saved&&db.visits.some(a=>a.id==='web'&&a.status===3))return show('Cita cancelada','<div class="panel"><small>Mi cita · Demo</small><h2>Tu cita fue cancelada</h2><p>El estudio canceló esta reserva. Puedes elegir otra hora.</p><button class="primary" onclick="book()">Ver horarios</button></div>');
 if(!saved)return show('Mi cita','<div class="panel"><small>Mi cita · Demo</small><h2>Tu agenda está libre</h2><p>Aquí aparecerá tu próxima evaluación. Podrás revisar la fecha, cambiar la hora o cancelar la reserva.</p><button class="primary" onclick="book()">Buscar horario '+icon('arrow')+'</button></div>')
 show('Mi cita',`<div class="panel">${title?steps(2):'<small>Mi cita · Demo</small>'}
 <h2>${title||'Tu próxima visita'}</h2>
 <div class="status">${icon('check')} ${states[saved.status]} · Simulación sin validez real</div>${ticket(saved)}
 <p>${cached?'Puedes volver a «Mi cita» desde este navegador. Si descargas el evento (.ics), los cambios posteriores no se sincronizan.':'El almacenamiento está desactivado. Esta cita solo estará disponible hasta recargar la página.'}</p>
 <div class="actions"><button class="primary" onclick="downloadIcs()">${icon('calendar')} Guardar en calendario</button><button class="outline" onclick="book(saved.i,true)">Reprogramar</button></div>
 <button class="cancel" onclick="cancelPrompt()">Cancelar cita</button></div>`,'summary')
}
function cancelPrompt(){
 show('Cancelar cita',`<div class="panel"><small>Alba · Demo</small><h2>¿Cancelar tu cita?</h2>${ticket(saved)}<p>Esta acción borra la reserva de este navegador. Si importaste el evento a tu calendario, elimínalo allí también.</p><div class="row"><button class="text" onclick="manage()">Conservar</button><button class="primary" onclick="removeAppointment()">Sí, cancelar</button></div></div>`)
}
function removeAppointment(){
 save(null)
 show('Cita cancelada','<div class="panel"><small>Alba · Demo</small><h2>Cita cancelada</h2><p>Ya no tienes una reserva activa.</p><button class="primary" onclick="modal.close()">Listo</button></div>')
}
function downloadIcs(){
 const local=Date.parse(saved.date+'T'+saved.time+':00Z')
 const chile=new Date(local).toLocaleTimeString('en-GB',{timeZone:tz,hourCycle:'h23'})
 const utc=2*local-Date.parse(saved.date+'T'+chile+'Z')
 const stamp=t=>new Date(t).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dito Labs//Alba Demo//ES','BEGIN:VEVENT','UID:alba-'+utc+'@alba.invalid','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(utc),'DTEND:'+stamp(utc+1200000),'SUMMARY:Alba - Evaluación de muestra (DEMO)','DESCRIPTION:Simulación de portafolio. Sin validez real.','TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}))
 a.download='Alba-demo-'+saved.date+'.ics';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}



// Panel de administración local de demostración
const pro=$('backoffice')
const sections=['Citas','Horarios','Tratamientos']
const symbols=['calendar','clock','flower']
const money=n=>Number(n).toLocaleString('es-CL')
const labels=['Confirmadas','Pendientes','Atendidas','Canceladas']
const records=()=>db.visits.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
const countFor=d=>db.visits.filter(a=>a.date===d&&a.status!==3).length
const weekStart=d=>move(d,-((weekday(d)+6)%7))
const initialDay=()=>saved?.date||today()
let focusDay=initialDay(),scope=saved?'day':'week',filterState='',query='',section=0,exception=false,chosenDay=2,specialDay=start,toastTimer
function notify(message){
 clearTimeout(toastTimer)
 $('toast').textContent=cached?message:'Sin almacenamiento local. Cambios solo para esta sesión.'
 $('toast').hidden=false
 toastTimer=setTimeout(()=>$('toast').hidden=true,3200)
}
function commit(message){
 persist();refresh();catalogView()
 modalEl.close()
 draw()
 notify(message)
}
function route(){
 const hash=location.hash
 const on=hash==='#admin'||hash==='#horarios'||hash==='#catalogo'
 if(modalEl.open)modalEl.close()
 const changed=pro.hidden===on
 document.body.classList.toggle('proMode',on)
 pro.hidden=!on
 if(on){
  section=['#admin','#horarios','#catalogo'].indexOf(hash)
  if(changed){focusDay=initialDay();scope=saved?'day':'week';filterState=query=''}
  draw()
  scrollTo(0,0)
 }else if(changed){
  refresh();catalogView()
  const dest=document.getElementById(hash.slice(1))
  if(dest)dest.scrollIntoView()
  else scrollTo(0,0)
 }
 document.title=on?'Alba · '+sections[section]+' | Panel demo':'Alba · Estudio de estética facial en Providencia | Demo'
}
function draw(){
 if(pro.hidden)return
 const add=section===0?'Nueva cita':section===2?'Nuevo tratamiento':''
 pro.innerHTML=`<div class="rail"><a class="brand" href="#admin">${icon('flower')}alba.</a>
 <small>Panel profesional</small>
 <div class="railLinks">${sections.map((name,i)=>`<a href="#${['admin','horarios','catalogo'][i]}" ${section===i?'aria-current="page"':''}>${icon(symbols[i])}${name}</a>`).join('')}</div>
 <div class="railBottom"><div class="host"><div class="studio portrait"></div><div><b>Emilia</b><br>Estudio Alba</div></div><button onclick="resetPrompt()">Restaurar demo</button></div></div>
 <div class="desk">
 <div class="row proTop"><span class="demoPill">Demo local</span><button class="resetMobile" onclick="resetPrompt()">Restaurar</button><a href="#inicio">Ver sitio ${icon('up')}</a></div>
 <div class="row heading"><div><small>${['Agenda de evaluaciones','Disponibilidad','Catálogo público'][section]}</small><h1>${['Mis citas','Horarios','Tratamientos'][section]}</h1></div>
 ${add?`<button class="primary" onclick="${section?'treatmentForm()':'appointmentForm()'}">＋ ${add}</button>`:''}</div>
 <div id="workspace"></div>
 <div class="footnote">${cached?'Datos de muestra guardados en este navegador.':'Almacenamiento desactivado. Los cambios se perderán al recargar.'} Usa solo datos ficticios.</div></div>`
 ;[appointments,hoursPage,treatments][section]()
}
function resetPrompt(){
 show('Restaurar demo',`<div class="panel"><small>Panel profesional</small><h2>¿Restaurar la demo?</h2><p>Las citas, horarios y tratamientos de este navegador volverán a los ejemplos iniciales. Se perderán los cambios y la reserva web de prueba.</p><div class="row"><button class="text" onclick="modal.close()">Volver</button><button class="primary" onclick="resetDemo()">Restaurar demo</button></div></div>`)
}
function resetDemo(){
 db=sample();saved=null;focusDay=initialDay();scope='week';filterState=query='';exception=false;chosenDay=2;specialDay=start
 commit('Datos de muestra restaurados')
}
function range(){
 const monday=weekStart(focusDay)
 return Array.from({length:7},(_,i)=>move(monday,i))
}
function appointments(){
 const days=range(),visits=db.visits.filter(a=>days.includes(a.date)),occupied=visits.filter(a=>a.status!==3).length
 const free=days.reduce((n,d)=>n+available(d).length,0)
 const metrics=[['Citas de la semana',occupied],['Por confirmar',visits.filter(a=>a.status===1).length],['Cupos sin reservar',free],['Ocupación',Math.round(100*occupied/Math.max(1,free+occupied))+'%']]
 $('workspace').innerHTML=`<div class="metrics">${metrics.map(([name,n])=>`<div><span>${name}</span><b>${n}</b></div>`).join('')}</div>
 <div class="sheet">
 <div class="row weekBar"><div class="row"><button class="monthNav" aria-label="Semana anterior" onclick="shiftWeek(-7)">${icon('left')}</button><b>${dayShort(days[0])} – ${dayShort(days[6])} · ${days[6].slice(0,4)}</b><button class="monthNav" aria-label="Semana siguiente" onclick="shiftWeek(7)">${icon('right')}</button></div>
 <div class="tools"><button class="outline" onclick="goDay(today())">Hoy</button><input type="date" aria-label="Ir a fecha" value="${focusDay}" onchange="if(this.value)goDay(this.value)"></div></div>
 <div class="week">${days.map(d=>`<button onclick="goDay('${d}')" aria-pressed="${scope==='day'&&d===focusDay}" class="${d===today()?'isToday':''}"><span>${weekdays[weekday(d)].slice(0,3)}</span><b>${Number(d.slice(-2))}</b><small>${countFor(d)?countFor(d)+' cita'+(countFor(d)>1?'s':''):planned(d).length?'Libre':'Cerrado'}</small></button>`).join('')}</div>
 <div class="tools listTools"><select aria-label="Período" id="scope" onchange="scope=this.value;appointments()"><option value="day">Día elegido</option><option value="week">Semana completa</option><option value="all">Todas las fechas</option></select>
 <select id="state" aria-label="Estado" onchange="filterState=this.value;list()"><option value="">Todo estado</option>${labels.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select>
 <input id="search" type="search" aria-label="Buscar citas" placeholder="Buscar nombre o tratamiento" value="${esc(query)}" oninput="query=this.value;list()"></div>
 <div id="list"></div></div>`
 $('scope').value=scope;$('state').value=filterState;list()
}
function goDay(d){focusDay=d;scope='day';appointments()}
function shiftWeek(n){focusDay=move(focusDay,n);scope='week';appointments()}
function list(){
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const days=range()
 const rows=records().filter(a=>(scope==='all'||(scope==='day'?focusDay===a.date:days.includes(a.date)))&&(filterState===''||Number(filterState)===a.status)&&clean(a.alias+' '+db.catalog[a.i].data[0]).includes(clean(query.trim())))
 $('list').innerHTML=`<div class="appointment titles"><span>Fecha y hora</span><span>Paciente</span><span>Consulta</span><span>Estado</span><span></span></div>`+rows.map(a=>`<button class="appointment" onclick="appointmentForm('${a.id}')"><span><b>${a.time}</b> · ${dayShort(a.date)}</span><span>${esc(a.alias)}${a.id==='web'?' <small>Web</small>':''}</span><span>${services[a.i][0]}</span><span class="badge s${a.status}">${states[a.status]}</span>${icon('right')}</button>`).join('')+(!rows.length?'<div class="empty">No hay citas para esta selección.</div>':'')
}
function appointmentForm(id){
 const a=db.visits.find(v=>v.id===id)
 let date=a?.date||(focusDay>=today()?focusDay:today())
 if(!a&&!available(date).some(t=>date>today()||t>nowTime()))date=firstFree(start)||date
 const web=id==='web'
 const opts=options(a?.i??general)
 show('Gestionar cita',`<form class="panel editor" id="visitForm"><small>Evaluación · 20 minutos</small><h2>${a?'Editar cita':'Nueva cita'}</h2>
 <label>Alias de muestra<input id="alias" required maxlength="40" placeholder="Ej. Sofía R." value="${esc(a?.alias||'')}" ${web?'readonly':''}></label>
 <label>Motivo<select id="reason">${opts}</select></label>
 <div class="fieldPair"><label>Fecha<input type="date" required id="vdate" value="${date}" min="${date<today()?date:today()}" max="${end}"></label><label>Hora<select id="vtime"></select></label></div>
 <label>Estado<select id="vstatus">${states.map((s,i)=>`<option value="${i}" ${(a?.status??0)===i?'selected':''}>${s}</option>`).join('')}</select></label>
 <p>${web?'Esta cita también aparece en «Mi cita» del sitio.':'Usa un nombre ficticio. No se enviarán mensajes.'}</p>
 <div class="error" id="error" role="alert"></div>
 <div class="row">${a&&active(a)?'<button type="button" class="cancel" id="cancelVisit">Cancelar cita</button>':'<button type="button" class="text" onclick="modal.close()">Volver</button>'}<button class="primary" type="submit">Guardar cita</button></div></form>`)
 function choices(){
  const d=$('vdate').value
  const slots=d?available(d,id).filter(t=>d>today()||(d===today()&&t>nowTime())):[]
  if(a&&a.date===d&&a.status!==3&&!slots.includes(a.time))slots.push(a.time)
  $('vtime').innerHTML=slots.length?slots.sort().map(t=>`<option ${a?.time===t?'selected':''}>${t}</option>`).join(''):'<option value="">Sin cupos</option>'
  $('error').textContent=slots.length?'':'Elige otra fecha o habilita horarios para este día.'
 }
 choices();$('vdate').onchange=choices
 if($('cancelVisit'))$('cancelVisit').onclick=()=>{$('vstatus').value='3';$('error').textContent='Guarda para confirmar la cancelación.'}
 $('visitForm').onsubmit=e=>{
  e.preventDefault()
  const alias=$('alias').value.trim(),date=$('vdate').value,time=$('vtime').value,status=Number($('vstatus').value),i=Number($('reason').value)
  const same=a&&a.date===date&&a.time===time&&a.status!==3
  const fail=m=>$('error').textContent=m
  if(!alias)return fail('Ingresa un alias de muestra.')
  if(!time||(!same&&!available(date,id).includes(time)))return fail('Elige una hora disponible.')
  if(!same&&(date<today()||date===today()&&time<=nowTime()))return fail('Elige un horario futuro.')
  if(!a&&status===3)return fail('Elige un estado activo para crear una cita.')
  if(status===2&&(date>today()||date===today()&&time>nowTime()))return fail('Solo puedes marcar como atendida una cita que ya comenzó.')
  const data={alias,date,time,i,status}
  if(a)Object.assign(a,data)
  else db.visits.push({...data,id:'v'+Date.now()})
  focusDay=date;scope='day';query=filterState=''
  commit(status===3?'Cita cancelada':'Cita guardada')
 }
}


function hoursPage(){
 const current=exception?planned(specialDay):db.week[chosenDay]
 const occupied=db.visits.filter(a=>active(a)&&a.date>=today()&&(exception?a.date===specialDay:weekday(a.date)===chosenDay&&!db.overrides[a.date]))
 const locked=new Set(occupied.map(a=>a.time))
 const exceptions=Object.keys(db.overrides).filter(d=>d>=today()).sort()
 $('workspace').innerHTML=`<div class="modeTabs"><button aria-pressed="${!exception}" onclick="exception=false;hoursPage()">Semana habitual</button><button aria-pressed="${exception}" onclick="exception=true;hoursPage()">Fechas especiales</button></div>
 <div class="scheduleAdmin"><div class="sheet dayList">
 ${exception?`<label>Fecha especial<input type="date" id="special" min="${today()}" max="${end}" value="${specialDay}" onchange="if(this.value&&this.validity.valid){specialDay=this.value;hoursPage()}"></label><p>Las fechas especiales tienen prioridad sobre la semana habitual.</p>
 ${exceptions.map(d=>`<button aria-pressed="${specialDay===d}" onclick="specialDay='${d}';hoursPage()">${dayShort(d)}<span>${db.overrides[d].length?db.overrides[d].length+' cupos':'Cerrado'}</span></button>`).join('')}`:
 [1,2,3,4,5,6,0].map(i=>`<button aria-pressed="${chosenDay===i}" onclick="chosenDay=${i};hoursPage()">${weekdays[i]}<span>${db.week[i].length?db.week[i].length+' cupos':'Cerrado'}</span></button>`).join('')}
 </div><div class="sheet hourEditor"><h3>${exception?dayText(specialDay):weekdays[chosenDay]}</h3>
 <p>Selecciona las horas de inicio. Cada evaluación dura 20 minutos. La agenda pública muestra los próximos 90 días desde mañana, en hora de Santiago.</p>
 <div class="tools"><button onclick="bulkHours(1)">Seleccionar todo</button><button onclick="bulkHours(0)">Cerrar día</button>${exception&&db.overrides[specialDay]?'<button onclick="restoreDay()">Usar semana habitual</button>':''}</div>
 ${[0,1].map(k=>`<small>${k?'Tarde':'Mañana'}</small><div class="timeGrid">${allTimes.filter(t=>k?t>='13:00':t<'13:00').map(t=>`<button class="timeChoice" aria-pressed="${current.includes(t)||locked.has(t)}" ${locked.has(t)?'disabled title="Hay una cita en este horario"':''} onclick="this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')!=='true');hourCount()">${t}</button>`).join('')}</div>`).join('')}
 <p>${locked.size?'Las horas rayadas tienen citas activas. Reprograma o cancela esas citas antes de quitarlas.':'Para dejar el día sin atención, pulsa «Cerrar día» y guarda.'}</p>
 <div class="row"><span id="hourCount"></span><button class="primary" onclick="storeHours()">Guardar horarios</button></div></div></div>`
 hourCount()
}
function hourCount(){
 const selected=Array.from(pro.querySelectorAll('.timeChoice[aria-pressed=true]'),el=>el.textContent)
 $('hourCount').textContent=selected.length?selected.length+' cupos':'Día cerrado'
 return selected
}
function bulkHours(on){
 for(const b of pro.querySelectorAll('.timeChoice:enabled'))b.setAttribute('aria-pressed',!!on)
 hourCount()
}
function restoreDay(){
 const normal=db.week[weekday(specialDay)]
 if(db.visits.some(a=>active(a)&&a.date===specialDay&&!normal.includes(a.time)))return notify('Reprograma las citas que quedan fuera del horario habitual.')
 delete db.overrides[specialDay];commit('Se aplicó el horario habitual')
}
function storeHours(){
 const hours=hourCount()
 if(exception)db.overrides[specialDay]=hours
 else db.week[chosenDay]=hours
 commit('Horarios actualizados en la agenda pública')
}
function treatments(){
 const items=db.catalog.map((c,i)=>({c,i})).filter(({i})=>i!==general)
 $('workspace').innerHTML=`<div class="sheet catalogAdmin"><div class="row"><b>${items.filter(({c})=>c.live).length} publicados de ${items.length}</b><a href="#tratamientos">Ver catálogo ↗</a></div>
 ${items.map(({c,i})=>`<div class="treatmentLine">${pic(i)}<div><b>${services[i][0]}</b><span>${services[i][2]} · ${services[i][3]}</span></div>
 <div>Desde $${services[i][1]}</div><button class="switch" aria-pressed="${c.live}" aria-label="Publicar ${services[i][0]}" onclick="toggleLive(${i})"><i></i>${c.live?'Publicado':'Oculto'}</button><button class="outline" onclick="treatmentForm(${i})">Editar</button></div>`).join('')}</div><p class="tip">Ocultar un tratamiento lo retira del catálogo, la guía y las nuevas reservas. Las citas existentes se conservan.</p>`
}
function toggleLive(i){
 const c=db.catalog[i];c.live=!c.live
 commit(c.live?'Tratamiento publicado':'Tratamiento oculto')
}
function treatmentForm(i){
 const c=db.catalog[i]||{data:['','','','Piel','','¿Qué alternativas hay para mi caso?'],live:true,photo:0}
 const [name,price,zone,category,info,q]=c.data.map(esc)
 show('Editar catálogo',`<form class="panel editor" id="tform"><small>Catálogo de Alba</small><h2>${i==null?'Nuevo tratamiento':'Editar tratamiento'}</h2>
 <label>Nombre<input id="tname" required maxlength="46" value="${name}"></label>
 <div class="fieldPair"><label>Precio desde (CLP)<input type="number" min="1" max="99999999" step="1" required id="tprice" value="${price.replaceAll('.','')}"></label>
 <label>Categoría<select id="category">${['Expresión','Perfil y volumen','Piel'].map(t=>`<option ${t===category?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <label>Zona de consulta<input id="tzone" required maxlength="32" value="${zone}"></label>
 <label>Descripción<textarea required id="tinfo" maxlength="420" rows="3">${info}</textarea></label>
 <label>Pregunta para la consulta<input required maxlength="150" id="tq" value="${q}"></label>
 <label>Fotografía de portada</label>
 <div class="photos">${template.slice(0,6).map((s,k)=>`<button type="button" aria-label="${s[2]}" aria-pressed="${c.photo===k}" onclick="photoChoice(${k})">${previewPhoto(k)}</button>`).join('')}</div>
 <label class="check"><input type="checkbox" id="live" ${c.live?'checked':''}> Publicar en el sitio</label>
 <div id="error" class="error" role="alert"></div>
 <button type="submit" class="primary">Guardar tratamiento</button></form>`,'summary')
 $('tform').onsubmit=e=>{
  e.preventDefault()
  const data=[$('tname').value.trim(),money($('tprice').value),$('tzone').value.trim(),$('category').value,$('tinfo').value.trim(),$('tq').value.trim()]
  if(data.some(s=>!s))return $('error').textContent='Completa todos los campos.'
  if(db.catalog.some((entry,n)=>n!==i&&entry.data[0].toLowerCase()===data[0].toLowerCase()))return $('error').textContent='Ya existe un tratamiento con ese nombre.'
  const photo=Array.from(document.querySelectorAll('.photos button')).findIndex(b=>b.getAttribute('aria-pressed')==='true')
  db.catalog[i??db.catalog.length]={data,photo,live:$('live').checked}
  commit('Tratamiento guardado')
 }
}
function photoChoice(k){
 Array.from(document.querySelectorAll('.photos button')).forEach((b,n)=>b.setAttribute('aria-pressed',n===k))
}
window.addEventListener('hashchange',route)
window.addEventListener('storage',event=>{
 if(event.key!==key||!event.newValue)return
 db=JSON.parse(event.newValue);sync();refresh();catalogView()
 if(modalEl.open)modalEl.close()
 draw();notify('Datos actualizados desde otra pestaña')
})
route()

