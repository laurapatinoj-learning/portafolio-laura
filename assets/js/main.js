/* ============================================================
   Portafolio v2 · lógica de la página
   Idioma (EN por defecto), visor de la guía, CV interactivo,
   proyectos, GitHub, Canva y animaciones.
   ============================================================ */
(function () {
  'use strict';
  var PF = window.PF, CFG = window.CONFIG, L = PF.L, G = PF.G;
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasG = typeof window.gsap !== 'undefined';
  if (hasG && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- idioma ---------- */
  var lang = 'en';
  try { var sv = localStorage.getItem('pf-lang'); if (sv && /^(en|es|pt)$/.test(sv)) lang = sv; } catch (e) {}
  var qm = /[?&]lang=(en|es|pt)/.exec(location.search); if (qm) lang = qm[1];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tx(v) { if (v == null) return ''; if (typeof v === 'string') return v; return v[lang] || v.en || ''; }
  function ui(k) { return PF.UI[k] ? tx(PF.UI[k]) : k; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function safeUrl(u) { try { var x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : '#'; } catch (e) { return '#'; } }

  /* textos extra que solo usa la lógica */
  var X = {
    keyUse: L('Use it here', 'Úsala aquí', 'Use-a aqui'),
    keyNo: L('Not for testing', 'No para pruebas', 'Não para testes'),
    minWarn: L('Below the $0.50 USD minimum: Stripe would reject it.', 'Por debajo del mínimo de 0,50 USD: Stripe lo rechazaría.', 'Abaixo do mínimo de 0,50 USD: a Stripe recusaria.'),
    flow: [L('Create', 'Crear', 'Criar'), L('Attach', 'Adjuntar', 'Anexar'), L('Confirm', 'Confirmar', 'Confirmar'), L('Result', 'Resultado', 'Resultado')],
    flowSub: [L('PaymentIntent', 'PaymentIntent', 'PaymentIntent'), L('pm_card_visa', 'pm_card_visa', 'pm_card_visa'), L('POST /confirm', 'POST /confirm', 'POST /confirm'), L('status', 'status', 'status')],
    sent: L('Request sent', 'Solicitud enviada', 'Requisição enviada'),
    roles: L('roles', 'cargos', 'cargos'),
    tooMuch: L('Stripe would reject this: the amount is more than what is left to refund.', 'Stripe lo rechazaría: el monto es mayor que lo que queda por reembolsar.', 'A Stripe recusaria: o valor é maior do que o que resta a reembolsar.'),
    badAmt: L('Enter an amount greater than zero.', 'Escribe un monto mayor que cero.', 'Informe um valor maior que zero.'),
    paid: L('Paid', 'Pagado', 'Pago'),
    refd: L('Refunded', 'Reembolsado', 'Reembolsado'),
    left: L('Left', 'Queda', 'Resta'),
    pick: L('Select a scenario to see the error', 'Selecciona un escenario para ver el error', 'Selecione um cenário para ver o erro'),
    firstLog: L('first request', 'primera solicitud', 'primeira requisição'),
    replayLog: L('replayed', 'repetida', 'repetida'),
    errLog: L('error: key reused with different parameters', 'error: clave reutilizada con parámetros distintos', 'erro: chave reutilizada com parâmetros diferentes'),
    sel: L('Selected', 'Seleccionado', 'Selecionado'),
    of: L('of', 'de', 'de'),
    opened: L('Opens the original design on Canva', 'Abre el diseño original en Canva', 'Abre o design original no Canva'),
    done: L('Done', 'Listo', 'Pronto'),
    noRepos: L('No public repositories to show yet.', 'Aún no hay repositorios públicos para mostrar.', 'Ainda não há repositórios públicos para mostrar.')
  };

  /* ---------- utilidades visuales ---------- */
  function starPoints(R, r, n) {
    var p = [], i, a, rad;
    for (i = 0; i < n * 2; i++) {
      a = Math.PI * i / n - Math.PI / 2; rad = i % 2 ? r : R;
      p.push((Math.cos(a) * rad).toFixed(1) + ',' + (Math.sin(a) * rad).toFixed(1));
    }
    return p.join(' ');
  }
  ['marca-estrella', 'peg-mostaza', 'peg-menta'].forEach(function (id) {
    var el = document.getElementById(id); if (el) el.setAttribute('points', starPoints(88, 42, 5));
  });
  function starSvg(fill) {
    return '<svg viewBox="-100 -100 200 200" aria-hidden="true"><polygon points="' + starPoints(88, 42, 5) + '" fill="' + fill + '" stroke="#45304a" stroke-width="7" stroke-linejoin="round"/></svg>';
  }

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('in'); io.unobserve(el);
      setTimeout(function () { el.classList.remove('rv', 'in'); }, 1000);
    });
  }, { threshold: .1, rootMargin: '0px 0px -5% 0px' }) : null;
  function rv(root) {
    if (RM || !io) return;
    $$('.tarjeta,.proy,.repo,.canva-card,.enc,.anat-cuerpo,.linea', root || document).forEach(function (el) {
      if (el.classList.contains('rv') || el.closest('.visor-guia')) return;
      el.classList.add('rv'); io.observe(el);
    });
  }
  function tilt(root) {
    if (RM) return;
    $$('.proy,.repo', root).forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(800px) rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- texto estático ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!PF.UI[k]) return;
      if (el.id === 'visor' && el.querySelector('iframe')) return;
      if (el.id === 'g-full') return;
      el.textContent = ui(k);
    });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', ui(el.getAttribute('data-i18n-alt'))); });
    $$('.idiomas button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    var gh = $('#hero-fondo'); if (gh) gh.setAttribute('alt', ui('hero.alt'));
    $('#g-full').textContent = ui(full ? 'guide.close' : 'guide.full');
  }

  /* ---------- barra de progreso y navegación ---------- */
  var barra = $('#barra');
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    barra.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- pestañas (router por hash) ---------- */
  var tabs = $$('.tab'), currentTab = 'home';
  function showTab(name) {
    var found = false;
    tabs.forEach(function (t) { var on = t.getAttribute('data-tab') === name; if (on) found = true; t.hidden = !on; });
    if (!found) { name = 'home'; tabs[0].hidden = false; }
    currentTab = name;
    $$('.nav a').forEach(function (a) { if (a.getAttribute('data-tab') === name) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    return name;
  }
  function route(first) {
    var id = decodeURIComponent((location.hash || '#inicio').slice(1)) || 'inicio';
    var el = document.getElementById(id), host = el && el.closest('.tab');
    var name = host ? host.getAttribute('data-tab') : 'home';
    var changed = name !== currentTab || first;
    showTab(name);
    if (el && host && (id === 'docs' || id === 'resume')) { setTimeout(function () { el.scrollIntoView(); }, 30); }
    else if (changed || id === 'inicio') { window.scrollTo(0, 0); }
    if (changed) {
      var t = $('#tab-' + name);
      if (hasG && !RM && !first) gsap.fromTo(t, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', clearProps: 'all' });
      rv(t); onScroll(); playVisible();
    }
  }
  window.addEventListener('hashchange', function () { route(false); });

  /* ---------- portada: máquina de escribir, cifras, cinta ---------- */
  var twT;
  function typeRoles() {
    clearTimeout(twT);
    var el = $('#rol-texto'), cur = $('.cursor'), roles = PF.ROLES.map(tx);
    if (RM) { el.textContent = roles[0]; cur.style.display = 'none'; return; }
    var i = 0, j = 0, del = false;
    (function tick() {
      var w = roles[i];
      el.textContent = w.slice(0, j);
      if (!del) {
        if (j < w.length) { j++; twT = setTimeout(tick, 55); } else { del = true; twT = setTimeout(tick, 1700); }
      } else {
        if (j > 0) { j--; twT = setTimeout(tick, 26); } else { del = false; i = (i + 1) % roles.length; twT = setTimeout(tick, 320); }
      }
    })();
  }

  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-to')) || 0;
    if (RM) { el.textContent = to; return; }
    var t0 = null;
    (function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  $$('.cuenta').forEach(function (el) {
    if (!io) { countUp(el); return; }
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { countUp(el); o.disconnect(); } }, { threshold: .6 });
    o.observe(el);
  });

  (function cinta() {
    var h = PF.TOOLS.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    $('#cinta').innerHTML = h + h;
  })();

  /* estrella Lottie */
  (function () {
    var box = $('#lottie-estrella');
    box.removeAttribute('role'); box.removeAttribute('tabindex'); box.removeAttribute('aria-label'); box.setAttribute('aria-hidden', 'true');
    if (!window.lottie || !window.STAR_LOTTIE) return;
    var anim = lottie.loadAnimation({ container: box, renderer: 'svg', loop: !RM, autoplay: !RM, animationData: window.STAR_LOTTIE });
    box.addEventListener('click', function () { anim.goToAndPlay(0, true); });
  })();

  /* estrellas flotantes y animaciones de entrada */
  (function () {
    if (!hasG || RM) return;
    var hero = $('.hero'), cols = ['#e8c35a', '#bfe8d3', '#cd686c', '#fff', '#f5b6d0'];
    var pos = [[78, 20, 54], [90, 46, 38], [70, 74, 46], [58, 12, 30], [93, 80, 34]];
    pos.forEach(function (p, i) {
      var s = document.createElement('div');
      s.className = 'flota'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'px';
      s.innerHTML = starSvg(cols[i % cols.length]);
      hero.appendChild(s);
      gsap.to(s, { y: (i % 2 ? 1 : -1) * (14 + i * 3), rotation: (i % 2 ? -1 : 1) * 16, duration: 2.4 + i * .5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
    gsap.from('.hero .etiqueta,.hero h1 .l,.hero .rol,.hero .lead,.hero .acciones,.hero .stats>div', { y: 34, opacity: 0, duration: .85, ease: 'power3.out', stagger: .09, delay: .1, clearProps: 'all' });
    if (window.ScrollTrigger) {
      gsap.to('.hero-cont', { y: -70, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.cinta-pista', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.cinta', start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  })();

  /* ============================================================
     VISOR DE LA GUÍA
     ============================================================ */
  var gi = 0, visited = { 0: true }, full = false, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, RM ? 0 : ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function stepIdx(id) { for (var i = 0; i < G.steps.length; i++) if (G.steps[i].id === id) return i; return 0; }

  function hlJson(raw) {
    return raw.replace(/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|-?\b\d+(?:\.\d+)?\b|[&<>]/g, function (m, s, colon, kw) {
      if (m === '&' || m === '<' || m === '>') return esc(m);
      if (s) return (colon ? '<span class="k">' + esc(s) + '</span>' + colon : '<span class="s">' + esc(s) + '</span>');
      if (kw) return '<span class="n">' + m + '</span>';
      return '<span class="n">' + m + '</span>';
    });
  }
  function cod(code, kind) {
    return '<div class="cod"><button type="button" class="cp" data-cp data-code="' + esc(code) + '">' + esc(ui('guide.copy')) + '</button><pre><code>' + (kind === 'json' ? hlJson(code) : esc(code)) + '</code></pre></div>';
  }
  function table(head, rows, opts) {
    opts = opts || {};
    return '<div class="tabla"><table>' + (head ? '<thead><tr>' + head.map(function (h) { return '<th>' + esc(tx(h)) + '</th>'; }).join('') + '</tr></thead>' : '') +
      '<tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (opts.code && opts.code.indexOf(i) > -1 ? '<code>' + esc(tx(c)) + '</code>' : esc(tx(c))) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function list(arr, ordered) {
    var t = ordered ? 'ol' : 'ul';
    return '<' + t + '>' + arr.map(function (i) { return '<li>' + esc(tx(i)) + '</li>'; }).join('') + '</' + t + '>';
  }
  function h4(i) { return '<h4>' + esc(tx(G.steps[i].n)) + '</h4>'; }

  var STEPS = [];

  /* 0 · resumen */
  STEPS[0] = { html: function () {
    var o = G.overview;
    return h4(0) + '<p class="lead-g">' + esc(tx(o.lead)) + '</p><h5>' + esc(tx(o.tasksTitle)) + '</h5><ol class="tareas">' +
      o.tasks.map(function (k, i) {
        return '<li><button type="button" data-go="' + k[0] + '"><span class="nn">' + (i + 1) + '</span><span>' + esc(tx(k[1])) + '</span>' + (visited[stepIdx(k[0])] ? '<span class="ok">✓</span>' : '') + '</button></li>';
      }).join('') + '</ol><p class="nota-g">' + esc(tx(o.note)) + '</p>';
  }, bind: function () {} };

  /* 1 · preparación y autenticación */
  STEPS[1] = { html: function () {
    var s = G.setup;
    return h4(1) + '<h5>' + esc(tx(s.before)) + '</h5>' + list(s.list, true) +
      '<h5>' + esc(tx(s.authTitle)) + '</h5><p>' + esc(tx(s.auth)) + '</p>' +
      cod('curl https://api.stripe.com/v1/payment_intents \\\n  -u "sk_test_YOUR_KEY:"') +
      table(null, s.table, { code: [1] }) +
      '<h5>' + esc(tx(s.keysTitle)) + '</h5><div class="chips-g">' +
      s.keys.map(function (k, i) { return '<button type="button" class="chip" data-key="' + i + '" aria-pressed="' + (i === 0) + '"><code>' + esc(k.k) + '</code></button>'; }).join('') +
      '</div><div class="caja-g" id="key-detail" aria-live="polite"></div>' +
      '<h5>' + esc(tx(s.safetyTitle)) + '</h5>' + list(s.safety);
  }, bind: function (p) {
    function show(i) {
      var k = G.setup.keys[i];
      $('#key-detail', p).innerHTML = '<span class="sello ' + (k.ok ? 'si' : 'no') + '">' + esc(tx(k.ok ? X.keyUse : X.keyNo)) + '</span><b>' + esc(tx(k.n)) + '</b><p style="margin:8px 0 0">' + esc(tx(k.d)) + '</p>';
      $$('[data-key]', p).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-key') === i)); });
    }
    $$('[data-key]', p).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-key')); }); });
    show(0);
  } };

  /* 2 · crear PaymentIntent */
  STEPS[2] = { html: function () {
    var c = G.create;
    var rows = c.params.map(function (r) { return [r[0], r[1], r[2] ? c.yes : c.no, r[3]]; });
    return h4(2) + '<p>' + esc(tx(c.lead)) + '</p>' + table(c.th, rows, { code: [0, 1] }) +
      '<div class="caja-g"><h5>' + esc(tx(c.convTitle)) + '</h5><label class="etq" for="conv-in">' + esc(tx(c.convLabel)) + '</label>' +
      '<div class="bolsa"><input id="conv-in" type="number" min="0" step="0.01" value="20"><b id="conv-c" style="font:400 28px var(--f-display)">2000</b></div><p id="conv-out" style="margin:8px 0 0" aria-live="polite"></p></div>' +
      '<div class="dos-col"><div><span class="etq">' + esc(tx(c.req)) + '</span>' +
      cod('curl https://api.stripe.com/v1/payment_intents \\\n  -u "sk_test_YOUR_KEY:" \\\n  -d amount=2000 \\\n  -d currency=usd \\\n  -d "automatic_payment_methods[enabled]=true"') +
      '</div><div><span class="etq">' + esc(tx(c.res)) + '</span>' +
      cod('{\n  "id": "pi_3Example",\n  "object": "payment_intent",\n  "amount": 2000,\n  "currency": "usd",\n  "status": "requires_payment_method",\n  "client_secret": "pi_3Example_secret_Example",\n  "latest_charge": null,\n  "livemode": false\n}', 'json') +
      '</div></div><h5>' + esc(tx(c.read)) + '</h5>' + list(c.readList) +
      '<p>' + esc(tx(c.save)) + '</p>' +
      cod('const json = pm.response.json();\npm.collectionVariables.set("payment_intent_id", json.id);');
  }, bind: function (p) {
    var inp = $('#conv-in', p);
    function upd() {
      var v = parseFloat(inp.value), cents = Math.round(v * 100);
      if (isNaN(v) || v < 0) { $('#conv-c', p).textContent = '—'; $('#conv-out', p).textContent = ''; return; }
      $('#conv-c', p).textContent = cents;
      $('#conv-out', p).textContent = cents < 50 ? tx(X.minWarn) : tx(G.create.convOut).replace('{c}', cents);
    }
    inp.addEventListener('input', upd); upd();
  } };

  /* 3 · confirmar */
  STEPS[3] = { html: function () {
    var c = G.confirm;
    var rows = c.params.map(function (r) { return [r[0], r[1], r[2]]; });
    return h4(3) + '<p>' + esc(tx(c.lead)) + '</p>' + table(c.th, rows, { code: [0] }) +
      '<div class="caja-g"><button type="button" class="mini oscuro" id="run-conf">' + esc(tx(c.simulate)) + '</button>' +
      '<div class="flujo" id="flujo">' + X.flow.map(function (f, i) { return '<div class="paso"><span>' + esc(tx(f)) + '</span><small>' + esc(tx(X.flowSub[i])) + '</small></div>'; }).join('') + '</div>' +
      '<div id="conf-out" aria-live="polite"></div></div>' +
      '<h5>' + esc(tx(c.statusTitle)) + '</h5>' + table(c.th2, c.statuses, { code: [0] }) + '<p>' + esc(tx(c.outcomes)) + '</p><p>' + esc(tx(c.save)) + '</p>' +
      cod('const json = pm.response.json();\npm.collectionVariables.set("charge_id", json.latest_charge);\npm.test("Payment succeeded", () => pm.expect(json.status).to.eql("succeeded"));');
  }, bind: function (p) {
    $('#run-conf', p).addEventListener('click', function () {
      clearTimers();
      var pasos = $$('#flujo .paso', p), out = $('#conf-out', p);
      out.innerHTML = ''; pasos.forEach(function (x) { x.className = 'paso'; });
      pasos.forEach(function (x, i) {
        later(function () { if (i) pasos[i - 1].classList.replace('on', 'ok'); x.classList.add('on'); }, i * 650);
      });
      later(function () {
        pasos[3].classList.replace('on', 'ok');
        out.innerHTML = '<span class="estado ok">HTTP 200 · status: succeeded</span>' +
          cod('curl https://api.stripe.com/v1/payment_intents/pi_3Example/confirm \\\n  -u "sk_test_YOUR_KEY:" \\\n  -d payment_method=pm_card_visa \\\n  -d return_url="https://example.com/return"') +
          cod('{\n  "id": "pi_3Example",\n  "object": "payment_intent",\n  "amount": 2000,\n  "amount_received": 2000,\n  "currency": "usd",\n  "status": "succeeded",\n  "latest_charge": "ch_3Example",\n  "livemode": false\n}', 'json');
      }, 4 * 650);
    });
  } };

  /* 4 · rechazos */
  STEPS[4] = { html: function () {
    var d = G.decline;
    return h4(4) + '<p>' + esc(tx(d.lead)) + '</p><p class="nota-g">' + esc(tx(d.http402)) + '</p><h5>' + esc(tx(d.pick)) + '</h5><div class="chips-g">' +
      d.cases.map(function (c, i) { return '<button type="button" class="chip" data-case="' + i + '" aria-pressed="false">' + esc(tx(c.n)) + '</button>'; }).join('') +
      '</div><div class="caja-g" id="dec-det" aria-live="polite"><p style="margin:0">' + esc(tx(X.pick)) + '</p></div>' +
      '<h5>' + esc(tx(d.order)) + '</h5>' + list(d.orderList, true) + '<p>' + esc(tx(d.after)) + '</p>';
  }, bind: function (p) {
    var d = G.decline;
    function show(i) {
      var c = d.cases[i];
      $$('[data-case]', p).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-case') === i)); });
      var box = $('#dec-det', p);
      box.innerHTML = '<p style="margin:0 0 10px">' + esc(tx(c.d)) + '</p>' +
        '<div class="dos-col"><div><span class="etq">' + esc(tx(d.method)) + '</span><code>' + esc(c.pm) + '</code></div><div><span class="etq">' + esc(tx(d.cardNo)) + '</span><code>' + esc(c.card) + '</code></div></div>' +
        '<button type="button" class="mini oscuro" id="run-dec">' + esc(tx(d.run)) + '</button><div id="dec-out" aria-live="polite" style="margin-top:14px"></div>';
      $('#run-dec', box).addEventListener('click', function () {
        var err = { code: c.code };
        if (c.dc) err.decline_code = c.dc;
        err.message = c.msg;
        err.payment_intent = { id: 'pi_3Example', status: 'requires_payment_method' };
        err.type = 'card_error';
        $('#dec-out', box).innerHTML = '<span class="estado mal">HTTP 402 · card_error</span>' + cod(JSON.stringify({ error: err }, null, 2), 'json') +
          '<p class="nota-g"><b>' + esc(tx(d.nextLabel)) + ':</b> ' + esc(tx(c.next)) + '</p>';
        if (hasG && !RM) gsap.from('#dec-out', { opacity: 0, y: 12, duration: .4 });
      });
    }
    $$('[data-case]', p).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-case')); }); });
  } };

  /* 5 · reembolso */
  var refundState = { total: 2000, done: 0, hist: [] };
  function money(c) { return '$' + (c / 100).toFixed(2); }
  STEPS[5] = { html: function () {
    var r = G.refund;
    return h4(5) + '<p>' + esc(tx(r.lead)) + '</p>' + table(r.th, r.params.map(function (x) { return [x[0], x[1], x[2]]; }), { code: [0] }) +
      '<div class="caja-g"><h5>' + esc(tx(r.calcTitle)) + '</h5>' +
      '<label class="etq" for="ref-in">' + esc(tx(r.amount)) + ' (USD)</label>' +
      '<div class="bolsa"><input id="ref-in" type="number" min="0" step="0.01" value="5"><div><button type="button" class="mini oscuro" id="ref-go">' + esc(tx(r.refundBtn)) + '</button> <button type="button" class="mini" id="ref-reset">' + esc(tx(r.reset)) + '</button></div></div>' +
      '<div class="barra-r" style="margin:14px 0 6px" aria-hidden="true"><i id="rb-a"></i><i id="rb-b"></i></div>' +
      '<p id="ref-info" style="margin:0 0 10px;font-weight:700"></p><p id="ref-msg" aria-live="polite" style="margin:0 0 10px"></p>' +
      '<h5 style="margin-top:14px">' + esc(tx(r.history)) + '</h5><div id="ref-hist"></div></div>' +
      cod('curl https://api.stripe.com/v1/refunds \\\n  -u "sk_test_YOUR_KEY:" \\\n  -d payment_intent=pi_3Example \\\n  -d amount=500') + list(r.rules);
  }, bind: function (p) {
    var r = G.refund;
    function paint() {
      var s = refundState, left = s.total - s.done;
      $('#rb-a', p).style.width = (s.done / s.total * 100) + '%';
      $('#rb-b', p).style.width = (left / s.total * 100) + '%';
      $('#ref-info', p).textContent = tx(X.paid) + ' ' + money(s.total) + ' · ' + tx(X.refd) + ' ' + money(s.done) + ' · ' + tx(X.left) + ' ' + money(left);
      $('#ref-hist', p).innerHTML = s.hist.map(function (h, i) { return '<div class="linea-log r">re_3Example' + (i + 1) + ' · ' + money(h) + '</div>'; }).join('');
      $('#ref-go', p).disabled = left === 0;
      if (left === 0) $('#ref-msg', p).textContent = tx(r.fully);
    }
    $('#ref-go', p).addEventListener('click', function () {
      var cents = Math.round(parseFloat($('#ref-in', p).value) * 100), left = refundState.total - refundState.done, msg = $('#ref-msg', p);
      if (isNaN(cents) || cents <= 0) { msg.textContent = tx(X.badAmt); return; }
      if (cents > left) { msg.textContent = tx(X.tooMuch); return; }
      msg.textContent = ''; refundState.done += cents; refundState.hist.push(cents); paint();
    });
    $('#ref-reset', p).addEventListener('click', function () { refundState = { total: 2000, done: 0, hist: [] }; $('#ref-msg', p).textContent = ''; paint(); });
    paint();
  } };

  /* 6 · idempotencia */
  var idemSeen = {}, idemKey = '', idemLog = [];
  function newKey() { idemKey = 'order-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.random().toString(36).slice(2, 6); }
  newKey();
  STEPS[6] = { html: function () {
    var d = G.idem;
    return h4(6) + '<p>' + esc(tx(d.lead)) + '</p>' +
      cod('curl https://api.stripe.com/v1/payment_intents \\\n  -u "sk_test_YOUR_KEY:" \\\n  -H "Idempotency-Key: order-4821-attempt-1" \\\n  -d amount=2000 \\\n  -d currency=usd') +
      '<div class="caja-g"><h5>' + esc(tx(d.demoTitle)) + '</h5>' +
      '<div class="dos-col"><div><label class="etq" for="id-key">' + esc(tx(d.key)) + '</label><input id="id-key" type="text" readonly></div>' +
      '<div><label class="etq" for="id-amt">' + esc(tx(d.amountLbl)) + '</label><input id="id-amt" type="number" min="50" step="50" value="2000"></div></div>' +
      '<button type="button" class="mini oscuro" id="id-send">' + esc(tx(d.send)) + '</button> <button type="button" class="mini" id="id-new">' + esc(tx(d.newKey)) + '</button>' +
      '<h5 style="margin-top:16px">' + esc(tx(d.log)) + '</h5><div id="id-log" aria-live="polite"></div></div>' +
      '<h5>' + esc(tx(d.behavesTitle)) + '</h5>' + list(d.behaves) + '<p class="nota-g">' + esc(tx(d.after5xx)) + '</p>';
  }, bind: function (p) {
    var d = G.idem;
    function paint() {
      $('#id-key', p).value = idemKey;
      $('#id-log', p).innerHTML = idemLog.map(function (l) { return '<div class="linea-log ' + l.c + '">' + esc(l.t) + '</div>'; }).join('') || '<small style="opacity:.8">—</small>';
    }
    $('#id-send', p).addEventListener('click', function () {
      var amt = String(parseInt($('#id-amt', p).value, 10) || 0), seen = idemSeen[idemKey], line, c, note;
      if (seen === undefined) { idemSeen[idemKey] = amt; c = ''; note = tx(d.first) + ' (' + tx(X.firstLog) + ')'; line = '200 · pi_3' + idemKey.replace(/\W/g, '').slice(-6); }
      else if (seen === amt) { c = 'r'; note = tx(d.replay); line = '200 · Idempotent-Replayed: true'; }
      else { c = 'e'; note = tx(d.mismatch); line = tx(X.errLog); }
      idemLog.unshift({ c: c, t: 'POST /v1/payment_intents · amount=' + amt + ' · ' + idemKey + ' → ' + line + '\n' + note });
      idemLog = idemLog.slice(0, 6); paint();
    });
    $('#id-new', p).addEventListener('click', function () { newKey(); paint(); });
    paint();
  } };

  /* 7 · solución de problemas */
  STEPS[7] = { html: function () {
    var t = G.trouble;
    return h4(7) + '<p>' + esc(tx(t.lead)) + '</p><div class="chips-g">' +
      t.http.map(function (h, i) { return '<button type="button" class="chip" data-http="' + i + '" aria-pressed="false">' + esc(h[0]) + '</button>'; }).join('') +
      '</div><div class="caja-g" id="http-det" aria-live="polite"><p style="margin:0">' + esc(tx(X.pick)) + '</p></div>' +
      '<h5>' + esc(tx(t.symTitle)) + '</h5>' + table([t.causeLbl.constructor === Object ? L('Symptom', 'Síntoma', 'Sintoma') : '', t.causeLbl, t.doLbl], t.sym) +
      '<h5>' + esc(tx(ui('guide.sources') && PF.UI['guide.sources'])) + '</h5><div class="fuentes">' +
      G.sources.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + ' ↗</a>'; }).join('') + '</div>';
  }, bind: function (p) {
    var t = G.trouble;
    function show(i) {
      var h = t.http[i];
      $$('[data-http]', p).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-http') === i)); });
      $('#http-det', p).innerHTML = '<span class="estado ' + (h[0] === '402' ? 'mal' : 'espera') + '">HTTP ' + esc(h[0]) + ' · ' + esc(h[1]) + '</span>' +
        '<p><b>' + esc(tx(t.causeLbl)) + ':</b> ' + esc(tx(h[2])) + '</p><p style="margin:0"><b>' + esc(tx(t.doLbl)) + ':</b> ' + esc(tx(h[3])) + '</p>';
    }
    $$('[data-http]', p).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-http')); }); });
  } };

  var panel = $('#g-panel');
  function renderGuideNav() {
    $('#g-pasos').innerHTML = G.steps.map(function (s, i) {
      return '<li><button type="button" data-i="' + i + '" class="' + (visited[i] ? 'visto' : '') + '"' + (i === gi ? ' aria-current="step"' : '') + '><span class="nn">' + (visited[i] && i !== gi ? '✓' : (i + 1)) + '</span><span>' + esc(tx(s.n)) + '</span></button></li>';
    }).join('');
    var n = Object.keys(visited).length;
    $('#g-medidor').style.width = (n / G.steps.length * 100) + '%';
    $('#g-contador').textContent = n;
    $('#g-prev').textContent = '← ' + ui('guide.prev');
    $('#g-next').textContent = ui('guide.next') + ' →';
    $('#g-prev').disabled = gi === 0;
    $('#g-next').disabled = gi === G.steps.length - 1;
  }
  function renderGuide(focus) {
    clearTimers();
    visited[gi] = true;
    renderGuideNav();
    panel.innerHTML = STEPS[gi].html();
    STEPS[gi].bind(panel);
    if (hasG && !RM) gsap.fromTo(panel.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4, stagger: .04, clearProps: 'all' });
    if (focus) { panel.scrollTop = 0; try { panel.focus({ preventScroll: true }); } catch (e) {} }
  }
  function go(i, focus) { gi = Math.max(0, Math.min(G.steps.length - 1, i)); renderGuide(focus !== false); }

  $('#g-pasos').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) go(+b.getAttribute('data-i')); });
  $('#g-prev').addEventListener('click', function () { go(gi - 1); });
  $('#g-next').addEventListener('click', function () { go(gi + 1); });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'); if (b) { go(stepIdx(b.getAttribute('data-go'))); return; }
    var c = e.target.closest('[data-cp]');
    if (c && navigator.clipboard) {
      navigator.clipboard.writeText(c.getAttribute('data-code')).then(function () {
        c.textContent = ui('guide.copied'); setTimeout(function () { c.textContent = ui('guide.copy'); }, 1400);
      }).catch(function () {});
    }
  });
  function setFull(v) {
    full = v;
    $('#guia').classList.toggle('full', v);
    document.body.classList.toggle('fijo', v);
    $('#g-full').setAttribute('aria-pressed', String(v));
    $('#g-full').textContent = ui(v ? 'guide.close' : 'guide.full');
    if (!v) { var r = $('#guia').getBoundingClientRect(); if (r.top < 0) $('#guia').scrollIntoView(); }
  }
  $('#g-full').addEventListener('click', function () { setFull(!full); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && full) setFull(false); });
  $('#g-descarga').setAttribute('href', CFG.postman);

  /* ============================================================
     ANATOMÍA DE UN ARTÍCULO
     ============================================================ */
  var anatSel = 0;
  function renderAnat() {
    $('#capas').innerHTML = PF.ANATOMY.map(function (a, i) {
      return '<li><button type="button" data-a="' + i + '" aria-pressed="' + (i === anatSel) + '"><span class="nn">' + (i + 1) + '</span>' + esc(tx(a.n)) + '</button></li>';
    }).join('');
    var a = PF.ANATOMY[anatSel];
    $('#anat-detalle').innerHTML = '<span class="etiqueta">' + (anatSel + 1) + ' ' + esc(tx(X.of)) + ' ' + PF.ANATOMY.length + '</span><h4>' + esc(tx(a.n)) + '</h4><p>' + esc(tx(a.d)) + '</p>';
  }
  $('#capas').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    anatSel = +b.getAttribute('data-a'); renderAnat();
    if (hasG && !RM) gsap.from('#anat-detalle', { opacity: 0, x: 16, duration: .35 });
  });

  /* ============================================================
     HOJA DE VIDA INTERACTIVA
     ============================================================ */
  var cvJob = 'tw', cvSkill = null, cvAnim = false, langsSeen = false;
  var T0 = 2021, T1 = 2027, NOW = 2026.95;
  function jobById(id) { for (var i = 0; i < PF.JOBS.length; i++) if (PF.JOBS[i].id === id) return PF.JOBS[i]; return PF.JOBS[0]; }
  function skillName(id) { for (var i = 0; i < PF.SKILLS.length; i++) if (PF.SKILLS[i].id === id) return tx(PF.SKILLS[i].n); return id; }
  function jobHas(j, s) { return j.items.some(function (it) { return it[0].indexOf(s) > -1; }); }
  function shortTitle(j) { return tx(j.title).split(/ \| |, /)[0]; }

  function renderTimeline() {
    function bar(j) {
      var from = j.from, to = j.to || NOW;
      var left = (from - T0) / (T1 - T0) * 100, w = (to - from) / (T1 - T0) * 100;
      var dim = cvSkill && !jobHas(j, cvSkill);
      return '<button type="button" class="barra-j' + (dim ? ' dim' : '') + '" role="tab" data-j="' + j.id + '" aria-selected="' + (j.id === cvJob) + '" style="left:' + left.toFixed(2) + '%;width:' + w.toFixed(2) + '%" title="' + esc(tx(j.title)) + '"><span>' + esc(shortTitle(j)) + '</span><b>' + esc(j.to ? j.dates : j.dates + ' →') + '</b></button>';
    }
    var jobs = PF.JOBS, row1 = jobs.filter(function (j) { return !j.parallel; }), row2 = jobs.filter(function (j) { return j.parallel; });
    var ticks = '';
    for (var y = 2021; y <= 2026; y++) ticks += '<span style="left:' + ((y - T0) / (T1 - T0) * 100) + '%">' + y + '</span>';
    ticks += '<span style="left:100%;transform:translateX(-100%)">' + esc(ui('cv.present')) + '</span>';
    $('#linea').innerHTML = '<div class="fila-l">' + row1.map(bar).join('') + '</div><div class="fila-l">' + row2.map(bar).join('') + '</div><div class="ejes" aria-hidden="true">' + ticks + '</div>';
  }
  function renderFilters() {
    $('#cv-filtros').innerHTML = '<button type="button" class="chipc" data-s="" aria-pressed="' + (!cvSkill) + '">' + esc(ui('cv.all')) + '</button>' +
      PF.SKILLS.map(function (s) { return '<button type="button" class="chipc" data-s="' + s.id + '" aria-pressed="' + (cvSkill === s.id) + '">' + esc(tx(s.n)) + '</button>'; }).join('');
    var n = 0, m = 0;
    if (cvSkill) PF.JOBS.forEach(function (j) { var c = j.items.filter(function (it) { return it[0].indexOf(cvSkill) > -1; }).length; n += c; if (c) m++; });
    $('#cv-contador').textContent = cvSkill ? n + ' ' + ui('cv.highlights') + ' · ' + m + ' ' + tx(X.roles) : '';
  }
  function renderJob() {
    var j = jobById(cvJob);
    $('#cargo').innerHTML = '<h3>' + esc(tx(j.title)) + '</h3><div class="org"><b>' + esc(tx(j.org)) + '</b><span>' + esc(j.to ? j.dates : j.dates + ' – ' + ui('cv.present')) + '</span></div><ul>' +
      j.items.map(function (it) {
        var on = cvSkill && it[0].indexOf(cvSkill) > -1, off = cvSkill && !on;
        return '<li class="' + (on ? 'on' : off ? 'off' : '') + '"><div>' + esc(tx(it[1])) + '<div class="tg">' + it[0].map(function (s) { return '<i>' + esc(skillName(s)) + '</i>'; }).join('') + '</div></div></li>';
      }).join('') + '</ul>';
    if (cvAnim && hasG && !RM) gsap.from('#cargo li', { opacity: 0, y: 14, duration: .4, stagger: .05, clearProps: 'all' });
    cvAnim = false;
  }
  function renderEdu() {
    $('#cv-edu').innerHTML = '<h3>' + esc(ui('cv.education')) + '</h3>' + PF.EDU.map(function (e) {
      return '<div class="edu-i"><b>' + esc(tx(e.n)) + '</b><span>' + esc(e.o) + ' · ' + esc(e.d) + '</span></div>';
    }).join('');
  }
  function renderLangs() {
    $('#cv-idiomas').innerHTML = '<h3>' + esc(ui('cv.languages')) + '</h3>' + PF.LANGS.map(function (l) {
      return '<div class="idio"><div><span>' + esc(tx(l.n)) + '</span><span>' + esc(tx(l.lv)) + '</span></div><div class="m"><i data-p="' + l.p + '"></i></div></div>';
    }).join('');
    var bars = $$('#cv-idiomas .m i');
    function fill() { bars.forEach(function (b, k) { if (!RM && !langsSeen) { b.style.transition = 'width 1.1s cubic-bezier(.3,1.2,.5,1) ' + (k * .15) + 's'; } b.style.width = b.getAttribute('data-p') + '%'; }); langsSeen = true; }
    if (langsSeen || !io) fill();
    else { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fill(); o.disconnect(); } }, { threshold: .4 }); o.observe($('#cv-idiomas')); }
  }
  function renderCV() { renderTimeline(); renderFilters(); renderJob(); renderEdu(); renderLangs(); }

  $('#linea').addEventListener('click', function (e) {
    var b = e.target.closest('[data-j]'); if (!b) return;
    cvJob = b.getAttribute('data-j'); cvAnim = true; renderTimeline(); renderJob();
  });
  $('#cv-filtros').addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]'); if (!b) return;
    var s = b.getAttribute('data-s') || null;
    cvSkill = (cvSkill === s) ? null : s;
    if (cvSkill && !jobHas(jobById(cvJob), cvSkill)) {
      for (var i = 0; i < PF.JOBS.length; i++) if (jobHas(PF.JOBS[i], cvSkill)) { cvJob = PF.JOBS[i].id; break; }
    }
    cvAnim = true; renderCV();
  });

  /* ============================================================
     PROYECTOS
     ============================================================ */
  var projF = 'all', COL = ['#e8c35a', '#bfe8d3', '#f5b6d0', '#f2a272', '#a9d9b8', '#dfb1b3'];
  function renderProj() {
    var f = [['all', 'proj.all'], ['learning', 'proj.learning'], ['games', 'proj.games'], ['tools', 'proj.tools']];
    $('#proy-filtros').innerHTML = f.map(function (x) { return '<button type="button" class="chipc" data-f="' + x[0] + '" aria-pressed="' + (projF === x[0]) + '">' + esc(ui(x[1])) + '</button>'; }).join('');
    var list = PF.PROJECTS.filter(function (p) { return projF === 'all' || p.cat.indexOf(projF) > -1; });
    $('#proy-lista').innerHTML = list.map(function (p, i) {
      return '<article class="tarjeta proy"><div class="franja" style="background:' + COL[i % COL.length] + '"></div><h3>' + esc(tx(p.t)) + '</h3><p>' + esc(tx(p.d)) + '</p>' +
        '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        (p.url ? '<a class="btn" href="' + esc(safeUrl(p.url)) + '" target="_blank" rel="noopener">' + esc(tx(p.b)) + ' ↗</a>' : '') + '</article>';
    }).join('');
    tilt($('#proy-lista'));
    if (hasG && !RM) gsap.from('#proy-lista .proy', { opacity: 0, y: 20, scale: .96, duration: .45, stagger: .06, clearProps: 'all' });
  }
  $('#proy-filtros').addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) { projF = b.getAttribute('data-f'); renderProj(); } });

  /* ============================================================
     GITHUB
     ============================================================ */
  var ghData = null, ghFallback = false;
  function hidden(name) { return (CFG.ocultarRepos || []).some(function (h) { return name.toLowerCase().indexOf(h.toLowerCase()) > -1; }); }
  function renderGH() {
    var st = $('#gh-estado'), box = $('#gh-lista');
    if (!ghData) { st.textContent = ui('gh.loading'); box.innerHTML = ''; return; }
    st.textContent = ghFallback ? ui('gh.fallback') : ui('gh.ok').replace('{u}', CFG.githubUser);
    if (!ghData.length) { box.innerHTML = '<p>' + esc(tx(X.noRepos)) + '</p>'; return; }
    box.innerHTML = ghData.map(function (r) {
      return '<article class="tarjeta repo"><h3>' + esc(r.nombre) + '</h3><p>' + esc(tx(r.descripcion) || '—') + '</p><div class="meta">' +
        (r.lenguaje ? '<span>' + esc(r.lenguaje) + '</span>' : '') + (r.estrellas ? '<span>★ ' + r.estrellas + '</span>' : '') + '</div>' +
        '<a class="btn" href="' + esc(safeUrl(r.url)) + '" target="_blank" rel="noopener">' + esc(ui('gh.code')) + ' ↗</a>' +
        (r.demo ? ' <a class="btn claro" href="' + esc(safeUrl(r.demo)) + '" target="_blank" rel="noopener">' + esc(ui('gh.demo')) + ' ↗</a>' : '') + '</article>';
    }).join('');
    tilt(box); rv(box);
  }
  function loadGH() {
    ghData = null; renderGH();
    var done = false;
    function fb() { if (done) return; done = true; ghFallback = true; ghData = CFG.repos.slice(); renderGH(); }
    if (!window.fetch) { fb(); return; }
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); fb(); }, 6000);
    fetch('https://api.github.com/users/' + encodeURIComponent(CFG.githubUser) + '/repos?sort=updated&per_page=30', { headers: { Accept: 'application/vnd.github+json' }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rs) {
        clearTimeout(to); if (done) return; done = true; ghFallback = false;
        ghData = rs.filter(function (r) { return !r.fork && !r.private && !hidden(r.name); }).slice(0, 12).map(function (r) {
          return { nombre: r.name, descripcion: r.description || '', url: r.html_url, demo: r.has_pages ? 'https://' + CFG.githubUser + '.github.io/' + r.name + '/' : '', lenguaje: r.language || '', estrellas: r.stargazers_count };
        });
        renderGH();
      }).catch(function () { clearTimeout(to); fb(); });
  }

  /* ============================================================
     CANVA
     ============================================================ */
  function renderCanva() {
    $('#canva-lista').innerHTML = CFG.canva.map(function (c, i) {
      return '<a class="tarjeta canva-card" href="' + esc(safeUrl(c.url)) + '" target="_blank" rel="noopener" title="' + esc(tx(X.opened)) + '"><div class="portada" style="background:' + esc(c.color) + '">' + starSvg('#f7eeea') +
        (c.thumb ? '<img class="' + (/\.png$/.test(c.thumb) ? 'logo' : '') + '" src="' + esc(c.thumb) + '" alt="" loading="lazy" data-th="' + i + '">' : '') + '</div><div class="txt"><h3>' + esc(c.t) + '</h3><p>' + esc(tx(c.d)) + '</p></div></a>';
    }).join('');
    $$('#canva-lista img').forEach(function (im) { im.addEventListener('error', function () { im.remove(); }); });
  }
  $('#f-canva').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#i-canva').value.trim(), box = $('#visor'), u, m;
    try { u = new URL(v); } catch (x) { box.textContent = ui('des.invalid'); return; }
    m = /^\/design\/([\w-]+)\/([\w-]+)\/(view|edit|watch)/.exec(u.pathname);
    if (!/(^|\.)canva\.com$/.test(u.hostname) || !m) { box.textContent = ui('des.bad'); return; }
    box.innerHTML = '<iframe src="https://www.canva.com/design/' + esc(m[1]) + '/' + esc(m[2]) + '/view?embed" title="Canva" loading="lazy" allowfullscreen></iframe>';
  });


  /* ============================================================
     VIDEOS (Remotion)
     ============================================================ */
  var vidObs = null;
  var ICON_FS = '<svg class="i-in" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="i-out" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function vidById(id) { return PF.VIDEOS.filter(function (v) { return v.id === id; })[0]; }
  function marcoHTML(v, preload) {
    return '<div class="vid-marco"><video muted loop playsinline preload="' + preload + '" poster="assets/video/' + v.id + '.jpg" src="assets/video/' + v.id + '.mp4" aria-label="' + esc(tx(v.t)) + '"></video>' +
      '<button type="button" class="vid-fs" data-vf aria-label="' + esc(ui('vid.full')) + '" title="' + esc(ui('vid.full')) + '">' + ICON_FS + '</button></div>';
  }
  function btnsHTML() {
    return '<div class="vid-btns"><button type="button" class="mini oscuro" data-vp>' + esc(ui('vid.play')) + '</button> <button type="button" class="mini" data-vr>' + esc(ui('vid.replay')) + '</button></div>';
  }
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function toggleFS(marco) {
    var v = $('video', marco);
    if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    var req = marco.requestFullscreen || marco.webkitRequestFullscreen;
    if (req) { var r = req.call(marco); if (r && r.catch) r.catch(function () { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); }); }
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    v.dataset.manual = '1'; v.play().catch(function () {});
  }
  function syncFS() {
    var cur = fsEl();
    $$('.vid-marco').forEach(function (m) {
      var on = m === cur, b = $('[data-vf]', m), v = $('video', m);
      m.classList.toggle('pantalla', on); v.controls = on;
      var t = ui(on ? 'vid.exit' : 'vid.full'); b.setAttribute('aria-label', t); b.title = t;
    });
  }
  document.addEventListener('fullscreenchange', syncFS);
  document.addEventListener('webkitfullscreenchange', syncFS);
  function wireVideos(root) {
    $$('.vid-marco', root).forEach(function (m) {
      if (m.dataset.w) return; m.dataset.w = '1';
      var v = $('video', m), host = m.parentNode, pb = $('[data-vp]', host), rb = $('[data-vr]', host);
      function lab() { if (pb) pb.textContent = ui(v.paused ? 'vid.play' : 'vid.pause'); }
      v.addEventListener('play', lab); v.addEventListener('pause', lab);
      $('[data-vf]', m).addEventListener('click', function () { toggleFS(m); });
      v.addEventListener('dblclick', function () { toggleFS(m); });
      if (pb) pb.addEventListener('click', function () { v.dataset.manual = '1'; if (v.paused) v.play().catch(function () {}); else v.pause(); });
      if (rb) rb.addEventListener('click', function () { v.currentTime = 0; v.dataset.manual = '1'; v.play().catch(function () {}); });
      if (vidObs) vidObs.observe(v);
    });
  }
  function renderVideos() {
    if (vidObs) vidObs.disconnect();
    vidObs = null;
    if ('IntersectionObserver' in window && !RM) {
      vidObs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (v.dataset.manual || v.closest('dialog')) return;
          if (e.isIntersecting) v.play().catch(function () {}); else v.pause();
        });
      }, { threshold: .5 });
    }
    /* vídeos dentro de las secciones */
    $$('.vid-slot').forEach(function (sl) {
      var v = vidById(sl.getAttribute('data-vid')), k = sl.getAttribute('data-k');
      sl.innerHTML = '<div class="vid-bloque tarjeta">' + marcoHTML(v, 'metadata') +
        '<div class="vid-texto"><h3>' + esc(ui('vid.' + k + '.t')) + '</h3><p>' + esc(ui('vid.' + k + '.d')) + '</p>' + btnsHTML() + '</div></div>';
      wireVideos(sl);
    });
    /* galería de la pestaña Videos */
    var box = $('#vid-lista');
    box.innerHTML = PF.VIDEOS.map(function (v) {
      return '<article class="tarjeta vid">' + marcoHTML(v, 'metadata') +
        '<h3>' + esc(tx(v.t)) + '</h3><p>' + esc(tx(v.d)) + '</p><ul class="tags">' + v.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' + btnsHTML() + '</article>';
    }).join('');
    wireVideos(box);
    tilt(box); rv(box);
    $('#vid-cerrar').setAttribute('aria-label', ui('vid.close'));
  }
  /* presentación animada (ventana emergente desde la portada) */
  var modal = $('#vid-modal'), modalBody = $('#vid-modal-cuerpo');
  function closeModal() {
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    var v = $('video', modalBody); if (v) v.pause();
    if (modal.open) modal.close();
  }
  $('#hero-video').addEventListener('click', function () {
    var v = vidById('intro');
    modalBody.innerHTML = marcoHTML(v, 'auto') + btnsHTML();
    wireVideos(modalBody);
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
    var vv = $('video', modalBody); vv.dataset.manual = '1'; vv.currentTime = 0; vv.play().catch(function () {});
    $('#vid-cerrar').focus();
  });
  $('#vid-cerrar').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  modal.addEventListener('close', function () { var v = $('video', modalBody); if (v) v.pause(); modalBody.innerHTML = ''; $('#hero-video').focus(); });
  function playVisible() { /* el observador reanuda los videos al mostrarse la pestaña */ }

  /* ---------- contacto ---------- */
  $('#c-correo').setAttribute('href', 'mailto:' + CFG.correo);
  $('#c-linkedin').setAttribute('href', safeUrl(CFG.linkedin));
  $('#c-linkedin').setAttribute('target', '_blank');
  $('#c-texto').textContent = CFG.correo;

  /* ---------- selector de idioma ---------- */
  function renderAll() {
    applyStatic(); typeRoles(); renderGuide(false); renderAnat(); renderCV(); renderProj(); renderGH(); renderCanva(); renderVideos();
    rv($('#tab-' + currentTab));
  }
  $$('.idiomas button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang'); if (l === lang) return;
      lang = l; try { localStorage.setItem('pf-lang', lang); } catch (e) {}
      renderAll();
    });
  });

  renderAll();
  route(true);
  loadGH();
})();
