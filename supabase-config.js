
"use strict";

window.VANTAGE_X_CONFIG = Object.freeze({
  company: Object.freeze({
    name: "VANTAGE X GROUP LTD",
    division: "Estates & Co.",
    tagline: "Building Value. Creating Opportunities.",
    founder: "Abubakar Aliyu",
    location: "Kano State, Nigeria",
    email: "vantagexgroup.office@gmail.com",
    whatsapp: "+2347084125531"
  }),

  supabase: Object.freeze({
    url: "https://hwpxxbscoscumkmoqjgs.supabase.co",
    publishableKey:
      "sb_publishable_AO9n1jSq-xCpG21VhpzWkQ_n4zNpMuv"
  })
});

// Temporary compatibility with existing website scripts.
// This will be retired as the pages are rebuilt.
window.VANTAGE_SUPABASE_CONFIG = {
  url: window.VANTAGE_X_CONFIG.supabase.url,
  publishableKey:
    window.VANTAGE_X_CONFIG.supabase.publishableKey
};
