const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.querySelector('#year').textContent=new Date().getFullYear();const modal=document.querySelector('#welcome'),close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true')};if(!localStorage.getItem('hfl-visitor'))setTimeout(()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false')},900);document.querySelector('.close').addEventListener('click',close);document.querySelector('.shade').addEventListener('click',close);document.querySelectorAll('[data-visitor]').forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('hfl-visitor',b.dataset.visitor);close();if(b.dataset.visitor==='new'){document.querySelector('#contact').scrollIntoView({behavior:'smooth'});document.querySelector('[name=reason]').value="I'm planning my first visit"}}));document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(!d.get('consent'))return;const subject=encodeURIComponent('Website enquiry — Hope for Life International'),body=encodeURIComponent('Name: '+d.get('name')+'\nContact: '+d.get('contact')+'\nReason: '+d.get('reason')+'\n\nMessage: '+(d.get('message')||'No additional message'));document.querySelector('#form-note').textContent='Your email app should open with the message prepared. Review it and press Send. This website does not store enquiries.';location.href='mailto:?subject='+subject+'&body='+body});

// Interactive welcome title: opens in full colour, then rolls into a discreet side tab.
(()=>{
  const title=document.querySelector('.hero-title-toggle');
  if(!title)return;
  let timer;
  const collapse=()=>{
    title.classList.add('is-rolled');
    title.setAttribute('aria-pressed','false');
    title.setAttribute('aria-label','Show welcome message');
  };
  const reveal=()=>{
    clearTimeout(timer);
    title.classList.remove('is-rolled');
    title.setAttribute('aria-pressed','true');
    title.setAttribute('aria-label','Welcome to Hope for Life. Click to roll away.');
    timer=setTimeout(collapse,4800);
  };
  const toggle=()=>{
    if(title.classList.contains('is-rolled')) reveal();
    else { clearTimeout(timer); collapse(); }
  };
  title.addEventListener('click',toggle);
  title.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}
  });
  timer=setTimeout(collapse,4800);
})();
