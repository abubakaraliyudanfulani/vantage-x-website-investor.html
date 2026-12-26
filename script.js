"use strict";

/* =========================================
   VANTAGE X GROUP LTD.
   CORPORATE WEBSITE INTERACTIONS
========================================= */

(function () {
  document.addEventListener("DOMContentLoaded", function () {

    /* MOBILE NAVIGATION */
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

      function closeMenu() {
        navigation.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
      }

      menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
      });

      navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          closeMenu();
        }
      });

      document.addEventListener("click", function (event) {
        if (
          navigation.classList.contains("is-open") &&
          !navigation.contains(event.target) &&
          !menuToggle.contains(event.target)
        ) {
          closeMenu();
        }
      });

    }

    /* COPYRIGHT YEAR */
    const copyrightYear = document.getElementById("copyrightYear");

    if (copyrightYear) {
      copyrightYear.textContent = new Date().getFullYear();
    }

  });
})();

/* =========================================
   LIVE CORPORATE PROJECTS
========================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const projectContainer = document.getElementById("publicProjects");

    if (!projectContainer) return;

    const config = window.VANTAGE_X_CONFIG;

    if (!config || !config.supabase) {
      projectContainer.textContent =
        "Project information is temporarily unavailable.";
      return;
    }

    const supabaseUrl = config.supabase.url;
    const supabaseKey = config.supabase.publishableKey;

    async function loadPublishedProjects() {
      projectContainer.textContent = "Loading published projects...";

      try {
        const endpoint =
          supabaseUrl +
          "/rest/v1/projects" +
          "?select=id,project_name,description,location,category,status,price,cover_image" +
          "&is_published=eq.true" +
          "&order=created_at.desc";

        const response = await fetch(endpoint, {
          method: "GET",
          headers: {
            apikey: supabaseKey,
            Authorization: "Bearer " + supabaseKey,
            Accept: "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Project request failed.");
        }

        const projects = await response.json();

        projectContainer.replaceChildren();

        if (!Array.isArray(projects) || projects.length === 0) {
          const empty = document.createElement("div");
          empty.className = "vx-empty";
          empty.textContent =
            "There are currently no published projects. Please check again later.";

          projectContainer.appendChild(empty);
          return;
        }

        projects.forEach(function (project) {
          const card = document.createElement("article");
          card.className = "vx-card";

          if (project.cover_image) {
            try {
              const imageUrl = new URL(project.cover_image);

              if (
                imageUrl.protocol === "https:" ||
                imageUrl.protocol === "http:"
              ) {
                const image = document.createElement("img");
                image.src = imageUrl.href;
                image.alt = project.project_name || "Corporate project";
                image.loading = "lazy";
                image.style.width = "100%";
                image.style.height = "210px";
                image.style.objectFit = "cover";
                image.style.borderRadius = "8px";
                image.style.marginBottom = "18px";

                card.appendChild(image);
              }
            } catch (error) {
              console.warn("A project image URL could not be used.");
            }
          }

          const heading = document.createElement("h3");
          heading.textContent = project.project_name || "Corporate Project";
          card.appendChild(heading);

          const location = document.createElement("p");
          location.textContent = project.location || "Location available on enquiry";
          card.appendChild(location);

          const category = document.createElement("p");
          category.textContent = project.category || "Project";
          card.appendChild(category);

          const description = document.createElement("p");
          description.textContent =
            project.description || "Contact our office for project information.";
          card.appendChild(description);

          if (project.status) {
            const status = document.createElement("p");
            status.textContent = "Status: " + project.status;
            card.appendChild(status);
          }

          if (project.price !== null && project.price !== undefined) {
            const price = document.createElement("p");
            price.textContent = "Price: " + String(project.price);
            card.appendChild(price);
          }

          if (project.id !== null && project.id !== undefined) {
            const link = document.createElement("a");
            link.className = "vx-btn vx-btn-outline";
            link.href =
              "project.html?id=" + encodeURIComponent(String(project.id));
            link.textContent = "View Project";
            card.appendChild(link);
          }

          projectContainer.appendChild(card);
        });

      } catch (error) {
        console.error("Unable to load published projects:", error);

        projectContainer.textContent =
          "We could not load projects at this time. Please try again later.";
      }
    }

    loadPublishedProjects();
  });
})();
               

/* =========================================
   VANTAGE X FLOATING WHATSAPP BUTTON
========================================= */

(function () {
  document.addEventListener("DOMContentLoaded", function () {

    // Remove existing copies to prevent duplication
    document.querySelectorAll(".vx-whatsapp-float").forEach(function (button) {
      button.remove();
    });

    const whatsappButton = document.createElement("a");

    whatsappButton.className = "vx-whatsapp-float";

    whatsappButton.href =
      "https://wa.me/2347084125531?text=" +
      encodeURIComponent(
        "Hello VANTAGE X GROUP LTD. I would like to make an enquiry."
      );

    whatsappButton.target = "_blank";
    whatsappButton.rel = "noopener noreferrer";

    whatsappButton.setAttribute(
      "aria-label",
      "Chat with VANTAGE X GROUP LTD on WhatsApp"
    );

    whatsappButton.innerHTML = `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="currentColor"
          d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.3.61 4.55 1.77 6.53L3 29l6.62-1.74a13 13 0 0 0 6.42 1.69h.01c7.18 0 13.02-5.84 13.02-13.02A13 13 0 0 0 16.04 3zm0 23.76h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.24-3.93 1.03 1.05-3.83-.26-.42a10.74 10.74 0 1 1 9.05 4.97zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.25-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.15-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.32c.16.21 2.27 3.47 5.5 4.86.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z"/>
      </svg>
    `;

    // Force a circular floating appearance
    const styles = {
      position: "fixed",
      right: "22px",
      bottom: "22px",
      width: "58px",
      height: "58px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      "background-color": "#25D366",
      color: "#ffffff",
      "border-radius": "50%",
      "text-decoration": "none",
      "box-shadow": "0 5px 18px rgba(0,0,0,0.25)",
      "z-index": "999999",
      padding: "0",
      border: "none",
      outline: "none"
    };

    Object.keys(styles).forEach(function (property) {
      whatsappButton.style.setProperty(
        property,
        styles[property],
        "important"
      );
    });

    const icon = whatsappButton.querySelector("svg");

    icon.style.width = "32px";
    icon.style.height = "32px";
    icon.style.display = "block";

    document.body.appendChild(whatsappButton);

  });
})();

/* VANTAGE X MOBILE NAVIGATION */

document.addEventListener("DOMContentLoaded", function () {

  const menuButton = document.querySelector(".vx-menu-toggle");
  const navigation = document.querySelector(".vx-navigation");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", function () {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

  });

});
