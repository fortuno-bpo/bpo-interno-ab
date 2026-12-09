'use strict';
const embedParentOrigins = [
  'https://fortunogestao.com.br',
  'https://www.fortunogestao.com.br',
  'https://fortuno-bpo.github.io',
];
function postToEmbedParent(message){
  if(window.parent===window)return;
  for(const origin of embedParentOrigins)window.parent.postMessage(message,origin);
}
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
document.querySelectorAll('.eyebrow-no-line').forEach(eyebrow => {
  eyebrow.textContent = eyebrow.textContent.replace(/^\s*\d+\s*\/\s*/, '').trim();
});
document.querySelectorAll('.hero .eyebrow-no-line').forEach(eyebrow => eyebrow.remove());
function closeMenu(){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open);});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();menuButton.focus();}});
const comparisonSection = document.querySelector('#comparativo-interno');
if (comparisonSection && !document.querySelector('#custo-estrutura')) {
  const costSection = document.createElement('section');
  costSection.id = 'custo-estrutura';
  costSection.className = 'section cost-structure-section';
  costSection.innerHTML = `
    <div class="container">
      <div class="cost-structure-grid">
        <article class="cost-structure-card cost-structure-card-light">
          <p class="eyebrow-no-line">O custo real da estrutura</p>
          <h2>Um único profissional CLT custa, em média:</h2>
          <ul>
            <li>R$ 2.500,00 — salário</li>
            <li>R$ 242,00 — vale transporte</li>
            <li>R$ 694,00 — vale alimentação</li>
            <li>R$ 200,00 — INSS</li>
            <li>R$ 208,33 — 13º salário</li>
            <li>R$ 69,44 — férias</li>
          </ul>
          <strong class="cost-total">= R$ 3.913,77/mês</strong>
          <p class="cost-note">E isso <b>sem contar:</b> tempo de supervisão, curva de aprendizado e turnover.</p>
        </article>
        <article class="cost-structure-card cost-structure-card-dark">
          <p class="eyebrow-no-line">A conta completa</p>
          <h2>Quando somamos:</h2>
          <ul>
            <li>Assistente Financeiro CLT: R$ 3.913,77</li>
            <li>Mensalidade do sistema: R$ 719,90</li>
            <li>Suporte + relatórios + estratégia: R$ 2.500,00</li>
            <li>Seu tempo: custo que não aparece na planilha</li>
          </ul>
          <strong class="cost-total">= R$ 7.133,67/mês</strong>
          <div class="cost-callout"><b>Cada mês sem estrutura custa caro.</b><span>Adiar essa decisão pode aumentar perdas entre tempo, ineficiências e riscos, sem garantir previsibilidade do caixa.</span></div>
        </article>
      </div>
    </div>`;
  comparisonSection.before(costSection);
}
document.addEventListener('click', event => {
  const cta = event.target.closest('a[href*="#formulario"]');
  if (!cta) return;
  const destination = new URL(cta.href, window.location.href);
  if (destination.hash !== '#formulario') return;
  const target = document.querySelector('#formulario');
  if (!target) return;
  event.preventDefault();
  closeMenu();
  target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  postToEmbedParent({ type: 'fortuno:scroll', id: 'formulario', top: target.getBoundingClientRect().top + window.scrollY });
  window.history.replaceState(null, '', '#formulario');
});
const config = window.FORTUNO_CONFIG || {};
const whatsappButton = document.querySelector('.whatsapp-float');
const whatsappNumber = String(config.whatsapp || '').replace(/\D/g, '');
const leadDialog = document.querySelector('#whatsapp-dialog');
if (window.parent !== window) {
  document.documentElement.classList.add('framer-embed');
  let lastEmbedHeight = 0;
  const reportEmbedHeight = () => {
    const height = Math.ceil(Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
    if (!height || height === lastEmbedHeight) return;
    lastEmbedHeight = height;
    postToEmbedParent({type: 'fortuno:height', height});
  };
  new ResizeObserver(reportEmbedHeight).observe(document.body);
  window.addEventListener('load', reportEmbedHeight);
  window.addEventListener('resize', reportEmbedHeight);
  requestAnimationFrame(reportEmbedHeight);
}
let leadDialogTrigger = null;
function openLeadDialog() {
  if (!leadDialog) return;
  leadDialogTrigger = document.activeElement;
  if (typeof leadDialog.showModal === 'function') leadDialog.showModal();
  else leadDialog.setAttribute('open', '');
  requestAnimationFrame(() => leadDialog.querySelector('[name=name]')?.focus());
}
function closeLeadDialog() {
  if (!leadDialog) return;
  if (leadDialog.open && typeof leadDialog.close === 'function') leadDialog.close();
  else leadDialog.removeAttribute('open');
  leadDialogTrigger?.focus?.();
  leadDialogTrigger = null;
}
whatsappButton?.addEventListener('click', openLeadDialog);
leadDialog?.querySelector('.lead-dialog-close')?.addEventListener('click', closeLeadDialog);
leadDialog?.addEventListener('click', event => {
  if (event.target === leadDialog) closeLeadDialog();
});
leadDialog?.addEventListener('cancel', event => {
  event.preventDefault();
  closeLeadDialog();
});
const reviewSlides = [...document.querySelectorAll('.review-slide')];
const previousReview = document.querySelector('.carousel-prev');
const nextReview = document.querySelector('.carousel-next');
const currentReview = document.querySelector('.current-review');
let activeReview = 0;
function showReview(index) {
  if (!reviewSlides.length) return;
  activeReview = (index + reviewSlides.length) % reviewSlides.length;
  reviewSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === activeReview;
    slide.hidden = !active;
    slide.classList.toggle('is-active', active);
  });
  if (currentReview) currentReview.textContent = String(activeReview + 1);
}
previousReview?.addEventListener('click', () => showReview(activeReview - 1));
nextReview?.addEventListener('click', () => showReview(activeReview + 1));
const caseSlides = [...document.querySelectorAll('#resultados .result-card')];
const casesCarousel = document.querySelector('.results-carousel');
const previousCase = document.querySelector('.cases-prev');
const nextCase = document.querySelector('.cases-next');
const currentCase = document.querySelector('.current-case');
let activeCase = 0;
let caseAutoplay = null;
function showCase(index) {
  if (!caseSlides.length) return;
  activeCase = (index + caseSlides.length) % caseSlides.length;
  caseSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === activeCase;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', String(!active));
    slide.inert = !active;
  });
  if (currentCase) currentCase.textContent = String(activeCase + 1);
}
previousCase?.addEventListener('click', () => showCase(activeCase - 1));
nextCase?.addEventListener('click', () => showCase(activeCase + 1));
function startCaseAutoplay() {
  if (!caseSlides.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.clearInterval(caseAutoplay);
  caseAutoplay = window.setInterval(() => showCase(activeCase + 1), 6000);
}
function pauseCaseAutoplay() {
  window.clearInterval(caseAutoplay);
  caseAutoplay = null;
}
if (casesCarousel) {
  let touchStart = null;
  casesCarousel.addEventListener('touchstart', event => {
    touchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
  }, { passive: true });
  casesCarousel.addEventListener('touchend', event => {
    if (!touchStart) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) showCase(activeCase + (deltaX < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  casesCarousel.addEventListener('mouseenter', pauseCaseAutoplay);
  casesCarousel.addEventListener('mouseleave', startCaseAutoplay);
  casesCarousel.addEventListener('focusin', pauseCaseAutoplay);
  casesCarousel.addEventListener('focusout', startCaseAutoplay);
  startCaseAutoplay();
}
const routineSection = document.querySelector('#antes-depois');
const routineOrnament = document.querySelector('.routine-ornament');
if (routineSection && routineOrnament && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let parallaxFrame = 0;
  function updateRoutineParallax() {
    parallaxFrame = 0;
    const rect = routineSection.getBoundingClientRect();
    const distance = (window.innerHeight / 2) - (rect.top + rect.height / 2);
    const offset = Math.max(-85, Math.min(85, distance * 0.1));
    routineOrnament.style.setProperty('--parallax-y', `${offset}px`);
  }
  function requestRoutineParallax() {
    if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateRoutineParallax);
  }
  updateRoutineParallax();
  window.addEventListener('scroll', requestRoutineParallax, { passive: true });
  window.addEventListener('resize', requestRoutineParallax);
}
const numbersSection = document.querySelector('#numeros');
if (numbersSection && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const counters = [...numbersSection.querySelectorAll('.number-counter')];
  const formatNumber = new Intl.NumberFormat('pt-BR');
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    const duration = 1400;
    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counters.forEach(counter => {
        const value = Math.round(Number(counter.dataset.target) * eased);
        counter.textContent = `${counter.dataset.prefix || ''}${formatNumber.format(value)}${counter.dataset.suffix || ''}`;
      });
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }, { threshold: 0.25 });
  observer.observe(numbersSection);
}
function formatPhone(value){
 const digits=value.replace(/\D/g,'').slice(0,11);
 if(digits.length>6)return `(${digits.slice(0,2)}) ${digits.slice(2,digits.length===11?7:6)}-${digits.slice(digits.length===11?7:6)}`;
 if(digits.length>2)return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
 return digits.length?'('+digits:'';
}
function validateLeadField(field){
 const value=field.value.trim();
 let error='';
 if(!value)error='Preencha este campo.';
 else if(field.name==='name'&&value.length<2)error='Informe seu nome.';
 else if(field.name==='whatsapp'&&!/^[1-9]{2}(?:9\d{8}|[2-9]\d{7})$/.test(value.replace(/\D/g,'')))error='Informe um telefone com DDD e 10 ou 11 dígitos.';
 field.setAttribute('aria-invalid',String(Boolean(error)));
 document.getElementById(field.id+'-error').textContent=error;
 return !error;
}
for(const form of document.querySelectorAll('#lead-form,#popup-lead-form')){
 const name=form.querySelector('[name=name]');
 const phone=form.querySelector('[name=whatsapp]');
 const status=form.querySelector('[role=status]');
 const submit=form.querySelector('[type=submit]');
 const fields=[name,phone];
 phone.addEventListener('input',()=>{phone.value=formatPhone(phone.value)});
 fields.forEach(field=>{
   field.addEventListener('blur',()=>validateLeadField(field));
   field.addEventListener('input',()=>{
     if(field.getAttribute('aria-invalid')==='true')validateLeadField(field);
     status.textContent='';delete status.dataset.state;
   });
 });
 form.addEventListener('submit',async event=>{
   event.preventDefault();
   if(submit.disabled)return;
   if(!fields.map(validateLeadField).every(Boolean)){
     status.dataset.state='error';status.textContent='Revise os campos indicados para continuar.';
     fields.find(field=>field.getAttribute('aria-invalid')==='true').focus();return;
   }
   if(whatsappNumber.length<10){status.dataset.state='error';status.textContent='O WhatsApp da Fortuno está indisponível no momento.';status.focus();return;}
   submit.disabled=true;form.setAttribute('aria-busy','true');
   status.dataset.state='loading';status.textContent='Preparando o WhatsApp…';
   const lead={name:name.value.trim(),whatsapp:phone.value.replace(/\D/g,''),source:form.id==='popup-lead-form'?'botao-whatsapp':'formulario'};
   try{
     if(config.chatgptCampaign && typeof window.oaiq === 'function'){
       window.oaiq('measure','lead_created',{type:'customer_action'});
     }
     const message=config.whatsappMessage ? `${config.whatsappMessage}\n\nNome: ${lead.name}\nWhatsApp: ${phone.value.trim()}` : `Olá, Fortuno! Meu nome é ${lead.name} e meu WhatsApp é ${phone.value.trim()}. Gostaria de conversar sobre o BPO Financeiro.`;
     status.dataset.state='success';status.textContent='Abrindo o WhatsApp para você confirmar a mensagem.';
     const whatsappUrl=`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
     postToEmbedParent({type:'fortuno:lead',url:whatsappUrl,source:lead.source});
     if(window.parent!==window)window.open(whatsappUrl,'_blank','noopener,noreferrer');
     else window.location.assign(whatsappUrl);
   }catch(error){
     status.dataset.state='error';
     status.textContent='Não foi possível abrir o WhatsApp. Tente novamente.';
     status.focus();
   }finally{submit.disabled=false;form.removeAttribute('aria-busy');}
 });
}
