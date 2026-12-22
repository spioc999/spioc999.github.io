// Birthday: keeps the age in the intro right on the visitor's own date and, on the day, shows the confetti button.
// The server renders the age of the build day and a hidden button, so the text is complete without JavaScript.
(function () {
  // Age in full years and whether `now` is the birthday. `dob` is YYYY-MM-DD.
  function birthdayInfo(dob, now) {
    const [year, month, day] = dob.split('-').map(Number);
    const thisMonth = now.getMonth() + 1, today = now.getDate();
    const before = thisMonth < month || (thisMonth === month && today < day);
    return { age: now.getFullYear() - year - (before ? 1 : 0), isBirthday: thisMonth === month && today === day };
  }

  function confetti() {
    // Without the animation the pieces would never leave the page.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = `hsl(${Math.random() * 360} 80% 60%)`;
      piece.style.animationDelay = Math.random() * 0.6 + 's';
      piece.style.animationDuration = 2 + Math.random() * 1.5 + 's';
      piece.addEventListener('animationend', () => piece.remove());
      document.body.append(piece);
    }
  }

  if (typeof document !== 'undefined') {
    const button = document.querySelector('.birthday-line');
    const { age, isBirthday } = birthdayInfo(button.dataset.dob, new Date());
    document.querySelector('.age').textContent = age;
    button.hidden = !isBirthday;
    button.addEventListener('click', confetti);
  }

  if (typeof module !== 'undefined') module.exports = { birthdayInfo };
})();
