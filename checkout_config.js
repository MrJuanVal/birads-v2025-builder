window.CHECKOUT_CONFIG = {
  "is_live_checkout": true,
  "multirads_individual": "https://buy.polar.sh/polar_cl_WvlkeC78OOc2qAlMOdPGkh4tQRNLzBhLBExdy3Qalun",
  "multirads_centro": "https://buy.polar.sh/polar_cl_IojLO5le1hYvBdIbzAVSsz1PQBo51p0rll7EF0bRRDF",
  "birads_solo": "https://buy.polar.sh/polar_cl_xF6EWJoWqqbV4BsLBMTXbjfLWBxcc2xz6qlcX0Kf92V",
  "multirads_departamento": "https://buy.polar.sh/polar_cl_sWHKrhacqv3CJxVL0rzE5qVv7QNWEtXh8EfAp4BEQvk"
};

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CHECKOUT_CONFIG || {};
  document.querySelectorAll("[data-checkout]").forEach((el) => {
    const key = el.getAttribute("data-checkout");
    const url = cfg[key];
    if (url) {
      el.setAttribute("href", url);
      if (cfg.is_live_checkout && url.startsWith("https://")) {
        el.textContent = (document.documentElement.lang === "en")
          ? "Buy & Download Now →"
          : "Comprar y Descargar Ahora →";
      }
    }
  });
});
