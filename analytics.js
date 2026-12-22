(() => {
  const notice = document.getElementById('analyticsNotice');
  const settings = document.getElementById('privacySettings');
  const accept = document.getElementById('analyticsAccept');
  const decline = document.getElementById('analyticsDecline');
  const key = 'dom-vnutri-analytics';
  const current = () => { try { return localStorage.getItem(key); } catch { return null; } };
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const tag = document.createElement('script');
    tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=114623773';
    tag.async = true;
    document.head.appendChild(tag);
    window.ym(114623773, 'init', {ssr:true,clickmap:true,accurateTrackBounce:true,trackLinks:true,webvisor:false});
  };
  const save = value => { try { localStorage.setItem(key,value); } catch {} };
  settings?.addEventListener('click', () => { notice.hidden = false; });
  accept?.addEventListener('click', () => { save('yes'); notice.hidden = true; start(); });
  decline?.addEventListener('click', () => { save('no'); notice.hidden = true; if (started) { window.ym(114623773, 'destruct'); started = false; } });
  if(current() === 'yes') start(); else if(current() !== 'no') notice.hidden = false;
})();