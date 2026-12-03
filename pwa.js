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
  const state = document.createElement("span");
  state.className = "pwa-state";
  state.setAttribute("role", "status");
  tools.append(install, state);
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