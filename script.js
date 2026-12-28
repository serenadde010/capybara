const capyPhotos = [
    "capy1.png",
    "capy2.png"
];
let currentCapy = 0;
function changeCapy() {
    currentCapy = (currentCapy + 1)% capyPhotos.length;
    document.getElementById("capyPhoto")
    .src = capyPhotos[currentCapy];
}
const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlock-btn");
const notification = document.getElementById("notification");

const starWindow = document.getElementById("starWindow");
const albumPage = document.querySelector(".album-page");
const correctPassword = "A13N8!R49";

unlockButton.addEventListener("click", function() {
    if (passwordInput.value === correctPassword) {
        notification.textContent = "Welcome! ♡";

       closeWindows();
        document.querySelector(".container").style.display = "none";

        albumPage.style.display = "flex";
    } else {
        notification.textContent = "Not quite... try again!";
    }
});

document.querySelector(".album-page .back-btn")
.addEventListener("click", function() {
    albumPage.style.display = "none";
    document.querySelector(".container").style.display = "flex";
});

function openWindow(windowId) {
    closeWindows();

    document.querySelector(".overlay").style.display = "block";
    document.getElementById(windowId).style.display = "flex";
}

// Fungsi masing-masing tombol
function openAbout() {
    openWindow("aboutWindow");
}

function openLinks() {
    openWindow("linksWindow");
}

function openWork() {
    openWindow("workWindow");
}

function openFaq() {
    openWindow("faqWindow");
}

function openContact() {
    openWindow("contactWindow");
}

function openStar() {
    openWindow("starWindow");
}

// Tutup window saat overlay diklik
document.querySelector(".overlay").addEventListener("click", closeWindows);
function closeWindows() {
    document.querySelectorAll(".window").forEach(win => {
        win.style.display = "none";
    });

    document.querySelector(".overlay").style.display = "none";
}
const capyPhoto = document.getElementById("capyPhoto");
const themeToggle = document.getElementById("themeToggle");

function updateCapy() {
    if (document.body.classList.contains("dark-mode")) {
        currentCapy = 1;
    } else {
        currentCapy = 0;
    }

    capyPhoto.src = capyPhotos[currentCapy];
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    updateCapy();
    updateIcons();
});
const iconThemes = {
    light: {
        theme: "lights.png",
        music: "song1 ss.png",
        about: "abouts.png",
        links: "linkss.png",
        work: "works.png",
        faq: "faqs.png",
        contact: "contacts.png",
        star: "stars.png"
    },
    dark: {
        theme: "light.png",
        music: "song2.png",
        about: "about.png",
        links: "links.png",
        work: "work.png",
        faq: "faq.png",
        contact: "contactd.png",
        star: "stard.png"
    }
};
function updateIcons() {
    const isDark = document.body.classList.contains("dark-mode");
    const icons = isDark ? iconThemes.dark : iconThemes.light;

    document.getElementById("themeIcon").src = icons.theme;
    updateMusicIcon();
    document.getElementById("aboutIcon").src = icons.about;
    document.getElementById("linksIcon").src = icons.links;
    document.getElementById("workIcon").src = icons.work;
    document.getElementById("faqIcon").src = icons.faq;
    document.getElementById("contactIcon").src = icons.contact;
    document.getElementById("starIcon").src = icons.star;
}
// STATUS MUSIK
let isPlaying = false;

// IKON MUSIK
const musicIcons = {
    light: {
        play: "song1 ss.png",
        pause: "song2 s.png"
    },
    dark: {
        play: "song1.png",
        pause: "song2.png"
    }
};

// UPDATE IKON MUSIK
function updateMusicIcon() {
    const isDark = document.body.classList.contains("dark-mode");

    const theme = isDark ? "dark" : "light";
    const status = isPlaying ? "play" : "pause";

    document.getElementById("musicIcon").src =
        musicIcons[theme][status];
}

// KLIK TOMBOL MUSIK
document.getElementById("musicToggle").addEventListener("click", () => {
    isPlaying = !isPlaying;
    updateMusicIcon();
});

const spotifyCover = document.getElementById("spotify-cover");

spotifyCover.addEventListener("click", function () {
    const player = document.createElement("iframe");

    player.src = "https://open.spotify.com/embed/track/5fQBa4wkmq28xpSLOQ202K?utm_source=generator";
    player.width = "100%";
    player.height = "152";
    player.style.border = "0";
    player.style.borderRadius = "12px";
    player.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    player.loading = "lazy";
    player.allowFullscreen = true;

    spotifyCover.replaceWith(player);
});

updateCapy();
updateIcons();