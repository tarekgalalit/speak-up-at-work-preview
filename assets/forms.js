/* Form behaviour for the preview: check a field when you leave it, clear the message as you fix it. */
(function () {
  var MSG = {
    required: { en: 'Enter this to continue.', it: 'Inseriscilo per continuare.' },
    email: { en: 'Enter an email like name@example.com.', it: "Inserisci un'email come nome@esempio.it." },
    min: { en: 'Use at least 8 characters.', it: 'Usa almeno 8 caratteri.' },
    agree: { en: 'Tick the box to continue.', it: 'Spunta la casella per continuare.' }
  };
  function say(key) { return MSG[key][window.suLang ? window.suLang() : 'en']; }

  function check(input) {
    var v = input.type === 'checkbox' ? input.checked : input.value.trim();
    var key = '';
    if (input.required && !v) key = input.type === 'checkbox' ? 'agree' : 'required';
    else if (input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) key = 'email';
    else if (input.dataset.min && v && v.length < +input.dataset.min) key = 'min';
    var err = document.getElementById(input.getAttribute('aria-describedby') && input.getAttribute('aria-describedby').split(' ')[0]);
    input.setAttribute('aria-invalid', key ? 'true' : 'false');
    if (err) err.textContent = key ? say(key) : '';
    return !key;
  }

  document.querySelectorAll('form[novalidate]').forEach(function (form) {
    var inputs = form.querySelectorAll('input[required], input[data-min]');
    inputs.forEach(function (input) {
      input.addEventListener('blur', function () { if (input.type !== 'checkbox' && input.value.trim()) check(input); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') check(input);
      });
      input.addEventListener('change', function () { if (input.type === 'checkbox') check(input); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      inputs.forEach(function (input) { if (!check(input) && !first) first = input; });
      if (first) { first.focus(); return; }
      if (form.dataset.next) { window[form.dataset.next](form); return; }
      window.location.href = form.getAttribute('action');
    });
  });

  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    var input = document.getElementById(btn.dataset.toggle);
    btn.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = show
        ? '<span lang="it">Nascondi</span><span lang="en">Hide</span>'
        : '<span lang="it">Mostra</span><span lang="en">Show</span>';
    });
  });
})();
