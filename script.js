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
               
