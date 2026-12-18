// 1. Saved Theme Toggle (Light / Dark Mode)
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("jdh-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  if (themeToggle) themeToggle.textContent = "☀️ Light Mode";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("jdh-theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });
}

// 2. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// 3. Network Bundle Filter (Home Page)
const filterButtons = document.querySelectorAll(".filter-btn");
const bundleCards = document.querySelectorAll(".bundle-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selectedNetwork = btn.dataset.network;
    bundleCards.forEach((card) => {
      if (selectedNetwork === "all" || card.dataset.network === selectedNetwork) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 4. Pre-fill Order Form from URL Parameters & Validate Form (Order Page)
const orderForm = document.getElementById("data-order-form");

if (orderForm) {
  const params = new URLSearchParams(window.location.search);
  const preNetwork = params.get("network");
  const preBundle = params.get("bundle");

  if (preNetwork) document.getElementById("network-select").value = preNetwork;
  if (preBundle) document.getElementById("bundle-select").value = preBundle;

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const network = document.getElementById("network-select").value;
    const phone = document.getElementById("recipient-phone").value.trim();
    const bundle = document.getElementById("bundle-select").value;

    document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

    let isValid = true;

    if (name.length < 2) {
      document.getElementById("name-error").textContent = "Please enter your name.";
      isValid = false;
    }

    if (!network) {
      document.getElementById("network-error").textContent = "Please choose a mobile network.";
      isValid = false;
    }

    if (!/^0\d{9}$/.test(phone)) {
      document.getElementById("phone-error").textContent =
        "Enter a valid 10-digit Ghanaian number starting with 0 (e.g., 0241234567).";
      isValid = false;
    }

    if (!bundle) {
      document.getElementById("bundle-error").textContent = "Please select a data bundle.";
      isValid = false;
    }

    if (!isValid) return;

    const orderId = "JDH-" + Math.floor(1000 + Math.random() * 9000);
    const confirmationBox = document.getElementById("order-confirmation");
    confirmationBox.classList.remove("hidden");
    confirmationBox.innerHTML = `
      <h3>Order Received! (${orderId})</h3>
      <p>Thanks, <strong>${name}</strong>! We've logged your order for <strong>${network} (${bundle})</strong> to <strong>${phone}</strong>.</p>
      <p>Complete MoMo payment to <strong>055 000 1234</strong> using <strong>${phone}</strong> as reference for delivery within 15 minutes.</p>
    `;

    orderForm.reset();
  });
}