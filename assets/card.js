const video = document.getElementById("cardVideo");
const cardSection = document.getElementById("cardSection");
const finalGift = document.getElementById("finalGift");
const replayButton = document.getElementById("replayButton");
const status = document.getElementById("status");
const unlockForm = document.getElementById("unlockForm");
const unlockStatus = document.getElementById("unlockStatus");

if (video && cardSection && finalGift) {

    // When the artist starts watching their card
    video.addEventListener("play", () => {
        status.textContent =
            "A little something made especially for you ♡";
    });

    // When the video is paused
    video.addEventListener("pause", () => {
        if (!video.ended) {
            status.textContent =
                "Press play to continue your card.";
        }
    });

    // Reveal the personalised artwork
    video.addEventListener("ended", () => {

        cardSection.style.display = "none";

        finalGift.classList.add("visible");
        finalGift.setAttribute("aria-hidden", "false");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Replay the personalised card
    if (replayButton) {
        replayButton.addEventListener("click", () => {

            finalGift.classList.remove("visible");
            finalGift.setAttribute("aria-hidden", "true");

            cardSection.style.display = "";

            video.currentTime = 0;

            video.play().catch(() => {
                status.textContent =
                    "Press play to watch your card again.";
            });

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Temporary message until media assets are uploaded
    const showMediaMessage = () => {
        status.textContent =
            "Your personalised card is being prepared with love ♡";
    };

    video.addEventListener("error", showMediaMessage);

    const videoSource = video.querySelector("source");

    if (videoSource) {
        videoSource.addEventListener(
            "error",
            showMediaMessage
        );
    }
}

// Secure artwork download placeholder
// Cloudflare integration will be added later

if (unlockForm) {
    unlockForm.addEventListener("submit", (event) => {

        event.preventDefault();

        unlockStatus.textContent =
            "Your private artwork download is coming soon ♡";
    });
}
