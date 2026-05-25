function hitungBMI(beratKg, tinggiCm) {
    // Mengubah tinggi dari cm ke meter
    const tinggiM = tinggiCm / 100;
    
    // Menghitung BMI
    const bmi = beratKg / (tinggiM * tinggiM);
    
    // Menentukan kategori berdasarkan tabel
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
      alert('Hitung BMI Berhasil');

      // Alihkan ke halaman lain:
        window.location.href=("riwayat.html");
       }

    return {
        nilaiBMI: bmi.toFixed(1),
        kategori: kategori
    };
