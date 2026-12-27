/* Sends every site form in the background, then shows a confirmation pop-up on the same page.
   If that isn't possible, the form submits the normal way so no message is lost. */
(function () {
  if (!window.fetch || !window.FormData || !window.HTMLDialogElement) return;
  var forms = document.querySelectorAll('form[action^="https://formspree.io/"]');
  if (!forms.length) return;

  var css = '.ee-sent{box-sizing:border-box;width:min(520px,calc(100vw - 40px));max-height:calc(100vh - 40px);margin:auto;padding:56px 44px 48px;border:1px solid rgba(244,239,230,.18);border-radius:0;background:#203027;color:#f3eee5;text-align:center;overflow:auto}' +
    '.ee-sent:focus{outline:none}' +
    '.ee-sent::backdrop{background:rgba(16,24,20,.72)}' +
    '.ee-sent img{display:block;width:84px;height:auto;margin:0 auto 26px}' +
    '.ee-sent h2{margin:0 0 16px;color:#f3eee5;font-family:"Iowan Old Style","Baskerville",Georgia,serif;font-size:clamp(34px,6vw,44px);font-weight:400;line-height:1.08;letter-spacing:-.04em}' +
    '.ee-sent h2,.ee-sent p{text-wrap:balance}' +
    '.ee-sent h2 em{font-style:italic}' +
    '.ee-sent p{margin:0 auto 30px;color:rgba(244,239,230,.8);font-size:16px;line-height:1.7}' +
    '.ee-sent button{cursor:pointer;font:inherit;border-radius:0}' +
    '.ee-sent .ee-sent-x{position:absolute;top:12px;right:12px;width:44px;height:44px;padding:0;border:0;background:none;color:#f3eee5;font-size:28px;line-height:1}' +
    '.ee-sent .ee-sent-back{min-height:52px;padding:15px 28px;border:1px solid #a8774d;background:#8a5a36;color:#fbf6ee;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}' +
    '.ee-sent .ee-sent-back:hover{background:#714828}' +
    '.ee-sent button:focus-visible{outline:2px solid #d0ad86;outline-offset:3px}' +
    '@media(max-width:480px){.ee-sent{padding:52px 24px 36px}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var popup = document.createElement('dialog');
  popup.className = 'ee-sent';
  popup.tabIndex = -1;
  popup.setAttribute('aria-labelledby', 'ee-sent-title');
  popup.innerHTML = '<button type="button" class="ee-sent-x" aria-label="Close">&times;</button>' +
    '<img src="https://emberelevation.com/logo-mark.png" alt="">' +
    '<h2 id="ee-sent-title">You’re <em>all set.</em></h2>' +
    '<p>Thank you for connecting with Ember Elevation.</p>' +
    '<button type="button" class="ee-sent-back">Back to the website</button>';
  document.body.appendChild(popup);
  popup.addEventListener('click', function (event) {
    if (event.target === popup || event.target.closest('button')) popup.close();
  });

  forms.forEach(function (form) {
    var sending = false;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;
      sending = true;
      var normalSubmit = function () {
        sending = false;
        HTMLFormElement.prototype.submit.call(form);
      };
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (!response.ok) return normalSubmit();
        sending = false;
        form.reset();
        popup.showModal();
        popup.focus();
      }, normalSubmit);
    });
  });
})();
