(() => {
  'use strict';
  const cfg = window.PG_CONFIG || {};
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function closeMenu(){
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Abrir menu');
    if(menu) menu.textContent = '☰';
  }
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.textContent = open ? '×' : '☰';
    header?.classList.remove('is-hidden');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && nav?.classList.contains('open')){ closeMenu(); menu.focus(); }
  });
  document.addEventListener('click', e => { if(!e.target.closest('header')) closeMenu(); });
  matchMedia('(max-width: 1120px)').addEventListener('change', closeMenu);

  const projects = {
    fire: ['FIREMEN CURSOS','Projeto educacional com páginas de cursos e área do aluno.',cfg.firemenUrl],
    wanessa: ['Wanessa Cabral','Projeto de presença digital com páginas de procedimentos e apresentação profissional.',cfg.wanessaUrl],
    convite: ['Pedro & Eduarda','Convite de casamento com envelope animado, fotos e páginas que viram ao toque.',cfg.conviteUrl]
  };
  const https = value => typeof value === 'string' && /^https:\/\//i.test(value);
  document.querySelectorAll('[data-project]').forEach(link => {
    const project = projects[link.dataset.project];
    if(!project) return;
    const [title, desc, url] = project;
    if(https(url)){
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else if (!https(link.getAttribute('href'))) {
      link.addEventListener('click', event => {
        event.preventDefault();
        document.querySelector('#detail-title').textContent = title;
        document.querySelector('#detail-text').textContent = desc;
        document.querySelector('#details').showModal();
      });
    }
  });
  if(https(cfg.instagram)){
    document.querySelectorAll('[data-brand]').forEach(a => {
      a.href = cfg.instagram;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label','Pedro Guimarães.dev no Instagram (abre em nova aba)');
    });
  }
  for(const key of ['linkedin','github']){
    if(https(cfg[key])){
      const a = document.createElement('a');
      a.href = cfg[key];
      a.textContent = key === 'linkedin' ? 'LinkedIn' : 'GitHub';
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
      document.querySelector('#social')?.append(a);
    }
  }

  const quote = document.querySelector('#quote');
  if(quote){
    const name = quote.elements.nome;
    const description = quote.elements.descricao;
    const hint = quote.querySelector('#quote-hint');
    const progress = document.querySelector('.quote-progress-track');
    const progressText = document.querySelector('#quote-progress-text');
    const status = quote.querySelector('#status');
    const messagePanel = quote.querySelector('#quote-message-panel');
    const message = quote.querySelector('#message');
    const copy = quote.querySelector('.quote-copy');

    function refreshQuote(){
      const chosen = quote.querySelector('input[name="servico"]:checked');
      const fields = {servico: !!chosen, nome: !!name.value.trim(), descricao: !!description.value.trim()};
      const count = Object.values(fields).filter(Boolean).length;
      for(const [key, complete] of Object.entries(fields)){
        document.querySelector('[data-quote-field="'+key+'"]')?.classList.toggle('is-complete', complete);
      }
      if(progress){
        progress.setAttribute('aria-valuenow', String(count));
        progress.firstElementChild.style.width = (count/3*100)+'%';
      }
      const summary = count === 3 ? 'Tudo pronto!' : count+' de 3 preenchidos';
      if(progressText && progressText.textContent !== summary) progressText.textContent = summary;
      if(hint) hint.textContent = chosen?.dataset.hint || 'Descreva sua ideia com suas próprias palavras.';
    }
    quote.addEventListener('input', () => {
      name.setCustomValidity('');
      description.setCustomValidity('');
      messagePanel.hidden = true;
      status.textContent = '';
      refreshQuote();
    });
    quote.addEventListener('change', refreshQuote);
    if(new URLSearchParams(location.search).get('servico') === 'midia-eventos'){
      const eventOption = quote.querySelector('input[data-service="midia-eventos"]');
      if(eventOption) eventOption.checked = true;
    }
    addEventListener('pageshow', refreshQuote);
    refreshQuote();

    quote.addEventListener('submit', e => {
      e.preventDefault();
      if(!name.value.trim()){
        name.setCustomValidity('Informe seu nome.');
        name.reportValidity();
        return;
      }
      if(!description.value.trim()){
        description.setCustomValidity('Conte um pouco sobre seu projeto.');
        description.reportValidity();
        return;
      }
      const d = new FormData(quote);
      const msg = `Olá, Pedro! Meu nome é ${name.value.trim()}. Tenho interesse em ${d.get('servico')}. Projeto: ${description.value.trim()}`;
      const phone = String(cfg.whatsapp || '').replace(/\D/g,'');
      if(/^\d{10,15}$/.test(phone)){
        status.textContent = 'Abrindo o WhatsApp para revisar sua mensagem…';
        location.href = 'https://wa.me/'+phone+'?text='+encodeURIComponent(msg);
        return;
      }
      messagePanel.hidden = false;
      message.value = msg;
      status.textContent = 'Sua mensagem está pronta. O WhatsApp ainda não foi configurado; copie a mensagem para enviar manualmente.';
      message.focus();
      message.select();
    });

    copy?.addEventListener('click', async () => {
      if(messagePanel.hidden) return;
      try {
        if(!navigator.clipboard?.writeText) throw new Error('Clipboard indisponível');
        await navigator.clipboard.writeText(message.value);
        status.textContent = 'Mensagem copiada! Agora você pode enviá-la.';
      } catch {
        message.focus();
        message.select();
        status.textContent = 'Mensagem selecionada. Use a opção de copiar do seu dispositivo.';
      }
    });
  }

  if('IntersectionObserver' in window && !reducedMotion){
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:0.06});
    document.querySelectorAll('.services article,.projects article,.steps article,.split section,.contact,.page-intro').forEach(el => {
      el.classList.add('reveal'); observer.observe(el);
    });
  }

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  let lastY = Math.max(0,scrollY), scheduled = false;
  function updateScroll(){
    const y = Math.max(0, scrollY);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,y/max) : 0})`;
    if(y < 25 || nav?.classList.contains('open') || header?.contains(document.activeElement)){
      header?.classList.remove('is-hidden');
    } else if(Math.abs(y-lastY) > 5) {
      header?.classList.toggle('is-hidden', y > lastY && y > 100);
    }
    lastY = y;
    scheduled = false;
  }
  function requestScroll(){ if(!scheduled){ scheduled = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll',requestScroll,{passive:true});
  addEventListener('resize',requestScroll);
  updateScroll();

  if(!reducedMotion){
    document.querySelectorAll('.services,.projects,.steps').forEach(group =>
      Array.from(group.children).forEach((el,i) => el.style.setProperty('--delay',`${Math.min(i,4)*65}ms`)));
    if(matchMedia('(hover: hover) and (pointer: fine)').matches){
      document.querySelectorAll('.services article,.projects article,.steps article').forEach(card =>
        card.addEventListener('pointermove',e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx',`${e.clientX-r.left}px`);
          card.style.setProperty('--my',`${e.clientY-r.top}px`);
        }));
    }
  }
})();

(() => {
  const view = document.querySelector('#portfolio-view');
  if (!view || typeof view.showModal !== 'function') return;
  document.querySelectorAll('[data-enlarge]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const card = link.closest('article');
      const preview = view.querySelector('img');
      view.querySelector('#portfolio-name').textContent = card.querySelector('h3').textContent;
      preview.alt = card.querySelector('img').alt;
      preview.src = link.href;
      view.showModal();
    });
  });
  view.addEventListener('click', event => {
    if (event.target === view) view.close();
  });
})();

// Projetos: rotação contínua com os próprios cartões, sem duplicar links.
(() => {
  const carousel = document.querySelector('.project-carousel');
  if (!carousel) return;
  const viewport = carousel.querySelector('.project-window');
  const track = viewport.querySelector('.projects');
  const cards = Array.from(track.children);
  const compact = matchMedia('(max-width:1120px), (max-width:1366px) and (pointer:coarse)');
  const single = matchMedia('(max-width:599px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const period = 3000;
  let visible = 0, onScreen = !('IntersectionObserver' in window);
  let timer, animation, drag, paused = reduced.matches, suppressClick = false;

  const controls = document.createElement('div');
  controls.className = 'project-controls';
  controls.innerHTML = '<span class="project-count" aria-hidden="true"></span>' +
    '<div class="project-dots"></div><button type="button" class="project-play"></button>';
  const counter = controls.querySelector('.project-count');
  const play = controls.querySelector('.project-play');
  const dots = cards.map((card, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Mostrar projeto ' + card.querySelector('h3').textContent);
    dot.addEventListener('click', () => {
      const current = cards.indexOf(track.firstElementChild);
      const offset = (i - current + cards.length) % cards.length;
      if (animation) clearMotion();
      if (offset) move(offset === cards.length - 1 ? -1 : offset);
      schedule();
    });
    controls.querySelector('.project-dots').append(dot);
    return dot;
  });
  carousel.append(controls);

  function update() {
    const current = cards.indexOf(track.firstElementChild);
    Array.from(track.children).forEach((card, i) => {
      card.toggleAttribute('inert', !!visible && i >= visible);
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
    play.classList.toggle('is-paused', paused);
    play.setAttribute('aria-label', paused ? 'Iniciar rotação dos projetos' : 'Pausar rotação dos projetos');
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || !onScreen || paused || drag || document.hidden ||
        document.querySelector('dialog[open], nav.open') || track.querySelector(':focus-visible')) return;
    timer = setTimeout(() => { move(1); schedule(); }, period);
  }

  function step() {
    return track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap);
  }

  // Ao puxar para a direita, o último cartão ocupa o espaço à esquerda.
  function position(dx, previous) {
    track.lastElementChild.style.order = previous ? '-1' : '';
    track.style.transform = 'translateX(' + (dx - (previous ? step() : 0)) + 'px)';
  }

  function clearMotion() {
    animation?.cancel();
    animation = null;
    track.lastElementChild.style.order = '';
    track.style.transform = '';
  }

  function move(direction, dx = 0) {
    if (!visible || animation) return;
    const previous = direction < 0 || (!direction && dx > 0);
    const distance = step();
    position(dx, previous);
    const finish = () => {
      clearMotion();
      for (let n = 0; n < direction; n++) track.append(track.firstElementChild);
      if (direction < 0) track.prepend(track.lastElementChild);
      update();
    };
    if (reduced.matches || !track.animate) return finish();
    // Os indicadores permitem pular um cartão sem perder a ordem da rotação.
    const destination = direction > 0 ? -distance * direction : (!direction && previous ? -distance : 0);
    animation = track.animate([
      {transform:track.style.transform},
      {transform:'translateX(' + destination + 'px)'}
    ], {duration:direction ? 450 : 200, easing:'cubic-bezier(.22,.68,.28,1)', fill:'forwards'});
    animation.onfinish = finish;
  }

  function configure() {
    clearMotion();
    drag = null;
    visible = compact.matches ? (single.matches ? 1 : 2) : 0;
    if (visible) {
      carousel.dataset.cards = visible;
      carousel.setAttribute('role', 'region');
      carousel.setAttribute('aria-label', 'Projetos em destaque');
      carousel.setAttribute('aria-roledescription', 'carrossel');
    } else {
      carousel.removeAttribute('data-cards');
      for (const attr of ['role','aria-label','aria-roledescription']) carousel.removeAttribute(attr);
      if (track.firstElementChild !== cards[0]) track.append(...cards);
    }
    update();
    schedule();
  }

  play.addEventListener('click', () => { paused = !paused; update(); schedule(); });
  carousel.addEventListener('keydown', e => {
    if (!visible || animation || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const direction = e.key === 'ArrowRight' ? 1 : -1;
    const i = cards.indexOf(track.firstElementChild);
    dots[(i + direction + cards.length) % cards.length].focus({preventScroll:true});
    move(direction);
    schedule();
  });
  viewport.addEventListener('pointerdown', e => {
    suppressClick = false;
    if (!visible || animation || e.button !== 0 || !e.isPrimary) return;
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, dx:0, width:step()};
    schedule();
  });
  viewport.addEventListener('dragstart', e => { if (visible) e.preventDefault(); });
  viewport.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!suppressClick) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
      viewport.setPointerCapture(e.pointerId);
      suppressClick = true;
    }
    drag.dx = Math.max(-drag.width, Math.min(drag.width, dx));
    position(drag.dx, drag.dx > 0);
  });
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const {dx, width} = drag;
    drag = null;
    if (suppressClick) {
      const advance = e.type === 'pointerup' && Math.abs(dx) >= Math.min(56,width * .16);
      move(advance ? -Math.sign(dx) : 0, dx);
    }
    schedule();
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  viewport.addEventListener('click', e => {
    if (suppressClick && e.detail) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .2;
      schedule();
    }, {threshold:[0,.2]}).observe(viewport);
  }
  const blocker = new MutationObserver(schedule);
  document.querySelectorAll('dialog,nav').forEach(el =>
    blocker.observe(el, {attributes:true,attributeFilter:['open','class']}));
  track.addEventListener('focusin', schedule);
  track.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  compact.addEventListener('change', configure);
  single.addEventListener('change', configure);
  reduced.addEventListener('change', () => { paused = reduced.matches; configure(); });
  configure();
})();
