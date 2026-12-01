/* BURÇ PUSULASI — ⚙ > "Bildirimi gönder" → gerçek bildirim düşer → telefonu kilitleyin → kilit ekranında durur. */
(function () {
  const $ = (s) => document.querySelector(s), A = AYARLAR, G = GUNLUK;
  $("#uygAd").textContent = A.uygulamaAdi;
  $("#gSembol").textContent = G.sembol; $("#gBurc").textContent = G.burc; $("#gAralik").textContent = G.tarihAraligi;
  $("#gBaslik").textContent = G.baslik; $("#gYorum").textContent = G.yorum;

  let kayit = null;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then((r) => { kayit = r; });
  let istek = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); istek = e; $("#yukle").hidden = false; $("#panel").hidden = false; durum(); });
  $("#yukle").onclick = async () => { if (!istek) return; istek.prompt(); await istek.userChoice; istek = null; $("#yukle").hidden = true; };

  const kurulu = () => matchMedia("(display-mode: standalone)").matches;
  function durum() {
    $("#d1").innerHTML = kurulu() ? '<span class="ok">✓ Uygulama olarak açık</span>' : '<span class="yok">✗ Ana ekrandaki ikondan açın (yoksa bildirimde "Chrome" yazar)</span>';
    $("#d2").innerHTML = Notification.permission === "granted" ? '<span class="ok">✓ Bildirim izni var</span>' : '<span class="yok">✗ Bildirim izni yok</span>';
  }
  $("#ayarAc").onclick = () => { $("#panel").hidden = false; durum(); };
  $("#panelKapat").onclick = () => ($("#panel").hidden = true);
  $("#izinVer").onclick = async () => { await Notification.requestPermission(); durum(); };
  $("#gonder").onclick = async () => {
    if (Notification.permission !== "granted") { await Notification.requestPermission(); durum(); if (Notification.permission !== "granted") return; }
    const r = kayit || (await navigator.serviceWorker.ready);
    await r.showNotification(A.bildirimBaslik, { body: A.bildirimMesaj, icon: "ikon-192.png", badge: "ikon-bildirim.png",
      tag: "burc", renotify: true, vibrate: [200, 100, 200] });
    $("#panel").hidden = true;
  };
})();
