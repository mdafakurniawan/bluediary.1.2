const judul = document.getElementById("judul");
const isi = document.getElementById("isi");
const tombol = document.getElementById("simpan");
const listCerita = document.getElementById("listCerita");

// Ambil data dari Local Storage
let cerita = JSON.parse(localStorage.getItem("blueDiary")) || [];

// Tampilkan saat aplikasi dibuka
tampilkanCerita();

tombol.addEventListener("click", () => {

    if (judul.value.trim() === "" || isi.value.trim() === "") {
        alert("Isi judul dan cerita terlebih dahulu!");
        return;
    }

    const sekarang = new Date();

    const data = {
        judul: judul.value,
        kategori: kategoriDipilih,
        isi: isi.value,
        tanggal: sekarang.toLocaleString("id-ID")
    };

    cerita.unshift(data);

    localStorage.setItem("blueDiary", JSON.stringify(cerita));

    judul.value = "";
    isi.value = "";

    tampilkanCerita();
});

function tampilkanCerita() {

    if (cerita.length === 0) {
        listCerita.innerHTML =
        `<p class="kosong">Belum ada cerita.</p>`;
        return;
    }

    listCerita.innerHTML = "";

    cerita.forEach((item, index) => {

    listCerita.innerHTML += `
    <div class="card">

        <h3>${item.judul}</h3>

        <p style="color:#1976d2;font-weight:bold;">
            ${item.kategori}
        </p>

        <p class="tanggal">
            ${item.tanggal}
        </p>

        <p class="isi">
    ${item.isi}
</p>

<div class="aksi">

<button onclick="hapusCerita(${index})">
🗑️ Hapus
</button>

</div>

    </div>
    `;

});

}
 const kategori = document.querySelectorAll(".kategori");

let kategoriDipilih = "📚 Kehidupan";

kategori.forEach(btn => {

    btn.addEventListener("click", () => {

        kategori.forEach(b => b.classList.remove("aktif"));

        btn.classList.add("aktif");

        kategoriDipilih = btn.textContent;

    });

});
 function hapusCerita(index){

if(confirm("Yakin ingin menghapus cerita ini?")){

cerita.splice(index,1);

localStorage.setItem("blueDiary",JSON.stringify(cerita));

tampilkanCerita();

}

}