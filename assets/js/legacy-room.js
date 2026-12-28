
/* =========================================
   VANTAGE X — LEGACY ROOM
   JavaScript Functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("legacyYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // PRIVATE ARCHIVE ENTRANCE
  const archiveButton = document.getElementById(
    "legacyArchiveButton"
  );

  if (archiveButton) {
    archiveButton.addEventListener("click", function () {

      alert(
        "Welcome to the VANTAGE X Founder's Archive.\n\n" +
        "Private access is currently being prepared. " +
        "Secure founder authentication will be introduced in a later stage."
      );

    });
  }

  // CURRENT DATE
  const dateElement = document.getElementById("legacyCurrentDate");

  function updateLegacyDate() {
    if (dateElement) {
      const now = new Date();

      dateElement.textContent = now.toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "long",
          year: "numeric"
        }
      );
    }
  }

  updateLegacyDate();

});
