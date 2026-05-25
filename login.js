document.getElementById('loginForm')
addEventListener('submit', function (event) {

    event.preventDefault();  // Mencegah halaman refresh 

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // contoh validasi
    if (user === "admin" && pass === "12345") {
        alert('Login Berhasil');

        // Alihkan ke halaman lain:
        window.location.href=("user.html");
    } else {
        alert('Username & Password salah')
    }
});