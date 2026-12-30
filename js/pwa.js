// Installable-app features: offline support, update bar and install hint.
{
  const el = id => document.getElementById(id);
  const DISMISSED = 'lab-pack-install-dismissed';
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage may be blocked */ } };

  // 1. Offline support, plus a bar when a newer version has been downloaded.
  if ('serviceWorker' in navigator) {
    let reloading = false;
    const offerUpdate = worker => {
      el('update').hidden = false;
      el('update-go').onclick = () => { reloading = true; worker.postMessage('activate-now'); };
    };
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading) location.reload(); });
    navigator.serviceWorker.register('sw.js').then(reg => {
      if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
        });
      });
      // Phones keep apps open for days, so check again whenever the app comes back.
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => { /* The pack still works online. */ });
  }

  // 2. Install hint, hidden once installed or dismissed.
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const showHint = text => { if (!installed && !read(DISMISSED)) { el('install-text').textContent = text; el('install').hidden = false; } };
  el('install-no').onclick = () => { el('install').hidden = true; write(DISMISSED, '1'); };

  if (isApple) showHint('Put this on your phone: in Safari, open the Share menu and choose "Add to Home Screen". Then study from the new icon.');
  addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    showHint('Install this as an app. It opens full screen and works without internet.');
    el('install-go').hidden = false;
    el('install-go').onclick = () => { event.prompt(); el('install').hidden = true; };
  });
  addEventListener('appinstalled', () => { el('install').hidden = true; });
}
