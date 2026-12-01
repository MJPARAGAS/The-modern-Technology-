
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. HAMBURGER MENU
    // =================================

    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.getElementById("overlay");

    function openMenu() {
        sideMenu.classList.add("active");
        overlay.classList.add("active");
        menuBtn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        sideMenu.classList.remove("active");
        overlay.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    }

    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);

    // Close menu after selecting a link
    document.querySelectorAll(".side-menu a").forEach(function(link) {
        link.addEventListener("click", closeMenu);
    });

    // Close menu using Escape key
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });


    // =================================
    // 2. CHRISTMAS MUSIC PLAYER
    // =================================

    const music = document.getElementById("christmasMusic");
    const musicBtn = document.getElementById("musicBtn");
    const musicStatus = document.getElementById("musicStatus");

    musicBtn.addEventListener("click", async function() {

        if (music.paused) {

            try {

                await music.play();

                musicBtn.textContent = "⏸ Pause Music";

                musicStatus.textContent =
                    "Christmas music is playing! 🎵";

            } catch (error) {

                musicStatus.textContent =
                    "Music error: Check your caroling.mp3 file.";

            }

        } else {

            music.pause();

            musicBtn.textContent = "▶ Play Music";

            musicStatus.textContent =
                "Music is currently paused.";

        }

    });

    // Reset when music finishes
    music.addEventListener("ended", function() {

        musicBtn.textContent = "▶ Play Music";

        musicStatus.textContent =
            "Music is currently paused.";

    });

    // Handle missing music file
    music.addEventListener("error", function() {

        musicStatus.textContent =
            "Unable to load music. Check assets/caroling.mp3.";

    });


    // =================================
    // 3. GCASH QR IMAGE CHECK..
    // =================================

    const qrImage = document.getElementById("gcashQR");
    const qrError = document.getElementById("qrError");

    qrImage.addEventListener("load", function() {

        qrImage.style.display = "block";
        qrError.hidden = true;

    });

    qrImage.addEventListener("error", function() {

        qrImage.style.display = "none";
        qrError.hidden = false;

    });


    // =================================
    // 4. CHRISTMAS SNOW ANIMATION
    // =================================

    const snow = document.getElementById("snow");

    for (let i = 0; i < 40; i++) {

        const flake = document.createElement("span");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left =
            Math.random() * 100 + "%";

        flake.style.fontSize =
            (10 + Math.random() * 15) + "px";

        flake.style.animationDuration =
            (6 + Math.random() * 9) + "s";

        flake.style.animationDelay =
            (Math.random() * 10) + "s";

        snow.appendChild(flake);

    }


    // =================================
    // 5. WEBSITE READY
    // =================================

    console.log("Online Christmas Caroling Website is ready!");

});
