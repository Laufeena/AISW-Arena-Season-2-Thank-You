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

// Secure Cloudflare artwork downloads

const DOWNLOAD_ENDPOINT =
    "https://aisw-arena-season-2-downloads.a-s-jacobs.workers.dev/api/download";

const unlockButton = document.getElementById("unlockButton");
const accessCodeInput = document.getElementById("accessCode");

if (unlockForm && unlockButton && accessCodeInput && unlockStatus) {

    unlockButton.disabled = false;

    unlockForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const artist = document.body.dataset.artist;
        const accessCode = accessCodeInput.value;

        if (!accessCode) {
            unlockStatus.textContent =
                "Please enter your access code.";
            return;
        }

        unlockButton.disabled = true;

        unlockButton.textContent =
            "♡ Unlocking your artwork...";

        unlockStatus.textContent =
            "Checking your private access code...";

        try {

            const response = await fetch(DOWNLOAD_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    artist,
                    accessCode
                }),
                cache: "no-store"
            });

            if (response.status === 401) {
                throw new Error(
                    "Incorrect access code. Please try again."
                );
            }

            if (response.status === 403) {
                throw new Error(
                    "Access denied. Please use the official website."
                );
            }

            if (response.status === 429) {
                throw new Error(
                    "Too many attempts. Please wait a minute."
                );
            }

            if (response.status === 404) {
                throw new Error(
                    "Your artwork is not available yet."
                );
            }

            if (!response.ok) {
                throw new Error(
                    "Unable to download your artwork. Please try again later."
                );
            }

            const contentType =
                response.headers.get("Content-Type") || "";

            if (!contentType.startsWith("image/png")) {
                throw new Error(
                    "The artwork file could not be verified."
                );
            }

            const artwork = await response.blob();

            const downloadUrl =
                URL.createObjectURL(artwork);

            const downloadLink =
                document.createElement("a");

            downloadLink.href = downloadUrl;

            downloadLink.download =
                `${artist}-Artwork.png`;

            document.body.appendChild(downloadLink);

            downloadLink.click();
            downloadLink.remove();

            setTimeout(() => {
                URL.revokeObjectURL(downloadUrl);
            }, 60000);

            accessCodeInput.value = "";

            unlockStatus.textContent =
                "♡ Your artwork is ready! Thank you for being part of our journey.";

        } catch (error) {

            unlockStatus.textContent = error.message;

        } finally {

            unlockButton.disabled = false;

            unlockButton.textContent =
                "♡ Unlock & Download Artwork";

        }

    });
}
