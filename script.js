/* Paste your published Tally form URL here after configuring its fields. */
const TALLY_FORM_URL = '';
const $ = id => document.getElementById(id);
document.documentElement.classList.add('js');
const intro=$('intro'), main=$('main'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
main.inert=true;
let opening=false, timers=[];
function enter(){timers.forEach(clearTimeout);timers=[];intro.classList.add('gone');intro.setAttribute('aria-hidden','true');main.inert=false;document.body.classList.remove('sealed');opening=false;main.setAttribute('tabindex','-1');main.focus({preventScroll:true});}
function openEnvelope(){if(opening)return;opening=true;if(reduced.matches){enter();return;}intro.classList.add('opening');timers.push(setTimeout(()=>intro.classList.add('finish'),1850),setTimeout(enter,2550));}
$('open').addEventListener('click',openEnvelope);$('skipIntro').addEventListener('click',enter);document.querySelector('.skip').addEventListener('click',enter);
$('replay').addEventListener('click',()=>{window.scrollTo({top:0,behavior:'instant'});intro.classList.remove('gone','opening','finish');intro.removeAttribute('aria-hidden');main.inert=true;document.body.classList.add('sealed');$('open').focus();});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal,.details').forEach(e=>observer.observe(e));}else document.querySelectorAll('.reveal,.details').forEach(e=>e.classList.add('visible'));
let pending=false;function parallax(){if(pending)return;pending=true;requestAnimationFrame(()=>{if(!reduced.matches){document.querySelector('.hero-photo').style.setProperty('--parallax',`${Math.min(scrollY,innerHeight)*.13}px`);}pending=false;});}window.addEventListener('scroll',parallax,{passive:true});
// Count down to midnight on the wedding date in Arizona (UTC−07:00); ceremony time is not yet confirmed.
const target=Date.parse('2027-04-02T00:00:00-07:00');function tick(){let n=Math.max(0,Math.floor((target-Date.now())/1000));for(const [id,unit] of [['days',86400],['hours',3600],['minutes',60],['seconds',1]]){$(id).textContent=String(Math.floor(n/unit)).padStart(2,'0');n%=unit;}}tick();setInterval(tick,1000);
const physical=$('physical'), address=$('address'), addressField=address.querySelector('textarea');function updateAddress(){address.hidden=!physical.checked;addressField.required=physical.checked;addressField.disabled=!physical.checked;}physical.addEventListener('change',updateAddress);updateAddress();
// Local preview never stores or transmits guest data. When configured, the private hosted form replaces it.
$('reply').addEventListener('submit',e=>{e.preventDefault();$('status').textContent='This is a website preview. Guest responses are not being collected yet. Please do not enter real mailing information until the live form is connected.';});
if(TALLY_FORM_URL){try{const u=new URL(TALLY_FORM_URL);if(u.protocol==='https:'&&u.hostname==='tally.so'&&/^\/r\/[a-zA-Z0-9]+\/?$/.test(u.pathname)){const live=$('live-form');const link=document.createElement('a');link.href=u.href;link.textContent='Open our private RSVP and invitation request form';link.className='button';link.target='_blank';link.rel='noopener noreferrer';live.append(link);live.hidden=false;$('reply').hidden=true;}}catch(e){console.warn('Invalid form URL');}}
