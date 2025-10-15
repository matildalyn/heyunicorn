// Enkel interaktivitet: glitter, modal, och temaväxling
const modalClose = document.getElementById('modalClose');


// Sparkle-funktion: skapar små cirklar som flyger upp
function createSparkles(x = window.innerWidth/2, y = window.innerHeight/2, count = 24){
for(let i=0;i<count;i++){
const s = document.createElement('div');
s.className = 'sparkle';
document.body.appendChild(s);
const size = Math.random()*8 + 6;
s.style.width = s.style.height = size + 'px';
s.style.left = (x + (Math.random()-0.5)*200) + 'px';
s.style.top = (y + (Math.random()-0.5)*100) + 'px';
s.style.opacity = (Math.random()*0.6 + 0.4).toString();
const vx = (Math.random()-0.5) * 250;
const vy = -Math.random()*300 - 60;
s.animate([
{transform: 'translate(0,0) scale(1)', opacity: s.style.opacity},
{transform: `translate(${vx}px, ${vy}px) scale(.2)`, opacity: 0}
],{duration:1200+Math.random()*600, easing:'cubic-bezier(.2,.9,.3,1)'}).onfinish = ()=> s.remove();
}
}


sparkleBtn.addEventListener('click', (e)=>{
const rect = e.currentTarget.getBoundingClientRect();
createSparkles(rect.left + rect.width/2, rect.top + rect.height/2);
});


// Klick vart som helst ger också en sparkle
document.addEventListener('click', (e)=>{
const target = e.target;
// undvik att trigga när man trycker på knappar i UI som modal close
if(target.closest('.btn') || target.closest('.card') || target.id === 'modalClose') return;
createSparkles(e.clientX, e.clientY, 12);
});


// Theme toggle
themeToggle.addEventListener('click', ()=>{
const root = document.documentElement;
const isDark = root.getAttribute('data-theme') === 'dark';
root.setAttribute('data-theme', isDark ? '': 'dark');
themeToggle.textContent = isDark ? '🌙' : '☀️';
});


// Kort -> modal
document.querySelectorAll('.card').forEach(card => {
card.addEventListener('click', ()=>{
const title = card.dataset.title || card.querySelector('h4').textContent;
modalTitle.textContent = title;
modalBody.textContent = 'Detta är ' + title + '. Här kan du lägga till mer information, länkar eller ljud.';
modal.setAttribute('aria-hidden','false');
})
});


modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
modal.addEventListener('click', (e)=>{ if(e.target === modal) modal.setAttribute('aria-hidden','true') });


// Accessibility: escape key
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') modal.setAttribute('aria-hidden','true') });


// Skapa CSS för sparkles dynamiskt (för att hålla file separation enkel)
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
.sparkle{position:fixed;border-radius:999px;pointer-events:none;z-index:9999;background:linear-gradient(90deg, rgba(255,154,214,1), rgba(136,212,255,1));box-shadow:0 4px 14px rgba(0,0,0,.18)}
`;
document.head.appendChild