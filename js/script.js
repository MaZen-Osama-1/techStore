/* =====================================================
   Tech Store - Main JavaScript
   Only vanilla JS. No frameworks/libraries used.
   ===================================================== */

/* -----------------------------------------------------
   1. DARK MODE TOGGLE
   Adds/removes "dark-mode" class on <body>.
   Saves the choice in localStorage so it's remembered
   the next time the user opens any page of the site.
----------------------------------------------------- */
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeIcon = document.getElementById("darkModeIcon");

// Swaps the button icon between moon (light mode) and sun (dark mode)
function updateDarkModeIcon() {
  if (!darkModeIcon) return;

  if (document.body.classList.contains("dark-mode")) {
    darkModeIcon.classList.remove("fa-moon");
    darkModeIcon.classList.add("fa-sun");
  } else {
    darkModeIcon.classList.remove("fa-sun");
    darkModeIcon.classList.add("fa-moon");
  }
}

// Restore the saved theme as soon as the page loads
// (runs before the button click, so the page opens in the right theme)
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}
updateDarkModeIcon();

// Toggle the theme when the button is clicked
if (darkModeToggle) {
  darkModeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    // Save the current preference so it persists across pages/reloads
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }

    updateDarkModeIcon();
  });
}

/* -----------------------------------------------------
   2. SCROLL TO TOP BUTTON
   Shows the button after scrolling down 300px,
   and scrolls smoothly back to top when clicked.
----------------------------------------------------- */
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* -----------------------------------------------------
   3. PRODUCTS PAGE: SEARCH + CATEGORY FILTER
   Runs only on products.html (checks elements exist first)
----------------------------------------------------- */
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const productItems = document.querySelectorAll(".product-item");
const noResultsMsg = document.getElementById("noResultsMsg");

// Keep track of the currently active category filter
let activeCategory = "all";

// Combined function: filters products based on both
// the search text AND the selected category button
function filterProducts() {
  const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
  let visibleCount = 0;

  productItems.forEach(function (item) {
    const productName = item.getAttribute("data-name");
    const productCategory = item.getAttribute("data-category");

    const matchesSearch = productName.includes(searchText);
    const matchesCategory =
      activeCategory === "all" || productCategory === activeCategory;

    if (matchesSearch && matchesCategory) {
      item.style.display = "block";
      visibleCount++;
    } else {
      item.style.display = "none";
    }
  });

  // Show a "no results" message if nothing matched
  if (noResultsMsg) {
    noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
  }
}

// Listen for typing in the search box
if (searchInput) {
  searchInput.addEventListener("keyup", filterProducts);
}

// Listen for clicks on the category filter buttons
if (filterButtons.length > 0) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Update active button styling
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      // Update active category and re-filter
      activeCategory = button.getAttribute("data-filter");
      filterProducts();
    });
  });
}

/* -----------------------------------------------------
   4. CONTACT PAGE: FORM VALIDATION
   Uses Bootstrap's validation styling (.was-validated)
   plus a simple check for each required field.
----------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const formSuccessMsg = document.getElementById("formSuccessMsg");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    // Bootstrap checks each input's "required" + type (e.g. email)
    if (contactForm.checkValidity() === false) {
      contactForm.classList.add("was-validated");
      if (formSuccessMsg) {
        formSuccessMsg.classList.add("d-none");
      }
      return;
    }

    // Form is valid: show success message and reset the form
    contactForm.classList.remove("was-validated");
    contactForm.reset();

    if (formSuccessMsg) {
      formSuccessMsg.classList.remove("d-none");

      // Hide the success message automatically after 4 seconds
      setTimeout(function () {
        formSuccessMsg.classList.add("d-none");
      }, 4000);
    }
  });
}
