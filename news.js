// Approved mosque news, written by build.py.
MosqueNews.set([{"text": "Every Friday after Jumu’ah: soft drinks, water and desi tea with biscuits on sale in the Community Centre, raising money for Ashton Community Fridge (foodbank). Cash and card accepted."}, {"text": "Join us at the mosque for Completing the Seven Books of Hadith with Shaykh Muhammad Al-Yaqoubi: full recitals of Sunan an-Nasa’i and Sunan Ibn Majah, with ijazah. Monday 21 December to Saturday 2 January.", "until": "2027-01-02T23:59"}, {"text": "Support your mosque: give your Zakat, Sadaqah or Lillah at ashtoncentralmosque.com/donate or in person."}, {"text": "Zakat Clinic: grants for people in financial hardship. Apply online at ashtoncentralmosque.com, then attend an appointment at the mosque."}]);

if (!window.AcmUpdate && !window.acmCatchUp && /^https?:$/.test(location.protocol)) window.acmCatchUp = (function () {
  try { if (sessionStorage.getItem('acm-catch-up')) return 1; } catch (e) { return 1; }
  function min(s) { var m = /^(\d\d):(\d\d)$/.exec(s); return m ? m[1] * 60 + +m[2] : -1; }
  setInterval(function () {
    if (window.Azan && Azan.playing && Azan.playing()) return;
    if (window.AcmMenu && AcmMenu.isOpen && AcmMenu.isOpen()) return;
    var now = min(UkTime.at(Date.now()).time), cells = document.querySelectorAll('.begins, .jamaat');
    for (var i = 0; i < cells.length; i++) { var t = min(cells[i].textContent); if (t >= 0 && Math.abs(t - now) <= 5) return; }
    var dark = document.body.className === 'dark', cover = document.createElement('div');
    try {
      sessionStorage.setItem('acm-catch-up', '1');
      sessionStorage.setItem('acm-update', JSON.stringify({ fade: 1, dark: dark, at: Date.now() }));  // the new page starts covered
    } catch (e) { return; }
    cover.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:1000;opacity:0;transition:opacity .6s ease;background:' + (dark ? '#1f3a2a' : '#f7efe0');
    document.body.appendChild(cover);
    setTimeout(function () { cover.style.opacity = '1'; }, 50);
    setTimeout(function () { location.reload(); }, 750);
  }, 30000);
  return 1;
})();
