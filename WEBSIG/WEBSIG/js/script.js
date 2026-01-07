document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================================
    // 1. MOBILE MENU TOGGLE (Fungsionalitas Navigasi)
    // ===================================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            // Menambahkan/menghapus class 'active' untuk menampilkan/menyembunyikan menu
            navLinks.classList.toggle('active');
            // Menambahkan/menghapus class 'active' pada tombol toggle itu sendiri (untuk perubahan ikon)
            mobileMenuToggle.classList.toggle('active');
        });

        // Menutup menu jika salah satu tautan diklik (praktis di mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
    }


    // ===================================================
    // 2. CHART CAROUSEL/SLIDER (Fungsionalitas Grafik) - Diperbarui
    // ===================================================
    
    const paginationContainer = document.querySelector('.chart-pagination');
    const dots = document.querySelectorAll('.chart-pagination span');
    // BARU: Ambil semua elemen gambar di dalam chart-placeholder
    const slides = document.querySelectorAll('.chart-placeholder img'); 
    
    // Pastikan container, dots, dan slides ada, dan jumlah dots sama dengan jumlah slides
    if (paginationContainer && dots.length > 0 && slides.length === dots.length) {
        let currentIndex = 0;
        const totalSlides = dots.length;

        function updateDotsAndSlides(newIndex) {
            // 1. Perbarui DOTS (Titik Navigasi)
            dots.forEach(dot => dot.classList.remove('active'));
            dots[newIndex].classList.add('active');
            
            // 2. Perbarui SLIDES (Gambar Grafik)
            // Hapus kelas 'active-slide' dari semua gambar
            slides.forEach(slide => slide.classList.remove('active-slide'));
            // Tambahkan kelas 'active-slide' ke gambar yang baru
            slides[newIndex].classList.add('active-slide');

            currentIndex = newIndex;
            
            console.log(`Grafik ditampilkan: ${newIndex + 1}`);
        }

        // Fungsionalitas Klik pada Titik Navigasi
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                // Gunakan fungsi yang sudah diperbarui
                updateDotsAndSlides(index);
            });
        });

        // Fungsionalitas Auto-Play (Agar terlihat bergerak secara otomatis)
        const autoSlideInterval = 5000; // Geser setiap 5 detik
        
        setInterval(() => {
            // Hitung indeks berikutnya (looping)
            let nextIndex = (currentIndex + 1) % totalSlides; 
            updateDotsAndSlides(nextIndex);
        }, autoSlideInterval);

        // Inisialisasi awal (memastikan titik dan gambar pertama aktif saat dimuat)
        updateDotsAndSlides(0); 
    }
});