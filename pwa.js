(() => {
  const root = document.documentElement;
  const style = document.createElement("style");
  style.textContent = `
    .pwa-tools{display:flex;align-items:center;gap:9px;margin-inline-start:10px;flex-wrap:wrap}
    .pwa-install{border:1px solid rgba(64,220,255,.55);background:linear-gradient(135deg,rgba(0,195,255,.18),rgba(255,65,170,.14));color:#fff;border-radius:999px;padding:9px 14px;font:inherit;font-size:.85rem;cursor:pointer;box-shadow:0 0 18px rgba(0,195,255,.12)}
    .pwa-install:hover{border-color:#48dfff;box-shadow:0 0 22px rgba(0,195,255,.24)}
    .pwa-state{font-size:.72rem;color:#8feaff;opacity:.9}
    .pwa-state.offline{color:#ffc36d}
    @media(max-width:760px){.pwa-tools{margin:8px 0 0}.pwa-install{padding:8px 12px}}
  `;
  document.head.append(style);

  const nav = document.querySelector("#mainNav") || document.querySelector(".topbar");
  const tools = document.createElement("div");
  tools.className = "pwa-tools";
  const install = document.createElement("button");
  install.className = "pwa-install";
  install.type = "button";
  install.textContent = "تثبيت التطبيق";
  install.hidden = true;
  install.setAttribute("aria-label", "تثبيت تطبيق XHUNTER007");
  const covers = document.createElement("button");
  covers.className = "pwa-install";
  covers.type = "button";
  covers.textContent = "حفظ الأغلفة دون إنترنت";
  covers.hidden = !document.querySelector("#gamesGrid");
  covers.setAttribute("aria-label", "حفظ جميع أغلفة الألعاب للعمل دون إنترنت");
  const state = document.createElement("span");
  state.className = "pwa-state";
  state.setAttribute("role", "status");
  tools.append(install, covers, state);
  if (nav) nav.append(tools);

  let installPrompt = null;
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const refreshState = () => {
    if (!navigator.onLine) {
      state.textContent = "● دون اتصال";
      state.classList.add("offline");
    } else {
      state.textContent = isStandalone() ? "● التطبيق مثبت" : "● متصل";
      state.classList.remove("offline");
    }
  };
  refreshState();
  window.addEventListener("online", refreshState);
  navigator.serviceWorker?.addEventListener("message", event => {
    const data = event.data || {};
    if (data.type === "CACHE_IMAGES_PROGRESS") state.textContent = "حفظ الأغلفة: " + data.saved + " / " + data.total;
    if (data.type === "CACHE_IMAGES_DONE") state.textContent = "تم حفظ " + data.saved + " غلاف للعمل دون إنترنت";
  });
  covers.addEventListener("click", async () => {
    if (!navigator.onLine) {
      state.textContent = "اتصل بالإنترنت أولاً لحفظ الأغلفة";
      return;
    }
    let games = [];
    try { games = JSON.parse(localStorage.getItem("xhunter007_games_v1") || "[]"); } catch {}
    const urls = [...new Set(games.map(game => game && game.image).filter(url => typeof url === "string" && /^https?:\\/\\//i.test(url)))];
    if (!urls.length) {
      state.textContent = "لا توجد أغلفة بروابط قابلة للحفظ";
      return;
    }
    try {
      const registration = await navigator.serviceWorker.ready;
      const worker = navigator.serviceWorker.controller || registration.active;
      if (!worker) throw new Error("No active service worker");
      covers.disabled = true;
      state.textContent = "جارٍ حفظ " + urls.length + " غلاف...";
      worker.postMessage({ type: "CACHE_IMAGES", urls });
    } catch {
      state.textContent = "افتح الموقع مرة أخرى ثم حاول حفظ الأغلفة";
    } finally {
      covers.disabled = false;
    }
  });
  window.addEventListener("offline", refreshState);
  window.matchMedia("(display-mode: standalone)").addEventListener?.("change", refreshState);

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    if (!isStandalone()) install.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    install.hidden = true;
    refreshState();
    state.textContent = "تم تثبيت XHUNTER007";
  });
  if (isStandalone()) install.hidden = true;

  install.addEventListener("click", async () => {
    if (!installPrompt) {
      state.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
        ? "للتثبيت: مشاركة ← إضافة إلى الشاشة الرئيسية"
        : "افتح قائمة المتصفح واختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية";
      return;
    }
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice && choice.outcome === "accepted") install.hidden = true;
    installPrompt = null;
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" })
        .then(registration => {
          registration.addEventListener("updatefound", () => {
            const worker = registration.installing;
            if (!worker) return;
            worker.addEventListener("statechange", () => {
              if (worker.state === "installed" && navigator.serviceWorker.controller) {
                state.textContent = "تحديث جديد جاهز — أعد فتح التطبيق";
              }
            });
          });
        })
        .catch(() => { state.textContent = "تعذر تفعيل وضع عدم الاتصال"; });
    });
  } else if (!("serviceWorker" in navigator)) {
    state.textContent = "المتصفح لا يدعم التخزين دون اتصال";
  }
})();