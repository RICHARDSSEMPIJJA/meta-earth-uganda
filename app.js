'use strict';
const lessons = [
 {id:'web3',no:'LESSON 01',icon:'🌐',title:'What is Web3?',summary:'Understand the idea of a more open, user-centred internet.',html:'<p>Web3 is a broad term for technologies and ideas that aim to make parts of the internet more open and give people more direct control over digital assets and identity.</p><ul><li><b>Blockchain:</b> a shared digital record maintained by a network of computers.</li><li><b>Wallet:</b> software used to manage blockchain accounts and sign transactions.</li><li><b>Decentralisation:</b> distributing control across a network rather than relying on one central operator.</li></ul><p>Web3 is still developing. Using blockchain does not automatically make a service safe or profitable.</p>'},
 {id:'identity',no:'LESSON 02',icon:'🪪',title:'Digital identity basics',summary:'Learn what digital identity means and how to protect personal information.',html:'<p>A digital identity is information and credentials used to represent or verify you in online services. Share only what a service genuinely needs.</p><ul><li>Never send passwords or one-time verification codes to another person.</li><li>Be careful with identity documents and biometric information.</li><li>Use official websites and check the address before signing in.</li><li>Use a unique password and protect your email account.</li></ul>'},
 {id:'metaearth',no:'LESSON 03',icon:'🌍',title:'Getting to know Meta Earth',summary:'Find official information and understand the role of a community guide.',html:'<p>Meta Earth is a Web3 ecosystem with public information, services and developer resources. Check official sources for current features and requirements.</p><p>Meta Earth Uganda Hub is an independent community education initiative. It is not an official Meta Earth office, app, service provider or representative.</p><ul><li><a href="https://www.mec.me/" target="_blank" rel="noopener">Official website</a></li><li><a href="https://www.mec.me/en-US/me-pass" target="_blank" rel="noopener">ME Pass information</a></li><li><a href="https://www.mec.me/en-US/developer-center" target="_blank" rel="noopener">Developer Center</a></li></ul>'},
 {id:'safety',no:'LESSON 04',icon:'🛡️',title:'Stay safe in Web3',summary:'Spot common scams and protect your accounts, devices and wallet information.',html:'<p>Scammers may impersonate project teams, offer fake rewards or create urgent messages to make you act without checking.</p><ul><li>Never share a seed phrase, private key, password or one-time code.</li><li>Do not connect a wallet to an unfamiliar website or sign a transaction you do not understand.</li><li>Ignore unsolicited messages promising guaranteed returns or asking for upfront fees.</li><li>Verify announcements through official channels you navigate to yourself.</li><li>Keep your phone and computer updated and use a screen lock.</li></ul><p>If something feels suspicious, stop and verify independently.</p>'}
];
const $ = id => document.getElementById(id);
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem('mehub_completed') || '[]')); } catch (_) { completed = new Set(); }
let activeLesson = null;
function renderLessons(){
 const grid=$('lessonGrid');
 grid.innerHTML=lessons.map(l=>`<article class="lesson-card"><div class="lesson-icon" aria-hidden="true">${l.icon}</div><small>${l.no}</small><h3>${l.title}</h3><p>${l.summary}</p><button type="button" class="text-button" data-lesson="${l.id}">${completed.has(l.id)?'Completed ✓':'Read lesson →'}</button></article>`).join('');
 grid.querySelectorAll('[data-lesson]').forEach(btn=>btn.addEventListener('click',()=>openLesson(btn.dataset.lesson)));
 $('progressText').textContent=`${completed.size} of ${lessons.length} completed`;
 $('progressBar').style.width=`${Math.min(100,completed.size/lessons.length*100)}%`;
}
function openLesson(id){const lesson=lessons.find(item=>item.id===id);if(!lesson)return;activeLesson=id;$('lessonNumber').textContent=lesson.no;$('lessonTitle').textContent=lesson.title;$('lessonContent').innerHTML=lesson.html;$('completeLesson').textContent=completed.has(id)?'Completed ✓':'Mark as completed';$('lessonDialog').showModal();}
$('completeLesson').addEventListener('click',()=>{if(!activeLesson)return;completed.add(activeLesson);try{localStorage.setItem('mehub_completed',JSON.stringify([...completed]));}catch(_){}renderLessons();$('lessonDialog').close();});
$('closeLesson').addEventListener('click',()=>$('lessonDialog').close());
$('resetProgress').addEventListener('click',()=>{if(confirm('Reset lesson progress on this device?')){completed.clear();try{localStorage.removeItem('mehub_completed');}catch(_){}renderLessons();}});
$('menuButton').addEventListener('click',()=>{const nav=$('siteNav');const open=nav.classList.toggle('open');$('menuButton').setAttribute('aria-expanded',String(open));});
document.querySelectorAll('#siteNav a').forEach(a=>a.addEventListener('click',()=>{$('siteNav').classList.remove('open');$('menuButton').setAttribute('aria-expanded','false');}));
let installPrompt=null;
const installDialog=$('installDialog');
function installAction(){if(installPrompt){installPrompt.prompt();installPrompt.userChoice.finally(()=>{installPrompt=null;});}else installDialog.showModal();}
$('installButton').addEventListener('click',installAction);$('closeInstall').addEventListener('click',()=>installDialog.close());
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;$('installButton').textContent='Install app';});
window.addEventListener('appinstalled',()=>{installPrompt=null;$('installButton').textContent='App installed';$('installButton').disabled=true;});
renderLessons();
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
