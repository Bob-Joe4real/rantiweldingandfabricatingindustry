// =======================
// DARK MODE
// =======================

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.innerHTML = "☀";
    } else {
        themeBtn.innerHTML = "🌙";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeBtn.innerHTML = "☀";
            localStorage.setItem("theme", "dark");
        } else {
            themeBtn.innerHTML = "🌙";
            localStorage.setItem("theme", "light");
        }
    });
}

// =======================
// LIGHTBOX
// =======================

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

if (lightbox && lightboxImg) {
    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.classList.add("active");
            lightboxImg.src = img.src;
        });
    });

    lightbox.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
}

// =======================
// UPLOAD SYSTEM
// =======================

const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

let savedFiles = [];

try {
    const stored = localStorage.getItem("projects");
    if (stored) savedFiles = JSON.parse(stored);
} catch (e) {
    savedFiles = [];
}

if (fileInput && preview) {
    displayFiles();

    fileInput.addEventListener("change", (e) => {
        const files = e.target.files;

        for (let file of files) {
            const reader = new FileReader();

            reader.onload = function (event) {
                savedFiles.push({
                    type: file.type,
                    data: event.target.result
                });

                localStorage.setItem("projects", JSON.stringify(savedFiles));
                displayFiles();
            };

            reader.readAsDataURL(file);
        }
    });
}

// =======================
// DISPLAY FILES
// =======================

function displayFiles() {
    if (!preview) return;

    preview.innerHTML = "";

    savedFiles.forEach(item => {
        if (item.type.startsWith("image")) {
            const img = document.createElement("img");
            img.src = item.data;
            preview.appendChild(img);
        }

        if (item.type.startsWith("video")) {
            const video = document.createElement("video");
            video.src = item.data;
            video.controls = true;
            preview.appendChild(video);
        }
    });
}

// =======================
// SCROLL ANIMATION
// =======================

const animatedBoxes = document.querySelectorAll(
    ".service-box, .stats div, .gallery img"
);

window.addEventListener("scroll", () => {
    animatedBoxes.forEach(box => {
        const top = box.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
            box.style.transition = "0.6s ease";
        }
    });
});

// =======================
// BACK TO TOP
// =======================

const topBtn = document.querySelector(".top");

if (topBtn) {
    topBtn.style.display = "none";

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "flex";
        } else {
            topBtn.style.display = "none";
        }
    });
}

// =======================
// SMOOTH PAGE LOAD
// =======================

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});