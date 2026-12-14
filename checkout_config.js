window.CHECKOUT_CONFIG = {
  is_live_checkout: false,
  multirads_individual: "mailto:juan.e.vr@gmail.com?subject=Pack%20Profesional%20Multi-RADS%202026%20(Individual%20US%2439)",
  multirads_centro: "mailto:juan.e.vr@gmail.com?subject=Pack%20Profesional%20Multi-RADS%202026%20(Centro%20US%2469)",
  birads_solo: "mailto:juan.e.vr@gmail.com?subject=Pack%20ACR%20BI-RADS%20v2025%20(US%2419)"
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CHECKOUT_CONFIG || {};
  document.querySelectorAll("[data-checkout]").forEach((el) => {
    const key = el.getAttribute("data-checkout");
    const url = cfg[key];
    if (url) {
      el.setAttribute("href", url);
      if (cfg.is_live_checkout && url.startsWith("https://")) {
        el.textContent = "Comprar y Descargar Ahora →";
      }
    }
  });
});
