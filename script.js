// Memastikan semua script berjalan setelah halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    
    // Menambahkan efek klik suara kecil (opsional) atau log sederhana
    const links = document.querySelectorAll('.link-item');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            console.log("Membuka link: " + this.querySelector('span').innerText);
            // Anda bisa menambahkan animasi klik di sini jika mau
        });
    });

    // Anda bisa menambahkan interaksi JS lain di sini jika diperlukan,
    // seperti memuat feed instgram, dll. Untuk saat ini, CSS sudah cukup.
});