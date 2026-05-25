function hitungBMI() {
    const tinggiCm = parseFloat(document.getElementById('tinggi').value);
    const berat = parseFloat(document.getElementById('berat').value);

    if (!tinggiCm || !berat) {
        alert("Mohon isi semua data!");
        return;
    }

    // Rumus BMI: berat (kg) / (tinggi (m) * tinggi (m))
    const tinggiM = tinggiCm / 100;
    const bmi = (berat / (tinggiM * tinggiM)).toFixed(1);

    // Logika Kategori
    let kategori = "";
    if (bmi < 18.5) {
        kategori = "Kurus";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        kategori = "Normal";
    } else if (bmi >= 25 && bmi <= 29.9) {
        kategori = "Overweight";
    } else {
        kategori = "Obesitas";
    }

    // Simpan ke object
    const dataBaru = {
        tinggi: tinggiCm + " cm",
        berat: berat + " kg",
        bmi: bmi,
        kategori: kategori
    };

    // Ambil data lama dari localStorage, tambahkan data baru, simpan kembali
    let riwayat = JSON.parse(localStorage.getItem('riwayatBMI')) || [];
    riwayat.push(dataBaru);
    localStorage.setItem('riwayatBMI', JSON.stringify(riwayat));

    // Update tampilan tabel
    tampilkanRiwayat();

    alert("hitung BMI Berhasil");
}

// 1. Fungsi untuk menyimpan data ke localStorage
function simpanRiwayat(tinggi, berat, bmi, kategori) {
    // Ambil data lama atau buat array baru jika kosong
    let riwayat = JSON.parse(localStorage.getItem('bmiHistory')) || [];
    
    // Tambah data baru
    riwayat.push({ tinggi, berat, bmi, kategori });
    
    // Simpan kembali ke localStorage
    localStorage.setItem('bmiHistory', JSON.stringify(riwayat));
    
    // Refresh tabel
    tampilkanRiwayat();
    alert("hitung BMI Berhasil");
}


function tampilRiwayat(){

    let data =
    JSON.parse(localStorage.getItem("riwayat")) || [];

    let tabel =
    document.getElementById("isiRiwayat");

    tabel.innerHTML = "";

    data.forEach((data,index)=>{

        tabel.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${data.tinggi}</td>

            <td>${data.berat}</td>

            <td>${data.bmi}</td>

            <td>${data.kategori}</td>

        </tr>

        `;

    });

}

tampilRiwayat();
