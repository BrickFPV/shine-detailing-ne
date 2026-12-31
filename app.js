(() => {
  'use strict';
  const EMAIL = "shineautodetailing5@gmail.com";
  const SMS = "+14025165526";
  let choice = "Full Mobile Detail";
  const prefix = "Hi Shine Detailing, I'd like a quote for a {CHOICE} in Elkhorn.";
  const subjectPrefix = "Detailing Quote";
  const optBtns = Array.from(document.querySelectorAll('[data-choice]'));
  const pickBtns = Array.from(document.querySelectorAll('[data-pick]'));
  const noteInput = document.getElementById('note-input');
  const preview = document.getElementById('msg-preview');
  const smsLink = document.getElementById('sms-link');
  const emailLink = document.getElementById('email-link');
  function sync() {
    const note = noteInput ? noteInput.value.trim() : '';
    const extra = note ? ' Details: ' + note : '';
    const msg = prefix.replace('{CHOICE}', choice) + extra;
    if (preview) preview.textContent = msg;
    if (smsLink && SMS) smsLink.href = 'sms:' + SMS + '?&body=' + encodeURIComponent(msg);
    if (emailLink) emailLink.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subjectPrefix + ': ' + choice) + '&body=' + encodeURIComponent(msg);
    for (const b of optBtns) b.setAttribute('aria-pressed', String(b.dataset.choice === choice));
  }
  for (const b of optBtns) b.addEventListener('click', () => { choice = b.dataset.choice; sync(); });
  for (const b of pickBtns) b.addEventListener('click', () => { choice = b.dataset.pick; sync(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); });
  if (noteInput) noteInput.addEventListener('input', sync);
  sync();
})();
