/**
 * VANTAGE X COMMUNITY
 * Example configuration
 *
 * This file contains placeholders only.
 * Never put Supabase service-role keys or private secrets here.
 */

window.VANTAGE_X_COMMUNITY_CONFIG = {
  supabase: {
    url: "YOUR_SUPABASE_PROJECT_URL",
    publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
  },

  website: {
    name: "VANTAGE X GROUP LTD",
    communityName: "VANTAGE X Community",
    mainWebsite: "../index.html",
    adminCentre: "https://vantage-x-super-admin.vercel.app/"
  },

  features: {
    publicFeed: true,
    memberProfiles: true,
    imagePosts: true,
    videoPosts: true,
    comments: true,
    reactions: true,
    following: true
  }
};
