const artistName = document.body.dataset.artistName;
const artistFolder = document.body.dataset.artist;

document.title = `For ${artistName} | AISW Arena Season 2`;

document.body.innerHTML = `
    <main>

        <audio id="backgroundMusic" preload="none" loop>
            <source
                src="../../assets/backgroundMusic.mp3"
                type="audio/mpeg"
            >
        </audio>

        <section id="cardSection"
                 aria-label="Animated thank-you card">

            <p class="eyebrow">
                A card from the heart
            </p>

            <h1>For ${artistName} ✧</h1>

            <p class="subtitle">
                A small thank-you, made with love.
                Watch until the end to reveal a special
                piece of artwork you can keep.
            </p>

            <div class="stage">

                <video
                    id="cardVideo"
                    controls
                    playsinline
                    preload="metadata"
                    poster="cover_preview.jpg"
                >
                    <source
                        src="Thank_You_Animation.mp4"
                        type="video/mp4"
                    >
                    Your browser does not support
                    HTML5 video.
                </video>

            </div>

            <p class="hint" id="status" role="status">
                Press play to open your card.
                Turn your sound on for the little surprise!
            </p>

        </section>

        <section
            id="finalGift"
            aria-label="Your artwork gift"
            aria-hidden="true"
        >

            <img
                class="artwork"
                src="Artwork_Preview.png"
                alt="Personalised artwork for ${artistName}"
            >

            <h2 class="gift-caption">
                This is for You! ♡
            </h2>

            <div class="secure-gift">

                <h3>♡ Your private keepsake ♡</h3>

                <p>
                    This artwork was made especially
                    for you. Enter your access code
                    to download your original
                    full-resolution artwork.
                </p>

                <form id="unlockForm">

                    <input
                        type="password"
                        id="accessCode"
                        name="accessCode"
                        placeholder="Enter your access code"
                        aria-label="Access code"
                        autocomplete="off"
                        required
                    >

                    <button
                        id="unlockButton"
                        class="download"
                        type="submit"
                        disabled
                    >
                        ♡ Unlock &amp; Download Artwork
                    </button>

                </form>

                <p
                    id="unlockStatus"
                    role="status"
                    aria-live="polite"
                ></p>

                <p class="copyright">
                    A personal gift for ${artistName}.<br>
                    With love, Azuhre &amp; Laufeena.<br>
                    All rights reserved by the original artist.
                </p>

            </div>

            <button
                id="replayButton"
                class="replay"
                type="button"
            >
                ↻ Watch the card again
            </button>

        </section>

        <button
            id="musicToggle"
            class="replay"
            type="button"
            aria-pressed="false"
        >
            ♫ Play background music
        </button>

        <a
            href="../../index.html"
            class="replay"
            style="width: fit-content; text-decoration: none;"
        >
            ← Back to all artists
        </a>

    </main>
`;
