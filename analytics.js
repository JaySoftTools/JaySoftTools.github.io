const ANALYTICS = {
  provider: "",
  id: ""
};

(function () {
  const { provider, id } = ANALYTICS;
  if (!provider || !id) return;

  if (provider === "cloudflare") {
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.dataset.cfBeacon = JSON.stringify({ token: id });
    document.head.appendChild(s);
    return;
  }

  if (provider === "ga4") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });

    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
    return;
  }

  if (provider === "goatcounter") {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${id}.goatcounter.com/count`;
    document.head.appendChild(s);
  }
})();
