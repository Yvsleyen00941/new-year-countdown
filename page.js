// Puts the page together in the language of the browser. ?lang=nl forces one.
(function () {
  var all = window.COUNTDOWNS, asked = new URLSearchParams(location.search).get('lang'), root = document.documentElement;
  var lang = [asked].concat(navigator.languages || [navigator.language]).map(function (l) { return (l || '').slice(0, 2); }).filter(function (l) { return all[l]; })[0] || 'en';
  var T = all[lang], $ = function (id) { return document.getElementById(id); };
  T.lang = lang; T.base = location.href.split(/[?#]/)[0] + (lang === 'en' ? '' : '?lang=' + lang);
  root.lang = lang; document.title = T.h1;
  function e(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  $('stage').innerHTML =
    '<canvas id="scene" aria-hidden="true"></canvas><canvas id="fx" aria-hidden="true"></canvas>' +
    '<div class="big" id="big"><span class="days" id="days"></span><b id="digits" role="timer">00:00:00</b><i id="until"></i><p class="world" id="world"></p><p class="world" id="already"></p></div>' +
    '<p class="sr" id="say" aria-live="polite"></p>' +
    '<div class="top"><span class="gap"></span><button class="chip" id="sound" type="button" aria-pressed="false"><span>' + e(T.soundOn) + '</span></button><button class="chip" type="button" data-full>' + e(T.full) + '</button><button class="chip" id="leave" type="button">' + e(T.leave) + '</button></div>' +
    '<div class="panel" id="panel"><h1 class="ttl">' + e(T.h1) + '</h1><p class="lead">' + e(T.lead) + '</p><form id="form" autocomplete="off"><div class="row">' +
      '<label class="wide">' + e(T.l) + '<input name="m" maxlength="60" placeholder="' + e(T.hello) + '"></label>' +
      '<div class="go"><button class="btnx" type="submit" id="send">' + e(T.copy) + '</button>' + (T.chat ? '<a class="btnx soft" id="chat" href="#" target="_blank" rel="noopener">' + e(T.chatname) + '</a>' : '') + '</div></div>' +
      '<p class="under"><span class="links"><button type="button" data-try>' + e(T.re_b) + '</button></span><span id="out" aria-live="polite"></span></p></form></div>';
  $('first').textContent = T.world_h; $('where').textContent = T.where;
  $('rows').innerHTML = T.zones.map(function (z) { return '<tr data-tz="' + z.tz + '"><td></td><td><strong>' + e(z.sky.join(', ')) + '</strong>' + e(z.rest.length ? ', ' + z.rest.join(', ') : '') + '</td></tr>'; }).join('');
  window.WISH = T;
})();
