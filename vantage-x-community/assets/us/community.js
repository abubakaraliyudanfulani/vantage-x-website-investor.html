(()=>{
"use strict";

const gate = document.getElementById("authGate");
const message = document.getElementById("gateMessage");

function showGate(text){
  if(!gate || !message) return;

  message.textContent = text ||
    "Create an account or sign in to participate in VANTAGE X Community.";

  gate.classList.add("open");
}

function closeGate(){
  if(gate) gate.classList.remove("open");
}

// Member-only actions
document.querySelectorAll("[data-gate]").forEach(el=>{
  el.addEventListener("click",()=>{
    showGate(el.getAttribute("data-gate"));
  });
});

// Close authentication popup
const closeButton = document.getElementById("closeGate");

if(closeButton){
  closeButton.addEventListener("click",closeGate);
}

if(gate){
  gate.addEventListener("click",event=>{
    if(event.target === gate) closeGate();
  });
}

document.addEventListener("keydown",event=>{
  if(event.key === "Escape") closeGate();
});

// Registration
const registerButton = document.getElementById("registerAction");

if(registerButton){
  registerButton.addEventListener("click",()=>{
    showGate(
      "Registration is not connected yet. The verified VANTAGE X sign-up flow will be connected during authentication integration."
    );
  });
}

// Sign in
const loginButton = document.getElementById("loginAction");

if(loginButton){
  loginButton.addEventListener("click",()=>{
    showGate(
      "Sign-in is not connected yet. The verified VANTAGE X authentication flow will be connected during integration."
    );
  });
}

// Search posts
const search = document.getElementById("postSearch");
const posts = [...document.querySelectorAll(".post")];
const emptySearch = document.getElementById("emptySearch");

if(search){
  search.addEventListener("input",()=>{

    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    posts.forEach(post=>{

      const searchableText =
        (post.innerText + " " + (post.dataset.search || ""))
        .toLowerCase();

      const matches = searchableText.includes(query);

      post.style.display = matches ? "" : "none";

      if(matches) visibleCount++;

    });

    if(emptySearch){
      emptySearch.style.display =
        visibleCount ? "none" : "block";
    }

  });
}

// Navigation tabs
document.querySelectorAll("[data-tab]").forEach(button=>{

  button.addEventListener("click",()=>{

    const selectedTab = button.dataset.tab;

    document.querySelectorAll("[data-tab]").forEach(item=>{
      item.classList.remove("active");
    });

    document.querySelectorAll(
      '[data-tab="' + selectedTab + '"]'
    ).forEach(item=>{
      item.classList.add("active");
    });

    if(selectedTab === "Following"){

      showGate(
        "Sign in or create an account to see posts from members you follow."
      );

    }else if(selectedTab === "Discover"){

      showGate(
        "Member discovery and profile browsing will be connected in the next page."
      );

    }

  });

});

// Mobile home navigation
const scrollTopButton =
  document.querySelector("[data-scroll-top]");

const feedWrap =
  document.getElementById("feedWrap");

if(scrollTopButton && feedWrap){

  scrollTopButton.addEventListener("click",()=>{

    feedWrap.scrollTo({
      top:0,
      behavior:"smooth"
    });

  });

}

// Supabase client initialisation
// This does not yet implement authentication or database operations.

const config = window.VANTAGE_X_CONFIG;
const supabaseSDK = window.supabase;

if(
  config &&
  config.supabase &&
  config.supabase.url &&
  config.supabase.publishableKey &&
  supabaseSDK &&
  typeof supabaseSDK.createClient === "function"
){

  try{

    window.VANTAGE_X_COMMUNITY =
      window.VANTAGE_X_COMMUNITY || {};

    window.VANTAGE_X_COMMUNITY.supabase =
      supabaseSDK.createClient(
        config.supabase.url,
        config.supabase.publishableKey
      );

    window.VANTAGE_X_COMMUNITY.mode =
      "client-initialised";

    console.info(
      "VANTAGE X Community: Supabase client initialised."
    );

  }catch(error){

    console.error(
      "Community Supabase initialisation error:",
      error
    );

  }

}else{

  console.warn(
    "Community: Supabase configuration or SDK unavailable."
  );

}

})();
