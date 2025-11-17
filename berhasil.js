// Info pemesanan
const infoNama = document.getElementById("info-nama");
const infoEmail = document.getElementById("info-email");
const infoWa = document.getElementById("info-wa");
const infoAlamat = document.getElementById("info-alamat");
const metode = document.getElementById("info-metode");
const pesanan = document.getElementById("info-pesanan");

const params = new URLSearchParams(window.location.search);
const nama = params.get("nama");
const email = params.get("email");
const noWa = params.get("noWa");
const alamat = params.get("alamat");
const bayar = params.get("bayar");
const pesan = params.get("pesan");

infoNama.textContent = nama;
infoEmail.textContent = email;
infoWa.textContent = noWa;
infoAlamat.textContent = alamat;
metode.textContent = bayar.toUpperCase();
pesanan.textContent = pesan;

const btnMenu = document.getElementById("btn-menu");
btnMenu.addEventListener("click", () => {
  sessionStorage.clear();
});