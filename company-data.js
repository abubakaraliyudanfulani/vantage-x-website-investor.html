
"use strict";

/**
 * VANTAGE X GROUP LTD.
 * Central Corporate Information Loader
 */

(function () {
  const CONFIG = window.VANTAGE_X_CONFIG;

  if (!CONFIG || !CONFIG.supabase) {
    console.error("VANTAGE X configuration is missing.");
    return;
  }

  const SUPABASE_URL = CONFIG.supabase.url;
  const SUPABASE_KEY = CONFIG.supabase.publishableKey;

  const DEFAULT_COMPANY = {
    name: CONFIG.company.name,
    division: CONFIG.company.division,
    tagline: CONFIG.company.tagline,
    founder: CONFIG.company.founder,
    location: CONFIG.company.location,
    email: CONFIG.company.email,
    phone: CONFIG.company.whatsapp,
    website: window.location.origin,
    overview:
      "VANTAGE X GROUP LTD — Estates & Co. is a developing Nigerian enterprise focused on real estate, investment, business development, corporate services and strategic partnerships.",
    mission:
      "To pursue meaningful opportunities through responsible business practices, strategic thinking, innovation and productive partnerships.",
    vision:
      "To build a respected and forward-looking enterprise recognised for creating value and developing opportunities.",
    values:
      "Integrity, excellence, innovation, long-term value, growth and partnership."
  };

  function populateCompanyInformation(company) {
    document.querySelectorAll("[data-company]").forEach(function (element) {
      const field = element.dataset.company;

      if (Object.prototype.hasOwnProperty.call(company, field)) {
        element.textContent = company[field] || "";
      }
    });

    document.querySelectorAll("[data-company-href]").forEach(function (element) {
      const field = element.dataset.companyHref;
      const value = company[field];

      if (!value) return;

      if (field === "email") {
        element.href = "mailto:" + value;
      } else if (field === "phone") {
        const number = String(value).replace(/\D/g, "");
        element.href = "https://wa.me/" + number;
      } else if (field === "website") {
        try {
          const website = new URL(value);

          if (website.protocol === "https:" || website.protocol === "http:") {
            element.href = website.href;
          }
        } catch (error) {
          console.warn("Invalid company website address.");
        }
      }
    });
  }

  async function loadCompanyInformation() {
    let company = { ...DEFAULT_COMPANY };

    try {
      const endpoint =
        SUPABASE_URL +
        "/rest/v1/company_information" +
        "?select=name,division,tagline,founder,location,email,phone,website,overview,mission,vision,values" +
        "&publication_status=eq.published" +
        "&limit=1";

      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: "Bearer " + SUPABASE_KEY,
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Company information request failed.");
      }

      const records = await response.json();

      if (Array.isArray(records) && records.length > 0) {
        company = {
          ...company,
          ...records[0]
        };
      }
    } catch (error) {
      console.error(
        "Unable to retrieve published company information:",
        error
      );
    }

    window.VANTAGE_COMPANY = company;

    populateCompanyInformation(company);

    document.dispatchEvent(
      new CustomEvent("vantage:company-loaded", {
        detail: company
      })
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      loadCompanyInformation,
      { once: true }
    );
  } else {
    loadCompanyInformation();
  }
})();
