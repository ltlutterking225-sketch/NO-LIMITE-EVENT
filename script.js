(function () {
  'use strict';

  var SUPABASE_URL = '';   
  var SUPABASE_KEY = '';   

  var CONTACTS = ['2250103889012', '2250708308346', '2250789042338', '2250778430952'];

  var START = Date.UTC(2026, 11, 22, 20, 0, 0);   
  var END   = Date.UTC(2026, 11, 23, 6, 0, 0);    

  var PAUSE_MS = 30000;   


  var $ = function (id) { return document.getElementById(id); };
  function pad(n) { return String(n).padStart(2, '0'); }

  function lastSent() {
    try { return parseInt(localStorage.getItem('nl_last'), 10) || 0; } catch (e) { return 0; }
  }
  function markSent() {
    try { localStorage.setItem('nl_last', String(Date.now())); } catch (e) {}
  }


  var timer;

  function tick() {
    var now = Date.now();

    if (now >= END) {                          
      $('count').style.display = 'none';
      $('live').style.display  = 'none';
      $('over').style.display  = 'block';
      clearInterval(timer);                    
      return;
    }
    if (now >= START) {                        
      $('count').style.display = 'none';
      $('live').style.display  = 'block';
      return;
    }

    var s = Math.floor((START - now) / 1000);  
    $('d').textContent = Math.floor(s / 86400);
    $('h').textContent = pad(Math.floor(s % 86400 / 3600));
    $('m').textContent = pad(Math.floor(s % 3600 / 60));
    $('s').textContent = pad(s % 60);
  }

  tick();
  timer = setInterval(tick, 1000 );

  function openWhatsApp(number, message) {
    var a = document.createElement('a');
    a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();                  
    document.body.removeChild(a);
  }


  function saveReservation(nom, tel, nb) {
    if (!SUPABASE_URL || !SUPABASE_KEY) return Promise.resolve('skip');

    var headers = {
      'apikey': SUPABASE_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    };
    
    if (SUPABASE_KEY.indexOf('eyJ') === 0) headers['Authorization'] = 'Bearer ' + SUPABASE_KEY;

    var ctrl = new AbortController();
    var stop = setTimeout(function () { ctrl.abort(); }, 8000);   // coupe après 8 s

    return fetch(SUPABASE_URL + '/rest/v1/reservations', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({ name: nom, phone: tel, tickets: nb }),
      signal: ctrl.signal
    }).then(function (r) {
      clearTimeout(stop);
      if (r.ok) return 'ok';
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (j.message === 'limite_numero') return 'limite';
        if (j.message === 'complet')       return 'complet';
        return 'fail';
      });
    }).catch(function () {
      clearTimeout(stop);
      return 'net';
    });
  }

  var form = $('resa');
  var err  = $('err');
  var btn  = $('send');

  function say(text, ok) {
    err.className = ok ? 'err ok' : 'err';
    err.textContent = text;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();   

    if ($('site').value) { say('Termine ta réservation sur WhatsApp.', true); return; }

    if (Date.now() - lastSent() < PAUSE_MS) {
      say('Patiente quelques secondes avant de renvoyer.');
      return;
    }

    var nom     = $('nom').value.trim().slice(0, 60);
    var tel     = $('tel').value.replace(/[^0-9+ ]/g, '').trim().slice(0, 20);
    var chiffres = tel.replace(/\D/g, '');
    var nb      = parseInt($('nb').value, 10);
    var contact = $('contact').value;

    if (!nom) { say('Écris ton nom pour continuer.'); $('nom').focus(); return; }
    if (chiffres.length < 8 || chiffres.length > 15) {
      say('Écris un numéro valide (8 à 15 chiffres).'); $('tel').focus(); return;
    }
    if (!(nb >= 1 && nb <= 6)) { say('Choisis entre 1 et 6 tickets.'); return; }
    if (CONTACTS.indexOf(contact) === -1) { say('Choisis un contact dans la liste.'); return; }
    say('');

    btn.disabled = true;   
    markSent();

    var msg = 'Bonjour, je veux réserver ' + nb + ' ticket(s) pour NO LIMITE, ' +
              'le 22 décembre 2026 à Eden Beach. Nom : ' + nom + '. Tel : ' + tel + '.';
    openWhatsApp(contact, msg);

    saveReservation(nom, tel, nb).then(function (res) {
      btn.disabled = false;
      if (res === 'ok')        say('Réservation enregistrée. Termine sur WhatsApp.', true);
      else if (res === 'skip') say('Termine ta réservation sur WhatsApp.', true);
      else if (res === 'limite')  say('Trop de réservations avec ce numéro aujourd’hui. Écris-nous sur WhatsApp.');
      else if (res === 'complet') say('La soirée est complète. Écris-nous sur WhatsApp.');
      else if (res === 'net')  say('Connexion lente. Envoie le message WhatsApp pour réserver.');
      else                     say('Enregistrement impossible. Envoie le message WhatsApp pour réserver.');
    });
  });

  function noImage(img) {
    var card = img.closest('.card');
    if (card) card.classList.add('noimg');
    img.remove();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.card img'), function (img) {
    img.addEventListener('error', function () { noImage(img); });
    if (img.complete && img.naturalWidth === 0) noImage(img);
  });

})();