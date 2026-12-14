'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icons = {
 arrow:'M4 12h16m-7-7 7 7-7 7',
 left:'M20 12H4m7-7-7 7 7 7',
 up:'M5 19 19 5M6 5h13v13',
 heart:'M20.8 4.6A5.6 5.6 0 0 0 12 6.1a5.6 5.6 0 0 0-8.8-1.5c-3 3-2.1 7 .4 9.3L12 22l8.4-8.1c2.5-2.3 3.4-6.3.4-9.3Z',
 menu:'M3 6h18M3 12h18M3 18h18',
 close:'M5 5l14 14M19 5 5 19',
 building:'M2 22h20M5 22V5l11-3v20M16 9h4v13M9 8h3M9 12h3M9 16h3M10 22v-3',
 people:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 4a4 4 0 0 1 0 7m1 4a5 5 0 0 1 4 5v1',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M8 14h.4m3.6 0h.4m3.6 0h.4M8 17h.4m3.6 0h.4',
 file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.4',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 reset:'M3 4v6h6M4 9a9 9 0 1 1 0 7'
};
function icon(key){return '<i data-i="'+key+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg></i>'}
$$('i[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const ext=(url,label)=>'<a class="textlink" href="'+url+'" target="_blank" rel="noopener">'+label+icon('up')+'</a>';
const dialog=$('dialog');
let lastTrigger;
function show(title,body,kicker='CDCPDA'){
 if(!dialog.open)lastTrigger=document.activeElement;
 $('#content').innerHTML='<div class="eyebrow">'+kicker+'</div><h2 id="dialogTitle" tabindex="-1">'+title+'</h2>'+body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('#dialogTitle').focus({preventScroll:true});
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{lastTrigger?.focus({preventScroll:true});$('#content').replaceChildren()};
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('.menu').setAttribute('aria-expanded',String(open));
 $('.menu').innerHTML=icon(open?'close':'menu');
 if(open)$('#nav a').focus();
}
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus()};
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.menu').focus()}
});
document.addEventListener('click',e=>{
 if(!e.composedPath().includes($('.menu'))&&$('#nav').classList.contains('open'))menu(false);
 const action=e.target.closest('[data-open]')?.dataset.open;
 if(action==='records')show('Public records','<p>Read board materials from the authority’s official archives.</p>'+ext('https://centraldistrictcpda.org/meeting-agenda/','Meeting agendas')+ext('https://centraldistrictcpda.org/elementor-16/','Meeting minutes')+ext('https://centraldistrictcpda.org/contact/','Request a public record'));
 if(action==='give')show('Support the center','<p>Choose how you’d like to give. These links leave the demo and open the real donation pages linked by CDCPDA.</p>'+ext('https://www.seattleparksfoundation.org/project/central-district-community-preservation-and-development-authority/','One-time gift via Seattle Parks Foundation')+ext('https://www.classy.org/campaign/cdcpda-recurring-giving-campaign/c674860','Monthly gift via Classy'));
});
function route(){
 const page=$$('.page').find(p=>'#'+p.id===location.hash)||$('#home');
 if(dialog.open)dialog.close();
 $$('.page').forEach(p=>p.hidden=p!==page);
 $$('nav a').forEach(a=>{
   if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 });
 document.title=page.querySelector('h1').textContent.replace('McKinneyCenter','McKinney Center')+' | CDCPDA demo';
 if(location.hash)$('#main').focus({preventScroll:true});
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
const slides=[
 ['11.jpeg','The McKinney Center','The McKinney Center among trees in Seattle'],
 ['16.jpg','Community gathering','Neighbors gathered inside the center'],
 ['2.jpg','The Central District','Aerial view of the building and neighborhood']
];
let slide=0;
function changeSlide(step){
 slide=(slide+step+slides.length)%slides.length;
 const [file,title,alt]=slides[slide];
 $('#slide').src='assets/'+file;$('#slide').alt=alt;
 $('#caption').textContent=title;
 $('#count').textContent='0'+(slide+1)+' / 03';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#slide').animate([{opacity:.45},{opacity:1}],{duration:320});
}
$('#prev').onclick=()=>changeSlide(-1);
$('#next').onclick=()=>changeSlide(1);
let startX;
$('.photo').ontouchstart=e=>startX=e.touches[0].clientX;
$('.photo').ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>65)changeSlide(dx<0?1:-1)};
const tenants=[
 ['Arms Around You','109','www.armsaroundyou.org'],
 ['Black Legacy Homeowners','111L','blacklegacyhomeowners.org'],
 ['Central Area Documentary Project Association','307','centralareadoc.org'],
 ['Complete Driving Experience','309','www.completedrivingexp.com'],
 ['Fresh Start','102, 103 & 106','freshstartps.org'],
 ['The IF Project','302, 303 & 311','www.theifproject.org'],
 ['Young Black Homeowners','305','www.youngblackhomeowners.net']
];
function directory(){
 const term=$('#search').value.toLowerCase().trim().replace(/^suite\s*/,'');
 $('#tenants').innerHTML=tenants.filter(([n,s])=>(n+' '+s).toLowerCase().includes(term)).map(([n,s,url])=>
 '<article class="tenant"><small>Suite '+s+'</small><h3>'+n+'</h3>'+ext('https://'+url,'Visit website')+'</article>').join('')||'<p>No matches. Try a name or a suite number.</p>';
}
$('#search').oninput=directory;
const events=[
 ['2026-12-16','December public board meeting','6–8 PM','The McKinney Center for Community & Economic Development'],
 ['2027-01-18','MLK Opportunity Fair','8:30–11:30 AM','See the official event listing for location and participation details.'],
 ['2027-02-17','February public board meeting','6–8 PM','Check the board agenda for meeting access.'],
 ['2027-03-17','March public board meeting','6–8 PM','Check the board agenda for meeting access.'],
 ['2027-04-21','April public board meeting','6–8 PM','Check the board agenda for meeting access.'],
 ['2027-05-19','May public board meeting','6–8 PM','Check the board agenda for meeting access.']
];
const displayDate=(date,options={dateStyle:'long'})=>new Date(date+'T12:00:00').toLocaleDateString('en-US',options);
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(new Date());
function listEvents(target,filter='all',limit=events.length){
 const matches=events.filter(([d,title])=>d>=today&&(filter==='all'||filter===(title.includes('board')?'board':'community')));
 $(target).innerHTML=matches.slice(0,limit).map(row=>{
  const [day,title,time]=row;
  return '<button class="event" data-event="'+events.indexOf(row)+'"><span class="day">'+displayDate(day,{month:'short'})+'<strong>'+day.slice(-2)+'</strong></span><span><b>'+title+'</b><small>'+displayDate(day,{weekday:'long',year:'numeric',month:'short',day:'numeric'})+' · '+time+'</small></span><span class="circle">'+icon('arrow')+'</span></button>';
 }).join('')||'<p>No upcoming listings here. Check the official calendar for new dates.</p>';
}
$$('.tabs button').forEach(b=>b.onclick=()=>{
 $$('.tabs button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
 listEvents('#calendar',b.dataset.filter);
});
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-event]');
 if(!item)return;
 const [day,title,time,place]=events[item.dataset.event];
 show(title,'<p>'+displayDate(day)+' · '+time+' Pacific</p><p>'+place+'</p>'+ext('https://centraldistrictcpda.org/events/','Confirm on official calendar'),'Community calendar');
});

// Illustrative inventory only. No connection to CDCPDA booking systems.
const rooms=[
 {name:'Community Hall',photo:3,max:120,rate:150,types:['Celebration','Presentation','Workshop'],features:'Flexible seating, two projection screens and space for a catered gathering.'},
 {name:'Workshop Studio',photo:1,max:24,rate:65,types:['Workshop','Meeting','Presentation'],features:'Daylight, movable tables and a presentation screen for group learning.'},
 {name:'Meeting Room',photo:5,max:10,rate:40,types:['Meeting','Workshop'],features:'A quiet setting with a shared table for small teams and one-on-one conversations.'}
];
const money=v=>'$'+v.toLocaleString('en-US');
const durations=Array.from({length:8},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' hour'+(i?'s':'')+'</option>').join('');
$('#hours').innerHTML=durations;$('#hours').value='2';$('#date').min=today;
const pref=()=>({type:$('#type').value,guests:$('#guests').value,date:$('#date').value,hours:$('#hours').value});
function renderRooms(){
 const {type,guests,hours}=pref();
 const found=rooms.filter(r=>(!type||r.types.includes(type))&&r.max>=Number(guests));
 $('#result').textContent=found.length+(found.length===1?' space':' spaces')+' for your event';
 $('#rooms').innerHTML=found.map(r=>'<article class="room"><img src="assets/room'+r.photo+'.jpg" alt="Illustrative interior of '+r.name+'"><section><h3>'+r.name+'</h3><small>Up to '+r.max+' guests · '+money(r.rate)+'/hour</small><p>'+r.features+'</p><div class="cost"><div><small>'+hours+' hr estimate</small><b>'+money(r.rate*hours)+'</b></div><button class="btn" data-room="'+rooms.indexOf(r)+'" aria-label="Inquire about '+r.name+'">Inquire '+icon('arrow')+'</button></div></section></article>').join('')||'<p>No space fits this group. Try another event type or reset the filters.</p>';
}
$('.filters').oninput=renderRooms;
$('#clear').onclick=()=>{
 ['type','guests','date'].forEach(id=>$('#'+id).value='');
 $('#hours').value='2';renderRooms();
};
$('#rooms').onclick=e=>{
 const btn=e.target.closest('[data-room]');
 if(!btn||!$('#date').reportValidity()||!$('#guests').reportValidity())return;
 inquiry(rooms[btn.dataset.room],pref());
};
function inquiry(room,values){
 show(room.name,'<p>Up to '+room.max+' guests · '+money(room.rate)+' per hour</p>'+
 '<form id="rental"><div class="formgrid">'+
 '<label>Event type<select name="type">'+room.types.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'+
 '<label>Guests<input type="number" name="guests" min="1" max="'+room.max+'" required></label>'+
 '<label>Preferred date<input name="date" type="date" min="'+today+'" required></label>'+
 '<label>Duration<select name="hours">'+durations+'</select></label></div>'+
 '<label>Setup notes (optional)<textarea name="notes" maxlength="300" placeholder="Seating, accessibility or equipment needs"></textarea></label>'+
 '<div class="total" aria-live="polite"></div><small>Sample rates only. The center has not confirmed this date. Your request stays in this demo.</small>'+
 '<div class="buttons"><button class="btn" type="submit">Review inquiry '+icon('arrow')+'</button></div></form>','Space rental preview');
 const form=$('#rental');
 for(const [key,val] of Object.entries(values))if(val)form.elements.namedItem(key).value=val;
 const estimate=()=>{
  const hrs=form.elements.hours.value;
  $('.total').innerHTML='<span>'+hrs+' hr × '+money(room.rate)+'</span><strong>'+money(room.rate*hrs)+' est.</strong>';
 };
 estimate();form.oninput=estimate;
 form.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  const summary=[room.name+' — '+data.type,displayDate(data.date)+' · '+data.guests+' guests',data.hours+' hr × '+money(room.rate)+' = '+money(room.rate*data.hours)+' estimated',data.notes.trim()].filter(Boolean).join('\n');
  show('Review your inquiry','<p id="summary"></p><p>This is a preview. No email will be sent and no space will be reserved.</p><div class="buttons"><button class="btn" id="preview">Finish demo '+icon('arrow')+'</button><button class="textlink" id="edit">Edit details</button></div>','Space rental preview');
  $('#summary').textContent=summary;
  $('#edit').onclick=()=>inquiry(room,data);
  $('#preview').onclick=()=>{
   show('Inquiry preview complete','<p>Your sample inquiry for '+room.name+' is ready. Nothing was submitted. To ask about real spaces and current rates, contact the center directly.</p>'+ext('https://centraldistrictcpda.org/contact/','Official contact page')+'<div class="buttons"><button id="done" class="btn">Back to spaces</button></div>','Demo only');
   $('#done').onclick=()=>dialog.close();
  };
 };
}
$('#packet').onclick=()=>{
 const guide=document.createElement('article');guide.id='guide';
 guide.innerHTML='<h1>The McKinney Center for Community &amp; Economic Development</h1><p>Example rental guide • Independent concept only. All rooms and prices are fictional.</p>'+rooms.map(r=>'<h3>'+r.name+'</h3><p>'+r.features+'<br>Up to '+r.max+' guests · '+money(r.rate)+'/hour · '+r.types.join(', ')+'</p>').join('')+'<p>Confirm actual spaces and rates at centraldistrictcpda.org/contact/</p>';
 document.body.append(guide);window.print();guide.remove();
};
directory();renderRooms();listEvents('#home-events','all',2);listEvents('#calendar');route();
