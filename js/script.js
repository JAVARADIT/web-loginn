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

// ====== TOKO / KERANJANG BELANJA (CART SYSTEM) ======

// Struktur Data Keranjang
let cart = [];

// Elemen-elemen DOM
const cartIcon = document.querySelector(".cart-icon");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutItemsContainer = document.getElementById("checkoutItems");
const totalPriceElement = document.getElementById("totalPrice");
const cartCountElement = document.querySelector(".cart-count");
const successPopup = document.getElementById("successPopup");
const checkoutBtn = document.querySelector(".checkout-btn");

// 1. Fungsi Membuka & Menutup Modal Checkout
// Berdasarkan CSS Anda, modal menggunakan class '.active' untuk bergeser masuk dari kanan (right: 0)
cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  checkoutModal.classList.toggle("active");
});

// Menutup modal jika pengguna mengklik di luar area checkout-box
document.addEventListener("click", (e) => {
  if (!cartIcon.contains(e.target) && !checkoutModal.contains(e.target)) {
    checkoutModal.classList.remove("active");
  }
});

// 2. Event Listener untuk Tombol "Beli" di Setiap Menu Card
const buyButtons = document.querySelectorAll(".buy-btn");
buyButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const menuCard = e.target.closest(".menu-card");
    const title = menuCard.querySelector(".menu-card-title").innerText;

    // Mengambil harga berupa angka saja (contoh: "IDR 25.000" -> 25000)
    const priceText = menuCard.querySelector(".menu-card-price").innerText;
    const price = parseInt(priceText.replace(/[^0-9]/g, ""));

    // Efek Animasi Klik pada Menu Card (Sesuai keyframes pop di CSS Anda)
    menuCard.classList.add("clicked");
    setTimeout(() => {
      menuCard.classList.remove("clicked");
    }, 400);

    addToCart(title, price);
  });
});

// 3. Fungsi Menambahkan Item ke Dalam Array Keranjang
function addToCart(title, price) {
  // Cek apakah produk tersebut sudah ada di keranjang
  const existingItem = cart.find((item) => item.title === title);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      title: title,
      price: price,
      quantity: 1,
    });
  }

  updateCartUI();
}

// 4. Fungsi Memperbarui Tampilan UI Keranjang & Hitungan Total
function updateCartUI() {
  // Update total kuantitas item pada ikon navbar
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  // Update semua elemen .cart-count yang ada di HTML
  const allCartCounts = document.querySelectorAll(".cart-count");
  allCartCounts.forEach((count) => {
    count.innerText = totalItems;
  });

  // Kosongkan kontainer item checkout terlebih dahulu
  checkoutItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    checkoutItemsContainer.innerHTML =
      '<p style="color: #666; text-align: center;">Belum ada pesanan</p>';
    totalPriceElement.innerText = "IDR 0";
    return;
  }

  let totalHarga = 0;

  // Render setiap item yang ada di dalam array cart
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    totalHarga += itemTotal;

    const itemRow = document.createElement("div");
    itemRow.style.display = "flex";
    itemRow.style.justifyContent = "space-between";
    itemRow.style.alignItems = "center";
    itemRow.style.marginBottom = "1rem";
    itemRow.style.borderBottom = "1px solid #eee";
    itemRow.style.paddingBottom = "0.5rem";

    itemRow.innerHTML = `
      <div>
        <h4 style="margin: 0; font-size: 1.2rem;">${item.title}</h4>
        <small style="color: #666;">${item.quantity} x IDR ${item.price.toLocaleString("id-ID")}</small>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span style="font-weight: 500;">IDR ${itemTotal.toLocaleString("id-ID")}</span>
        <button onclick="removeFromCart(${index})" style="background: #ff4d4d; color: white; border: none; padding: 0.2rem 0.5rem; border-radius: 4px; cursor: pointer;">Hapus</button>
      </div>
    `;
    checkoutItemsContainer.appendChild(itemRow);
  });

  // Tampilkan total harga akhir dengan format mata uang Indonesia
  totalPriceElement.innerText = "IDR " + totalHarga.toLocaleString("id-ID");
}

// 5. Fungsi Menghapus Item dari Keranjang
window.removeFromCart = function (index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  updateCartUI();
};

// 6. Alur Checkout / Proses Pembayaran
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang Anda masih kosong. Silakan pilih menu terlebih dahulu!");
    return;
  }

  // Tutup modal checkout utama
  checkoutModal.classList.remove("active");

  // Buka popup sukses (display: flex)
  successPopup.style.display = "flex";
});

// 7. Fungsi Menutup Popup Sukses & Reset Keranjang Belanja
window.closePopup = function () {
  successPopup.style.display = "none";
  cart = []; // Kosongkan data belanjaan setelah bayar
  updateCartUI();
};

// ====== FITUR TAMBAHAN (HAMBURGER & DARK MODE) ======

// Toggle Hamburger Menu untuk Mobile
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.getElementById("hamburger-menu");

hamburger.addEventListener("click", (e) => {
  e.preventDefault();
  navbarNav.classList.toggle("active");
});

// Menutup hamburger menu saat klik di luar area menu
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Toggle Dark Mode Sederhana
const darkModeToggle = document.getElementById("dark-mode-toggle");
darkModeToggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");

  // Mengubah ikon moon menjadi sun jika masuk ke light/dark mode alternatif
  const icon = darkModeToggle.querySelector("i");
  if (document.body.classList.contains("dark-mode")) {
    icon.setAttribute("data-feather", "sun");
  } else {
    icon.setAttribute("data-feather", "moon");
  }
  feather.replace(); // Render ulang ikon feather
});
// ==========================================
// SELEKSI ELEMEN DOM UTAMA
// ==========================================
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");
const video = document.querySelector(".hero-video");
const cards = document.querySelectorAll(".menu-card");
const buyCountEl = document.querySelector(".cart-count");
const cartIcon = document.getElementById("cart-icon-btn");
const buyButtons = document.querySelectorAll(".buy-btn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutItems = document.getElementById("checkoutItems");
const totalPrice = document.getElementById("totalPrice");
const darkToggle = document.getElementById("dark-mode-toggle");
const successPopup = document.getElementById("successPopup");
const checkoutBtn = document.querySelector(".checkout-btn");
const closeCartBtn = document.getElementById("closeCartBtn"); // Tombol X Baru

// Data Keranjang Belanja
let cartCount = 0;
let total = 0;
let items = [];

// ==========================================
// NAVBAR & MOBILE HAMBURGER MENU
// ==========================================
hamburger.onclick = (e) => {
  e.preventDefault();
  navbarNav.classList.toggle("active");
};

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Loop video background hero
if (video) {
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    video.play();
  });
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.add("clicked");
    setTimeout(() => {
      card.classList.remove("clicked");
    }, 400);
  });
});

cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  checkoutModal.classList.toggle("active");
});

closeCartBtn.addEventListener("click", () => {
  checkoutModal.classList.remove("active");
});

document.addEventListener("click", (e) => {
  if (!cartIcon.contains(e.target) && !checkoutModal.contains(e.target)) {
    checkoutModal.classList.remove("active");
  }
});

let touchStartX = 0;
let touchEndX = 0;

checkoutModal.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);

checkoutModal.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
  },
  { passive: true },
);

function handleSwipeGesture() {
  if (touchEndX - touchStartX > 50) {
    checkoutModal.classList.remove("active");
  }
}

buyButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    const card = btn.parentElement;
    const title = card.querySelector(".menu-card-title").textContent.trim();
    const priceText = card.querySelector(".menu-card-price").textContent;

    const priceValue = parseInt(priceText.replace(/\D/g, ""));

    addToCart(title, priceValue);
  });
});

function addToCart(title, price) {
  const existingItem = items.find((item) => item.title === title);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    items.push({ title: title, price: price, quantity: 1 });
  }

  cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  buyCountEl.textContent = cartCount;

  total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  updateCheckoutUI();
}

function updateCheckoutUI() {
  checkoutItems.innerHTML = "";

  if (items.length === 0) {
    checkoutItems.innerHTML =
      '<p style="color: #666; text-align: center; margin-top: 2rem;">Belum ada pesanan</p>';
    totalPrice.textContent = "IDR 0";
    return;
  }

  items.forEach((item) => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";
    div.style.marginBottom = "1rem";
    div.style.paddingBottom = "0.5rem";
    div.style.borderBottom = "1px solid #eee";
    div.style.color = "#000";

    div.innerHTML = `
      <div>
        <span style="font-weight: 600; display:block;">${item.title}</span>
        <small style="color: #555;">${item.quantity}x @ IDR ${item.price.toLocaleString("id-ID")}</small>
      </div>
      <span style="font-weight: 700;">IDR ${(item.price * item.quantity).toLocaleString("id-ID")}</span>
    `;
    checkoutItems.appendChild(div);
  });

  totalPrice.textContent = "IDR " + total.toLocaleString("id-ID");
}

checkoutBtn.addEventListener("click", () => {
  if (items.length === 0) {
    alert("Keranjang Anda kosong!");
    return;
  }
  checkoutModal.classList.remove("active");
  successPopup.style.display = "flex";
});

window.closePopup = function () {
  successPopup.style.display = "none";
  items = [];
  cartCount = 0;
  total = 0;
  buyCountEl.textContent = cartCount;
  updateCheckoutUI();
};

// Mode Gelap alternatif
darkToggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");
});

const daftarMenu = [
  {
    id: 1,
    nama: "Espresso",
    harga: 25000,
    gambar: "img/dani-ZLqxSzvVr7I-unsplash.jpg",
  },
  {
    id: 2,
    nama: "Coffee Kenangan Mantan",
    harga: 19000,
    gambar: "img/Es-Kopi-Kenangan-Mantan-2.jpg",
  },
  {
    id: 3,
    nama: "Americano",
    harga: 21000,
    gambar: "img/OIP (5).jpg",
  },
  {
    id: 4,
    nama: "Caramel Latte",
    harga: 28000,
    gambar: "img/dani-ZLqxSzvVr7I-unsplash.jpg",
  },
];

const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");
const video = document.querySelector(".hero-video");
const buyCountEl = document.querySelector(".cart-count");
const cartIcon = document.getElementById("cart-icon-btn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutItems = document.getElementById("checkoutItems");
const totalPrice = document.getElementById("totalPrice");
const darkToggle = document.getElementById("dark-mode-toggle");
const successPopup = document.getElementById("successPopup");
const checkoutBtn = document.querySelector(".checkout-btn");
const closeCartBtn = document.getElementById("closeCartBtn");
const menuRow = document.getElementById("menuRow");

let cartCount = 0;
let total = 0;
let items = [];

function renderMenu() {
  if (!menuRow) return;
  menuRow.innerHTML = "";

  daftarMenu.forEach((product) => {
    // Membuat element div baru untuk card
    const card = document.createElement("div");
    card.classList.add("menu-card");

    card.innerHTML = `
      <img src="${product.gambar}" class="menu-card-img" alt="${product.nama}" onerror="this.src='https://placehold.co/300x200?text=${product.nama}'" />
      <h3 class="menu-card-title">${product.nama}</h3>
      <p class="menu-card-price">IDR ${product.harga.toLocaleString("id-ID")}</p>
      <button class="buy-btn" onclick="prosesTambahKeKeranjang('${product.nama}', ${product.harga})">Beli</button>
    `;

    card.addEventListener("click", () => {
      card.classList.add("clicked");
      setTimeout(() => card.classList.remove("clicked"), 400);
    });

    menuRow.appendChild(card);
  });
}

renderMenu();

window.prosesTambahKeKeranjang = function (title, price) {
  const existingItem = items.find((item) => item.title === title);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    items.push({ title: title, price: price, quantity: 1 });
  }

  cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  buyCountEl.textContent = cartCount;

  total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  updateCheckoutUI();
};

function updateCheckoutUI() {
  checkoutItems.innerHTML = "";

  if (items.length === 0) {
    checkoutItems.innerHTML =
      '<p style="color: #666; text-align: center; margin-top: 2rem;">Belum ada pesanan</p>';
    totalPrice.textContent = "IDR 0";
    return;
  }

  items.forEach((item) => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";
    div.style.marginBottom = "1rem";
    div.style.paddingBottom = "0.5rem";
    div.style.borderBottom = "1px solid #eee";
    div.style.color = "#000";

    div.innerHTML = `
      <div>
        <span style="font-weight: 600; display:block;">${item.title}</span>
        <small style="color: #555;">${item.quantity}x @ IDR ${item.price.toLocaleString("id-ID")}</small>
      </div>
      <span style="font-weight: 700;">IDR ${(item.price * item.quantity).toLocaleString("id-ID")}</span>
    `;
    checkoutItems.appendChild(div);
  });

  totalPrice.textContent = "IDR " + total.toLocaleString("id-ID");
}

hamburger.onclick = (e) => {
  e.preventDefault();
  navbarNav.classList.toggle("active");
};

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  checkoutModal.classList.toggle("active");
});

closeCartBtn.addEventListener("click", () => {
  checkoutModal.classList.remove("active");
});

document.addEventListener("click", (e) => {
  if (!cartIcon.contains(e.target) && !checkoutModal.contains(e.target)) {
    checkoutModal.classList.remove("remove");
    checkoutModal.classList.remove("active");
  }
});

let touchStartX = 0;
let touchEndX = 0;

checkoutModal.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);

checkoutModal.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchEndX - touchStartX > 50) {
      checkoutModal.classList.remove("active");
    }
  },
  { passive: true },
);

checkoutBtn.addEventListener("click", () => {
  if (items.length === 0) {
    alert("Keranjang Anda kosong!");
    return;
  }
  checkoutModal.classList.remove("active");
  successPopup.style.display = "flex";
});

window.closePopup = function () {
  successPopup.style.display = "none";
  items = [];
  cartCount = 0;
  total = 0;
  buyCountEl.textContent = cartCount;
  updateCheckoutUI();
};

darkToggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");
});

if (video) {
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    video.play();
  });
}

const buyNow = document.getElementById("buyNow");

if (buyNow) {
  buyNow.addEventListener("click", (e) => {
    e.preventDefault();

    buyNow.innerText = "Membuka Menu... ☕";
    buyNow.style.backgroundColor = "#8a653f";

    const targetMenu = document.getElementById("menu");
    if (targetMenu) {
      targetMenu.scrollIntoView({ behavior: "smooth" });
    }

    setTimeout(() => {
      buyNow.innerText = "Beli Sekarang";
      buyNow.style.backgroundColor = "#b6895b";
    }, 1500);
  });
}

// insialisasi data keranjang //
let cart = //#endregion;

// ambil element html yang diperlukan //
const cartcountel = document.querySelector('.car-count');
const cartIcon = document.querySelector('.cart-icon');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutItemsEl = document.getElementById('checkoutItems');
const totalPriceEl = document.getElementById('totalPrice');
const buyButtons = document.querySelectorAll('.buy-btn');
const checkoutBtn = document.querySelector('.checkout-btn');
const successPopup = document.getElementById('successPopup');

// 3. Fungsi Menambahkan Item ke Keranjang
buyButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));

        // Cek apakah produk sudah ada di keranjang
        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: name, price: price, quantity: 1 });
        }

        // Update Tampilan
        updateCart();
    });
});

// 4. Fungsi Update Tampilan Keranjang dan Total Harga
function updateCart() {
    // Update jumlah ikon troli di navbar
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;

    // Jika keranjang kosong
    if (cart.length === 0) {
        checkoutItemsEl.innerHTML = '<p>Belum ada pesanan</p>';
        totalPriceEl.textContent = 'IDR 0';
        return;
    }

    // Render ulang item di dalam modal checkout
    checkoutItemsEl.innerHTML = '';
    let totalHarga = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalHarga += itemTotal;

        const itemRow = document.createElement('div');
        itemRow.style.display = 'flex';
        itemRow.style.justifyContent = 'space-between';
        itemRow.style.marginBottom = '10px';
        itemRow.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>IDR ${itemTotal.toLocaleString('id-ID')}</span>
        `;
        checkoutItemsEl.appendChild(itemRow);
    });

    // Update total harga di modal
    totalPriceEl.textContent = `IDR ${totalHarga.toLocaleString('id-ID')}`;
}

// 5. Fungsi Buka/Tutup Modal Checkout saat Ikon Troli Diklik
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    checkoutModal.classList.toggle('active'); // Pastikan di CSS Anda mengatur display .active menjadi flex/block
});

// Klik di luar modal untuk menutup
window.addEventListener('click', (e) => {
    if (e.target === checkoutModal) {
        checkoutModal.classList.remove('active');
    }
});

// 6. Fungsi Tombol Bayar Sekarang (Checkout)
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang Anda masih kosong!');
        return;
    }
    // Sembunyikan modal checkout dan tampilkan popup sukses
    checkoutModal.classList.remove('active');
    successPopup.style.display = 'flex';
});

// 7. Fungsi Tutup Popup Sukses
function closePopup() {
    successPopup.style.display = 'none';
    cart = []; // Kosongkan keranjang setelah bayar
    updateCart();
}