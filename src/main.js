const intro=document.getElementById('intro'),openInvite=document.getElementById('openInvite'),music=document.getElementById('bgMusic'),musicBtn=document.getElementById('musicBtn');
openInvite.addEventListener('click',()=>{intro.classList.add('open');music.play().catch(()=>{});musicBtn.classList.add('playing');setTimeout(()=>intro.classList.add('done'),1450)});
musicBtn.addEventListener('click',()=>{if(music.paused){music.play().then(()=>musicBtn.classList.add('playing')).catch(()=>{})}else{music.pause();musicBtn.classList.remove('playing')}});

const weddingDate=new Date('2027-01-24T12:05:00+05:30').getTime();
function tick(){let d=Math.max(0,weddingDate-Date.now()),s=Math.floor(d/1000);let vals=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];['days','hours','mins','secs'].forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,'0'))}tick();setInterval(tick,1000);

document.getElementById('calendarBtn').addEventListener('click',(event)=>{
 event.preventDefault();
 // Reliable calendar download for mobile and desktop browsers.
 const ics=[
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Sandeep and Pavithra//Wedding Invitation//EN',
  'CALSCALE:GREGORIAN',
  'METHOD:PUBLISH',
  'BEGIN:VEVENT',
  'UID:sandeep-pavithra-wedding-20270124@craft-and-celebrate',
  'DTSTAMP:20261208T000000Z',
  'DTSTART:20270124T063500Z',
  'DTEND:20270124T073500Z',
  'SUMMARY:Sandeep & Pavithra Wedding',
  'LOCATION:Hiriyadaka Veerabhadra Temple, Hiriyadaka',
  'DESCRIPTION:Wedding celebration of Sandeep and Pavithra',
  'STATUS:CONFIRMED',
  'TRANSP:OPAQUE',
  'END:VEVENT',
  'END:VCALENDAR'
 ].join('\r\n');
 const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');
 a.href=url;
 a.download='Sandeep-Pavithra-Wedding.ics';
 a.style.display='none';
 document.body.appendChild(a);
 a.click();
 // Do not revoke immediately: some mobile browsers need time to start the download.
 setTimeout(()=>{a.remove();URL.revokeObjectURL(url)},2500);
});

const reveals=document.querySelectorAll('.reveal');const navBtns=document.querySelectorAll('.side-nav button');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');navBtns.forEach(b=>b.classList.toggle('active',b.dataset.target===e.target.closest('.section')?.id))}}),{threshold:.18});
reveals.forEach(el=>observer.observe(el));document.querySelectorAll('.side-nav button').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.target)?.scrollIntoView({behavior:'smooth'})));

const track=document.getElementById('galleryTrack'),figs=[...track.children],dots=document.getElementById('galleryDots');let index=0,startX=0;
figs.forEach((_,i)=>{let b=document.createElement('button');b.setAttribute('aria-label','Photo '+(i+1));b.onclick=()=>go(i);dots.appendChild(b)});
function go(i){index=(i+figs.length)%figs.length;track.style.transform=`translateX(-${index*100}%)`;[...dots.children].forEach((d,n)=>d.classList.toggle('active',n===index))}
go(0);document.querySelector('.next').onclick=()=>go(index+1);document.querySelector('.prev').onclick=()=>go(index-1);
const vp=document.getElementById('galleryViewport');vp.addEventListener('pointerdown',e=>startX=e.clientX);vp.addEventListener('pointerup',e=>{let dx=e.clientX-startX;if(Math.abs(dx)>35)go(index+(dx<0?1:-1))});

const modal=document.getElementById('rsvpModal');document.getElementById('rsvpBtn').onclick=()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')};document.getElementById('modalClose').onclick=()=>modal.classList.remove('show');
document.querySelectorAll('[data-rsvp]').forEach(btn=>btn.onclick=()=>{const text=encodeURIComponent(btn.dataset.rsvp);/* Add the couple's WhatsApp number below when available. */const RSVP_PHONE='';const url=RSVP_PHONE?`https://wa.me/${RSVP_PHONE}?text=${text}`:`https://wa.me/?text=${text}`;window.open(url,'_blank');modal.classList.remove('show')});
