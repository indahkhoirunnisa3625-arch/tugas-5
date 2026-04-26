document.addEventListener('DOMContentLoaded', function() {
    // 1. INISIALISASI LIBRARY
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }

    // 2. ANIMASI GSAP (Hero Section)
    if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline();

        tl.from("#hero-title", { 
            x: -100, opacity: 0, duration: 1, ease: "power4.out" 
        })
        .from("#hero-desc", { 
            x: -50, opacity: 0, duration: 0.8 
        }, "-=0.6")
        .from("#hero-btn", { 
            scale: 0, opacity: 0, duration: 0.5, ease: "back.out(1.7)" 
        }, "-=0.4");

        gsap.from("#food-plate", { 
            x: 200, rotate: 90, opacity: 0, duration: 1.5, ease: "expo.out" 
        });

        gsap.to(".leaf", {
            y: 20, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.5
        });
        
        const plate = document.querySelector("#food-plate");
        if(plate) {
            plate.addEventListener("mouseenter", () => {
                gsap.to(plate, { rotate: 15, scale: 1.05, duration: 0.5 });
            });
            plate.addEventListener("mouseleave", () => {
                gsap.to(plate, { rotate: 0, scale: 1, duration: 0.5 });
            });
        }
    }

    // 3. SCROLL OBSERVER (About Section)
    const aboutSec = document.querySelector('#about-section');
    if (aboutSec) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && typeof gsap !== 'undefined') {
                    gsap.from("#about-title", { opacity: 0, y: 50, duration: 1 });
                    gsap.from("#about-text", { opacity: 0, y: 30, duration: 1, delay: 0.3 });
                    gsap.from("#about-img-container", { 
                        opacity: 0, x: 100, rotate: 5, duration: 1.2, ease: "power2.out" 
                    });
                    gsap.from("#about-btn", { opacity: 0, scale: 0.8, duration: 0.5, delay: 0.6 });
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        aboutObserver.observe(aboutSec);
    }

    // 4. LOGIKA TOMBOL PESANAN & TOAST
    const toastContainer = document.getElementById('toast-container');
    
    // Gunakan Event Delegation agar klik selalu terdeteksi meski ada animasi
    document.addEventListener('click', function(e) {
        // Cek jika yang diklik adalah tombol atau elemen di dalam tombol
        const btn = e.target.closest('.order-btn');
        
        if (btn) {
            const card = btn.closest('.food-card');
            const foodName = card ? card.querySelector('h3').innerText : "Menu";

            // Efek Klik
            btn.classList.add('btn-clicked');
            
            setTimeout(() => {
                btn.classList.remove('btn-clicked');
                btn.classList.add('btn-success');
                btn.innerHTML = "TERPILIH ✓";

                // Munculkan Toast
                if (toastContainer) {
                    showToast(foodName);
                }
            }, 150);
        }
    });

    function showToast(name) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <span style="font-size: 1.2rem;">🥗</span>
            <span>${name} berhasil ditambah!</span>
        `;

        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
});



// Bagian Floating Leaves di JS kamu sudah menangani ini:
gsap.to(".leaf", {
    y: 20,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.5 // Daun bergerak bergantian
});



function showToast(name) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Buat elemen toast baru
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span style="font-size: 1.2rem;">🥗</span>
        <span>${name} ditambahkan!</span>
    `;

    // Masukkan ke container
    container.appendChild(toast);

    // Animasi keluar dan hapus elemen setelah 3 detik
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        toast.style.transition = 'all 0.5s ease';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}