(() => {

    const music = document.getElementById("backgroundMusic");
    const video = document.getElementById("cardVideo");
    const musicToggle = document.getElementById("musicToggle");

    if (!music) return;

    // Background music settings
    music.volume = 0.25;
    music.loop = true;

    let musicEnabled = true;

    // Update the music button
    function updateMusicButton() {

        if (!musicToggle) return;

        musicToggle.textContent = music.paused
            ? "♫ Play background music"
            : "♫ Pause background music";

        musicToggle.setAttribute(
            "aria-pressed",
            String(!music.paused)
        );
    }

    // Start background music
    function playMusic() {

        if (!musicEnabled) return;

        music.play().catch(() => {
            updateMusicButton();
        });
    }

    // Pause background music
    function pauseMusic() {
        music.pause();
        updateMusicButton();
    }

    // Manual music controls
    if (musicToggle) {

        musicToggle.addEventListener("click", () => {

            if (music.paused) {

                musicEnabled = true;
                playMusic();

            } else {

                musicEnabled = false;
                pauseMusic();

            }
        });
    }

    // Synchronise music with the personalised card
    if (video) {

        video.addEventListener("play", () => {
            playMusic();
        });

        video.addEventListener("pause", () => {
            pauseMusic();
        });

        video.addEventListener("ended", () => {
            pauseMusic();
            music.currentTime = 0;
        });

        video.addEventListener("error", () => {
            pauseMusic();
        });
    }

    // Keep the music button accurate
    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    // Stop music when leaving the page
    window.addEventListener("pagehide", () => {
        pauseMusic();
    });

    updateMusicButton();

})();
