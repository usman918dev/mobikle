(function () {
  'use strict';
  // BossPOS is phone-only: there is no connect-to-a-server option.
  var C = window.Capacitor;
  var native = !!(C && C.isNativePlatform && C.isNativePlatform());
  var P = (C && C.Plugins) || {};
  function useOffline() {
    if (native && P.ServerLink) P.ServerLink.setMode({ mode: 'standalone' });
    else location.href = 'pos/index.html';
  }
  var btn = document.getElementById('pick-offline');
  if (btn) btn.addEventListener('click', useOffline);
  if (native && P.ServerLink && P.ServerLink.current) {
    P.ServerLink.current().then(function (r) {
      var ver = document.getElementById('ver');
      if (ver && r.version) ver.textContent = 'Version ' + r.version;
      // Already in phone-only mode: go straight back to the POS.
      if (r.startMode === 'standalone' && !/[?&]stay=1/.test(location.search)) location.replace('pos/index.html');
    }).catch(function () {});
  }
})();
