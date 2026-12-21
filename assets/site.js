/* Speak Up at Work preview: shared helpers and course data.
   Everything here is a mock: progress and settings live in this browser only. */

(function () {
  // Remember the language choice across pages (EN for review, IT at launch).
  var KEY = 'su-lang';
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  window.suStore = store;
  window.suRead = read;

  function applyLang() {
    var saved = read(KEY);
    if (saved === 'it' || saved === 'en') {
      var r = document.getElementById('lang-' + saved);
      if (r) r.checked = true;
    }
    document.querySelectorAll('input[name="lang"]').forEach(function (r) {
      r.addEventListener('change', function () {
        if (r.checked) {
          store(KEY, r.id.replace('lang-', ''));
          document.dispatchEvent(new Event('su-lang'));
        }
      });
    });
  }
  window.suLang = function () {
    var it = document.getElementById('lang-it');
    return it && it.checked ? 'it' : 'en';
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLang);
  else applyLang();
})();

/* Course data. Lessons 0 to 2 have scripts; 3 to 10 are still being written. */
window.SU_COURSE = {
  title: { en: 'English for the ride', it: 'Inglese per la corsa' },
  lessons: [
    { n: 0, en: 'Welcome', it: 'Benvenuto', len: 60, ready: true },
    { n: 1, en: 'Welcome aboard', it: "L'accoglienza", len: 460, ready: true },
    { n: 2, en: 'Where to?', it: 'Dove andiamo?', len: 470, ready: true },
    { n: 3, en: 'Airports and time', it: 'Aeroporti e tempi', len: 480 },
    { n: 4, en: 'How much?', it: 'Quanto costa?', len: 480 },
    { n: 5, en: 'Fixed fare or meter', it: 'Tariffa fissa o tassametro', len: 480 },
    { n: 6, en: 'Small talk', it: 'Due chiacchiere', len: 480 },
    { n: 7, en: 'Traffic and detours', it: 'Traffico e deviazioni', len: 480 },
    { n: 8, en: 'Wrong address or in a hurry', it: 'Indirizzo sbagliato o di fretta', len: 480 },
    { n: 9, en: 'Card or cash', it: 'Carta o contanti', len: 480 },
    { n: 10, en: 'The full ride', it: 'La corsa completa', len: 480 }
  ]
};

/* Progress: example data for the mock customer, then whatever the viewer does. */
window.suProgress = function () {
  var raw = window.suRead('su-progress');
  if (raw) { try { return JSON.parse(raw); } catch (e) {} }
  return { done: [0], at: { 1: 185 } }; // welcome done, lesson 1 stopped at 3:05
};
window.suSaveProgress = function (p) { window.suStore('su-progress', JSON.stringify(p)); };

window.suTime = function (s) {
  s = Math.max(0, Math.round(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
