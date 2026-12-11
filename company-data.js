
(function () {
  const config = window.VANTAGE_SUPABASE_CONFIG;

  if (!config || !config.url || !config.publishableKey) {
    console.error("VANTAGE X Supabase configuration is missing.");
    return;
  }

  async function loadCompanyInformation() {
    try {
      const response = await fetch(
        `${config.url}/rest/v1/company_information?select=name,division,tagline,founder,location,email,phone,website,overview,mission,vision,values&publication_status=eq.published&limit=1`,
        {
          headers: {
            apikey: config.publishableKey,
            Authorization: `Bearer ${config.publishableKey}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Unable to load published company information.");
      }

      const records = await response.json();

      if (!records.length) {
        console.info("No published company information is available.");
        return;
      }

      const company = records[0];
      window.VANTAGE_COMPANY = company;

      document.querySelectorAll("[data-company]").forEach((element) => {
        const field = element.dataset.company;

        if (Object.prototype.hasOwnProperty.call(company, field)) {
          element.textContent = company[field] || "";
        }
      });
      document.querySelectorAll("[data-company-href]").forEach((element) => {
  const field = element.dataset.companyHref;

  if (company[field]) {
    const value = field === "email"
  ? `mailto:${company[field]}`
  : field === "phone"
    ? `https://wa.me/${String(company[field]).replace(/\D/g, "")}`
    : company[field];

    element.setAttribute("href", value);
  }
});

      document.dispatchEvent(
        new CustomEvent("vantage:company-loaded", {
          detail: company
        })
      );
    } catch (error) {
      console.error("Company information loading failed:", error);
    }
  }

  document.addEventListener("DOMContentLoaded", loadCompanyInformation);
})();
