const suits = [
  {
    name: "Hazmat Suit",
    description:
      "High-barrier full-body protection for hazardous material operations.",
    image:
      "https://images.unsplash.com/photo-1582719478170-6c8f6e4f2f8d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Fire Protection Suit",
    description:
      "Heat-resistant layered suit built for firefighting and rescue missions.",
    image:
      "https://images.unsplash.com/photo-1516916759473-600c07bc12d4?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chemical Protection Suit",
    description:
      "Sealed suit with chemical splash resistance for industrial environments.",
    image:
      "https://images.unsplash.com/photo-1584467735871-8f7a6f4f0fe9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Medical PPE Suit",
    description:
      "Comfort-fit medical protective suit for clinical and emergency use.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Disposable Coverall",
    description:
      "Lightweight disposable coverall for one-time contamination control.",
    image:
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80",
  },
];

const authScreen = document.getElementById("authScreen");
const app = document.getElementById("app");
const loader = document.getElementById("loader");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const toggleAuth = document.getElementById("toggleAuth");
const emailGroup = document.getElementById("emailGroup");
const authMessage = document.getElementById("authMessage");

const suitGrid = document.getElementById("suitGrid");
const orderModal = document.getElementById("orderModal");
const closeModal = document.getElementById("closeModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const selectedSuitText = document.getElementById("selectedSuitText");
const selectedSuitInput = document.getElementById("selectedSuit");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");
const orderSummary = document.getElementById("orderSummary");
const logoutBtn = document.getElementById("logoutBtn");
const navbar = document.getElementById("navbar");

let isRegisterMode = false;

function toggleAuthMode() {
  isRegisterMode = !isRegisterMode;
  authTitle.textContent = isRegisterMode ? "Create Account" : "Welcome Back";
  authSubtitle.textContent = isRegisterMode
    ? "Register to continue"
    : "Login to access Protection Suits";
  authSubmitBtn.textContent = isRegisterMode ? "Register" : "Login";
  toggleAuth.textContent = isRegisterMode
    ? "Already have an account? Login"
    : "New here? Create account";
  emailGroup.style.display = isRegisterMode ? "block" : "none";
  authMessage.textContent = "";
}

function validateAuthForm(data) {
  if (!data.username || !data.password) {
    return "Please fill username and password.";
  }

  if (data.password.length < 6) {
    return "Password should be at least 6 characters.";
  }

  if (isRegisterMode && !data.email) {
    return "Email is required for registration.";
  }

  return "";
}

function handleAuthSubmit(e) {
  e.preventDefault();

  const data = {
    username: document.getElementById("authUsername").value.trim(),
    email: document.getElementById("authEmail").value.trim(),
    password: document.getElementById("authPassword").value.trim(),
  };

  const error = validateAuthForm(data);
  if (error) {
    authMessage.textContent = error;
    authMessage.className = "auth-message error";
    return;
  }

  if (isRegisterMode) {
    localStorage.setItem("ps_user", JSON.stringify(data));
    authMessage.textContent = "Registration successful. You can login now.";
    authMessage.className = "auth-message success";
    toggleAuthMode();
    authForm.reset();
    return;
  }

  const savedUser = localStorage.getItem("ps_user");
  if (savedUser) {
    const user = JSON.parse(savedUser);
    if (user.username !== data.username || user.password !== data.password) {
      authMessage.textContent = "Invalid username or password.";
      authMessage.className = "auth-message error";
      return;
    }
  }

  localStorage.setItem("ps_logged_in", "true");
  showApp();
}

function renderSuits() {
  suitGrid.innerHTML = suits
    .map(
      (suit) => `
      <article class="suit-card glass">
        <img src="${suit.image}" alt="${suit.name}" loading="lazy" />
        <div class="suit-info">
          <h3>${suit.name}</h3>
          <p>${suit.description}</p>
          <button class="btn btn-primary select-suit" data-suit="${suit.name}">Select</button>
        </div>
      </article>
    `
    )
    .join("");
}

function openOrderModal(suitName) {
  selectedSuitText.textContent = `Selected Suit: ${suitName}`;
  selectedSuitInput.value = suitName;
  orderModal.classList.add("active");
  orderModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  orderModal.classList.remove("active");
  orderModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  orderMessage.textContent = "";
  orderSummary.classList.add("hidden");
  orderForm.reset();
  document.getElementById("quantity").value = 1;
}

function showApp() {
  authScreen.classList.add("hidden");
  app.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showAuth() {
  app.classList.add("hidden");
  authScreen.classList.remove("hidden");
}

function handleOrderSubmit(e) {
  e.preventDefault();

  const payload = {
    suit: selectedSuitInput.value,
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    size: document.getElementById("size").value,
    quantity: Number(document.getElementById("quantity").value),
    address: document.getElementById("address").value.trim(),
  };

  if (
    !payload.suit ||
    !payload.name ||
    !payload.email ||
    !payload.phone ||
    !payload.size ||
    !payload.quantity ||
    !payload.address
  ) {
    orderMessage.textContent = "Please complete all fields.";
    orderMessage.className = "order-message error";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    orderMessage.textContent = "Please enter a valid email.";
    orderMessage.className = "order-message error";
    return;
  }

  orderMessage.textContent = "Order placed successfully (frontend simulation).";
  orderMessage.className = "order-message success";

  orderSummary.innerHTML = `
    <h4>Order Summary</h4>
    <p><strong>Suit:</strong> ${payload.suit}</p>
    <p><strong>Name:</strong> ${payload.name}</p>
    <p><strong>Size:</strong> ${payload.size}</p>
    <p><strong>Quantity:</strong> ${payload.quantity}</p>
    <p><strong>Address:</strong> ${payload.address}</p>
  `;
  orderSummary.classList.remove("hidden");
}

function bindEvents() {
  toggleAuth.addEventListener("click", toggleAuthMode);
  authForm.addEventListener("submit", handleAuthSubmit);

  suitGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".select-suit");
    if (!button) {
      return;
    }

    openOrderModal(button.dataset.suit);
  });

  closeModal.addEventListener("click", closeOrderModal);
  modalBackdrop.addEventListener("click", closeOrderModal);
  orderForm.addEventListener("submit", handleOrderSubmit);

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("ps_logged_in");
    showAuth();
  });

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && orderModal.classList.contains("active")) {
      closeOrderModal();
    }
  });
}

function init() {
  emailGroup.style.display = "none";
  renderSuits();
  bindEvents();

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 900);

  const isLoggedIn = localStorage.getItem("ps_logged_in") === "true";
  if (isLoggedIn) {
    showApp();
  } else {
    showAuth();
  }
}

init();