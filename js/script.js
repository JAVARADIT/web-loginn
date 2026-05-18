// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Klik di luar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

const video = document.querySelector(".hero-video");

video.addEventListener("ended", () => {
  video.currentTime = 0;
  video.play();
});

const cards = document.querySelectorAll(".menu-card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.add("clicked");

    setTimeout(() => {
      card.classList.remove("clicked");
    }, 400);
  });
});

const buyNow = document.getElementById("buyNow");
const cartCountEl = document.querySelector(".cart-count");
const cartIcon = document.querySelector(".cart-icon");

cartIcon.addEventListener("click", () => {
  alert("Keranjang dibuka 🛒");
});
let cartCount = 0;

buyNow.addEventListener("click", (e) => {
  e.preventDefault();

  // tambah 1 item ke cart
  cartCount++;
  cartCountEl.textContent = cartCount;

  // efek notif sederhana
  buyNow.innerText = "Diproses...";

  setTimeout(() => {
    buyNow.innerText = "Berhasil Ditambahkan ✔";
  }, 1000);

  setTimeout(() => {
    buyNow.innerText = "beli sekarang";
  }, 2500);
});

const buyButtons = document.querySelectorAll(".buy-btn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutItems = document.getElementById("checkoutItems");
const totalPrice = document.getElementById("totalPrice");
const cartIcon = document.querySelector(".cart-icon");

let total = 0;
let items = [];

buyButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.parentElement;

    const title = card.querySelector(".menu-card-title").textContent;

    const price = card.querySelector(".menu-card-price").textContent;

    items.push(`${title} - ${price}`);

    total += parseInt(price.replace(/\D/g, ""));

    updateCheckout();
  });
});

function updateCheckout() {
  checkoutItems.innerHTML = "";

  items.forEach((item) => {
    const p = document.createElement("p");
    p.textContent = item;
    checkoutItems.appendChild(p);
  });

  totalPrice.textContent = "IDR " + total.toLocaleString("id-ID");
}

cartIcon.addEventListener("click", () => {
  checkoutModal.style.display = "flex";
});

checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
});

// LOADER

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// DARK MODE

const darkToggle = document.getElementById("dark-mode-toggle");

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// CHECKOUT

const cartIcon = document.querySelector(".cart-icon");

const checkoutModal = document.getElementById("checkoutModal");

cartIcon.addEventListener("click", () => {
  checkoutModal.classList.toggle("active");
});

// SUCCESS POPUP

const successPopup = document.getElementById("successPopup");

const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", () => {
  successPopup.style.display = "flex";
});

function closePopup() {
  successPopup.style.display = "none";
}

// LOGIN

function loginAdmin() {
  const user = document.getElementById("adminUser").value;

  const pass = document.getElementById("adminPass").value;

  if (user === "admin" && pass === "123") {
    alert("Login berhasil");
  } else {
    alert("Password salah");
  }
}

// AUTO SLIDER

const menuRow = document.querySelector(".menu .row");
const loader = document.getElementById("loader");

setTimeout(() => {
  loader.style.display = "none";
}, 2000);
