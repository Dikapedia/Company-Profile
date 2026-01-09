const menu = document.querySelector(".menu")


const btnFilter = document.querySelectorAll(".produk-box ul li");
const imgItem = document.querySelectorAll(".produk-item");

btnFilter.forEach((btn) => {
    btn.onclick = () => {

        // hilangkan active pada semua tombol
        btnFilter.forEach(b => b.classList.remove("active"));

        // tambahkan active pada tombol yang diklik
        btn.classList.add("active");

        const btnText = btn.textContent.toLowerCase();  // all product, new, second

        imgItem.forEach(item => {
            const filter = item.getAttribute("data-filter");

            // sembunyikan semua item terlebih dahulu
            item.style.display = "none";

            // tampilkan jika tombol 'All Product'
            if (btnText === "all product") {
                item.style.display = "block";
            }
            // tampilkan jika data-filter == tombol
            else if (filter === btnText) {
                item.style.display = "block";
            }
        });
    };
});

// Greeting otomatis sesuai waktu
document.addEventListener("DOMContentLoaded", () => {
    const greetingText = document.getElementById("greeting");
    if (!greetingText) return;

    const hour = new Date().getHours();
    let greeting = "";

    if (hour >= 5 && hour <= 11) {
        greeting = "Haii! Selamat Pagi";
    } else if (hour >= 12 && hour <= 14) {
        greeting = "Haii! Selamat Siang";
    } else if (hour >= 15 && hour <= 17) {
        greeting = "Haii! Selamat Sore";
    } else {
        greeting = "Haii! Selamat Malam";
    }

    greetingText.textContent = greeting;
});
