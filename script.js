// login
function login() {
  const user = document.getElementById("username").value.toLowerCase();
  const pass = document.getElementById("password").value.toLowerCase();

  feather.replace();

  if (user === "sidiqah123" && pass === "ama12345") {
    ModernAlert.show({
      type: "success",
      title: "Login berhasil",
      message: "Diarah ke halaman utama...",
    });

    // Simpan data Login
    localStorage.setItem("loggedIn", "true");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 5000);
  } else if (user === "" && pass === "") {
    ModernAlert.show({
      type: "info",
      title: "Input tidak valid",
      message: "Username & Password tidak boleh kosong",
    });
  } else if (user.length <= 8 && pass.length <= 8) {
    ModernAlert.show({
      type: "info",
      title: "Input tidak valid",
      message: "Username & Password harus 8 karakter",
    });
  } else {
    ModernAlert.show({
      type: "error",
      title: "Login gagal",
      message: "Username & Password salah",
    });
  }
}

// Fungsi Logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// Form Pemesanan
document.getElementById("formPemesanan").addEventListener("submit", (e) => {
  e.preventDefault();

  feather.replace();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const noWa = document.getElementById("whatsapp").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const bayar = document.getElementById("bayar").value;

  if (
    nama.length <= 0 ||
    email.length <= 0 ||
    noWa.length <= 0 ||
    alamat.length <= 0 ||
    pesan.length <= 0 ||
    bayar.length <= 0
  ) {
    ModernAlert.show({
      type: "info",
      title: "Oops...",
      message: "Harap isi semua kolom sebelum mengirim!",
    });
  } else {
    ModernAlert.show({
      type: "success",
      title: "Berhasil",
      message: "Terimakasih, " + nama + ". Telah memesan di Sidiqah Bakery",
    });

    const params = new URLSearchParams({
      nama: nama,
      email: email,
      noWa: noWa,
      alamat: alamat,
      bayar: bayar,
      pesan: pesan,
    });

    sessionStorage.setItem("beriAkses", "true");
    setTimeout(() => {
      window.location.href = "berhasil.html?" + params.toString();
    }, 5000);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease",
      once: true,
    });
  }

  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
    const navLinksItems = document.querySelectorAll(".nav-links a");
    navLinksItems.forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }

  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        header.style.backgroundColor = "rgba(245, 235, 224, 0.95)";
        header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      } else {
        header.style.backgroundColor = "rgba(245, 235, 224, 0.9)";
        header.style.boxShadow = "none";
      }
    });
  }
  const currentLocation = location.pathname;
  const navItems = document.querySelectorAll(".nav-links a");

  navItems.forEach((item) => {
    const href = item.getAttribute("href");
    if (currentLocation.includes(href) && href !== "/") {
      item.classList.add("active");
    } else if (currentLocation === "/" && href === "index.html") {
      item.classList.add("active");
    }
  });
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const whatsapp = document.getElementById("whatsapp").value;
      const product = document.getElementById("product").value;
      const quantity = document.getElementById("quantity").value;
      const notes = document.getElementById("notes").value;
      let message = `Halo, saya ingin memesan:\n`;
      message += `- Produk: ${product}\n`;
      message += `- Jumlah: ${quantity}\n`;
      message += `- Nama: ${name}\n`;
      message += `- WhatsApp: ${whatsapp}\n`;
      if (notes) {
        message += `- Catatan: ${notes}\n`;
      }

      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/6285798307943?text=${encodedMessage}`;
      window.open(whatsappURL, "_blank");
    });
  }

  const orderButtons = document.querySelectorAll(".order-btn");
  orderButtons.forEach((button) => {
    button.addEventListener("click", function () {
      window.location.href = "index.html#contact";
    });
  });
});
