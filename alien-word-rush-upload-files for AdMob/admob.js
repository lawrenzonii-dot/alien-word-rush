// Shows a bottom banner ad, only inside the Android app (never on the website).
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var A = C.Plugins && C.Plugins.AdMob;
  var cfg = window.AWR_ADMOB;
  if (!A || !cfg) return;

  // leave room so the banner never covers the on-screen buttons
  var st = document.createElement("style");
  st.textContent = "body{padding-bottom:72px !important}";
  document.head.appendChild(st);

  function safe(p) { return Promise.resolve(p).catch(function () {}); }

  safe(A.initialize({ initializeForTesting: !!cfg.testing }))
    .then(function () {
      // privacy consent form where required (for example in Europe)
      return safe(A.requestConsentInfo()).then(function (info) {
        if (info && info.isConsentFormAvailable && info.status === "REQUIRED") {
          return safe(A.showConsentForm());
        }
      });
    })
    .then(function () {
      return safe(A.showBanner({
        adId: cfg.bannerAdUnitId,
        adSize: "ADAPTIVE_BANNER",
        position: "BOTTOM_CENTER",
        margin: 0,
        isTesting: !!cfg.testing
      }));
    });
})();
