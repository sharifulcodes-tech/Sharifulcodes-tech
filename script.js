const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const sectionsRoot = document.querySelector("#page-sections");
let currency = "BDT";

const serviceGroups = [
  {
    key: "webHosting",
    number: "01",
    title: "Web hosting",
    description: "Fast, dependable hosting for your online presence.",
    icon: "⌘",
  },
  {
    key: "cloudVps",
    number: "02",
    title: "Cloud VPS",
    description: "Flexible compute with room to grow.",
    icon: "◈",
  },
  {
    key: "dedicatedServers",
    number: "03",
    title: "Dedicated servers",
    description: "Bare-metal performance and direct control.",
    icon: "▦",
  },
  {
    key: "ispBroadband",
    number: "04",
    title: "ISP broadband",
    description: "Residential fiber and dedicated connectivity.",
    icon: "⌁",
  },
  {
    key: "securityIsac",
    number: "05",
    title: "Cyber defense",
    description: "Security support, response, and threat intelligence.",
    icon: "⛨",
  },
  {
    key: "socialMediaAds",
    number: "06",
    title: "Hosting & social advertising",
    description: "One-stop TikTok and social media ad campaign setup.",
    icon: "◎",
  },
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function safeHref(value) {
  try {
    const url = new URL(value, window.location.href);
    if (["https:", "http:", "mailto:"].includes(url.protocol)) return url.href;
  } catch {
    // Invalid configured links are not rendered as active links.
  }
  return "#contact";
}

function money(amount, currencyCode) {
  if (currencyCode === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return `৳${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(amount)}`;
}

function renderServiceCard(service) {
  const featured = service.featured
    ? '<span class="featured-label">Popular</span>'
    : "";
  const priceMarkup = service.priceLabel
    ? `<strong class="price custom-price">${escapeHtml(service.priceLabel)}</strong>`
    : `<strong class="price" data-bdt="${escapeHtml(service.priceBDT)}" data-usd="${escapeHtml(service.priceUSD)}">${money(service.priceBDT, currency)}</strong>`;
  const specs = service.specs
    .map((spec) => `<li><span aria-hidden="true">+</span>${escapeHtml(spec)}</li>`)
    .join("");
  return `
    <article class="service-card${service.featured ? " is-featured" : ""}">
      <div class="card-topline">${featured}<span class="card-arrow" aria-hidden="true">↗</span></div>
      <h3>${escapeHtml(service.name)}</h3>
      <div class="price-line">
        ${priceMarkup}
        <span>${escapeHtml(service.billingCycle)}</span>
      </div>
      <ul class="spec-list">${specs}</ul>
      <a class="order-link" href="${escapeHtml(safeHref(service.orderUrl))}">Get started <span aria-hidden="true">→</span></a>
    </article>`;
}

function renderLocations(locations) {
  const cards = locations.map((location, index) => `
    <article class="location-card">
      <div class="location-index">0${index + 1}<span>${escapeHtml(location.region)}</span></div>
      <div class="location-city">${escapeHtml(location.city)}</div>
      <p>${escapeHtml(location.country)} <span aria-hidden="true">·</span> ${escapeHtml(location.type)}</p>
      <div class="location-status"><span class="status-dot"></span>${escapeHtml(location.status)}</div>
      <div class="location-ip">Test IP <code>${escapeHtml(location.testIp)}</code></div>
    </article>`).join("");
  return `
    <section class="locations-section section-pad" id="locations">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow">01 / OUR NETWORK</p><h2>Connected to<br /><em>your world.</em></h2></div>
          <p class="section-intro">Choose the right region for your users, workloads, and connectivity needs.</p>
        </div>
        <div class="location-grid">${cards}</div>
      </div>
    </section>`;
}

function renderServices(services, visibility) {
  const groups = serviceGroups
    .filter(({ key }) => visibility[key] !== false && Array.isArray(services[key]))
    .map((group) => `
      <section class="service-group" aria-labelledby="heading-${escapeHtml(group.key)}">
        <div class="service-heading">
          <span class="service-icon" aria-hidden="true">${group.icon}</span>
          <div><h3 id="heading-${escapeHtml(group.key)}">${escapeHtml(group.title)}</h3><p>${escapeHtml(group.description)}</p></div>
          <span class="service-number">${group.number}</span>
        </div>
        <div class="service-grid">${services[group.key].map(renderServiceCard).join("")}</div>
      </section>`).join("");

  return `
    <section class="services-section section-pad" id="services">
      <div class="container">
        <div class="section-heading services-title">
          <div><p class="eyebrow">02 / SERVICES &amp; PRICING</p><h2>Choose your<br /><em>next step.</em></h2></div>
          <div class="currency-control" aria-label="Choose price currency">
            <span>Display prices in</span>
            <div class="currency-options">
              <button type="button" class="currency-button" data-currency="BDT" aria-pressed="${currency === "BDT"}">৳ BDT</button>
              <button type="button" class="currency-button" data-currency="USD" aria-pressed="${currency === "USD"}">$ USD</button>
            </div>
          </div>
        </div>
        <p class="price-note">Prices use the amounts provided for each currency. Reference exchange rate: 1 USD = BDT ${escapeHtml(services.exchangeRateUSD || "")}</p>
        ${groups || '<p class="empty-state">Service listings are not available right now.</p>'}
      </div>
    </section>`;
}

function renderContact(data) {
  const portalLinks = [
    ["Client billing", data.contact.portalLinks.clientBilling],
    ["ISP self-care", data.contact.portalLinks.ispSelfCare],
    ["Server panel", data.contact.portalLinks.serverPanel],
    ["Network status", data.contact.portalLinks.networkStatus],
  ].map(([label, url]) => `
    <a href="${escapeHtml(safeHref(url))}" target="_blank" rel="noopener noreferrer">
      ${escapeHtml(label)} <span aria-hidden="true">↗</span>
    </a>`).join("");
  const bangladeshPayments = data.paymentMethods.bangladesh
    .map((method) => `<span>${escapeHtml(method)}</span>`).join("");
  const internationalPayments = data.paymentMethods.international
    .map((method) => `<span>${escapeHtml(method)}</span>`).join("");
  const socialLinks = [
    ["TikTok", data.contact.socialLinks?.tiktok],
    ["LinkedIn", data.contact.socialLinks?.linkedin],
  ].filter(([, url]) => url).map(([label, url]) => `
    <a href="${escapeHtml(safeHref(url))}" target="_blank" rel="noopener noreferrer">
      ${escapeHtml(label)} <span aria-hidden="true">↗</span>
    </a>`).join("");
  const businessAddresses = (data.contact.addresses || []).map((address) => `
    <div class="business-address">
      <span>${escapeHtml(address.label)}</span>
      <p>${escapeHtml(address.line)}</p>
    </div>`).join("");

  return `
    <section class="contact-section section-pad" id="contact">
      <div class="container">
        <div class="section-heading contact-heading">
          <div><p class="eyebrow">03 / GET IN TOUCH</p><h2>Let’s build<br /><em>what’s next.</em></h2></div>
          <div class="contact-details">
            <p>Talk to us about plans, connectivity, or security services.</p>
            <a class="contact-email" href="mailto:${escapeHtml(data.contact.primaryEmail)}">${escapeHtml(data.contact.primaryEmail)} <span aria-hidden="true">↗</span></a>
            <a class="secondary-email" href="mailto:${escapeHtml(data.contact.secondaryEmail)}">${escapeHtml(data.contact.secondaryEmail)}</a>
            <span class="contact-location">${escapeHtml(data.siteInfo.location)} · ${escapeHtml(data.siteInfo.operatingHours)}</span>
            <span class="contact-whatsapp">WhatsApp: ${escapeHtml(data.contact.whatsapp)}</span>
            <div class="social-links">${socialLinks}</div>
          </div>
        </div>
        ${businessAddresses ? `<div class="address-grid">${businessAddresses}</div>` : ""}
        <div class="contact-lower">
          <div class="portal-panel"><h3>Customer portals</h3><div class="portal-links">${portalLinks}</div></div>
          <div class="payment-panel">
            <h3>Payment methods</h3>
            <p>Bangladesh</p><div class="payment-tags">${bangladeshPayments}</div>
            <p>International</p><div class="payment-tags">${internationalPayments}</div>
          </div>
        </div>
        <div class="site-address"><span>Primary domain</span><a href="${escapeHtml(safeHref(`https://${data.siteInfo.primaryDomain}`))}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.siteInfo.primaryDomain)} ↗</a></div>
      </div>
    </section>`;
}

function setCurrency(nextCurrency) {
  currency = nextCurrency;
  document.querySelectorAll(".price").forEach((price) => {
    if (price.classList.contains("custom-price")) return;
    const amount = Number(price.dataset[currency.toLowerCase()]);
    price.textContent = money(amount, currency);
  });
  document.querySelectorAll(".currency-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.currency === currency));
  });
}

function renderSite(data) {
  const { siteInfo, sectionVisibility, services } = data;
  document.title = `${siteInfo.brandName} — Cloud, Network & Security`;
  document.querySelector("#brand-name").textContent = siteInfo.brandName;
  document.querySelector("#footer-brand-name").textContent = siteInfo.brandName;
  document.querySelector("#copyright-brand").textContent = siteInfo.brandName;
  document.querySelector("#hero-tagline").textContent = siteInfo.tagline;
  document.querySelector("#hero-location").textContent = siteInfo.location;
  document.querySelector("#footer-tagline").textContent = siteInfo.tagline;
  document.querySelector("#footer-hours").textContent = siteInfo.operatingHours;
  document.querySelector("#repo-link").href = safeHref(siteInfo.githubRepo);
  document.querySelector(".hero").hidden = sectionVisibility.hero === false;

  sectionsRoot.innerHTML = [
    sectionVisibility.serverLocations === false ? "" : renderLocations(data.serverLocations),
    renderServices({ ...services, exchangeRateUSD: siteInfo.exchangeRateUSD }, sectionVisibility),
    renderContact(data),
  ].join("");

  if (sectionVisibility.serverLocations === false) {
    document.querySelector('#nav-links a[href="#locations"]')?.remove();
  }
  if (!serviceGroups.some(({ key }) => sectionVisibility[key] !== false && services[key]?.length)) {
    document.querySelector('#nav-links a[href="#services"]')?.remove();
  }
  if (sectionVisibility.hero === false) {
    document.querySelector(".hero-bottom").hidden = true;
  }

  document.querySelectorAll(".currency-button").forEach((button) => {
    button.addEventListener("click", () => setCurrency(button.dataset.currency));
  });
  setCurrency(siteInfo.defaultCurrency === "USD" ? "USD" : "BDT");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

fetch("site-data.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load site data (${response.status})`);
    return response.json();
  })
  .then(renderSite)
  .catch((error) => {
    console.error("Site content failed to load:", error);
    sectionsRoot.innerHTML = `
      <section class="load-error container" role="alert">
        <h2>Service information is temporarily unavailable.</h2>
        <p>Please refresh the page or contact <a href="mailto:Shariful_Admin@proton.me">Shariful_Admin@proton.me</a>.</p>
      </section>`;
  });
