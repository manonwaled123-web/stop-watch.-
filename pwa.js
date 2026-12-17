let deferredPrompt = null;

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
         window.navigator.standalone === true;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error("Service Worker:", error));
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
});

const installBtn = document.getElementById("installBtn");
const status = document.getElementById("status");

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (isStandalone()) {
      status.textContent = "التطبيق مثبت بالفعل.";
      return;
    }

    if (!deferredPrompt) {
      status.textContent =
        "افتح قائمة المتصفح واختر Install app أو Add to Home Screen.";
      return;
    }

    deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (result.outcome === "accepted") {
      status.textContent =
        "تم قبول التثبيت. افتح التطبيق من الأيقونة بعد اكتماله.";
    } else {
      status.textContent = "لم يتم التثبيت. يمكنك المحاولة مرة أخرى.";
    }

    deferredPrompt = null;
  });
}

window.addEventListener("appinstalled", () => {
  if (status) {
    status.textContent =
      "تم تثبيت التطبيق. افتحه من الأيقونة على جهازك.";
  }
});