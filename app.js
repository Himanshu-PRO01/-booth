/* ==========================================
   SNAPCUTE PHOTO BOOTH
========================================== */


/* ==========================================
   DOM ELEMENTS
========================================== */

const welcomeModal = document.getElementById("welcomeModal");
const startButton = document.getElementById("startButton");

const app = document.getElementById("app");

const video = document.getElementById("video");
const canvas = document.getElementById("photoCanvas");

const captureButton = document.getElementById("captureButton");
const cameraSwitch = document.getElementById("cameraSwitch");
const timerButton = document.getElementById("timerButton");

const countdown = document.getElementById("countdown");
const flash = document.getElementById("flash");

const polaroid = document.getElementById("polaroid");

const gallery = document.getElementById("gallery");

const captionInput = document.getElementById("captionInput");
const captionControl = document.getElementById("captionControl");

const timestampToggle = document.getElementById("timestampToggle");
const timestampPreview = document.getElementById("timestampPreview");

const stickerLayer = document.getElementById("stickerLayer");

const downloadButton = document.getElementById("downloadButton");
const clearButton = document.getElementById("clearButton");


/* ==========================================
   CAMERA VARIABLES
========================================== */

let stream = null;

let facingMode = "user";

let timerSeconds = 3;

let currentFilter = "none";

let currentFrame = "white";

let photos = [];


/* ==========================================
   START APP
========================================== */

startButton.addEventListener("click", async () => {

    welcomeModal.classList.add("hide");

    app.classList.remove("hidden");

    await startCamera();

});


/* ==========================================
   CAMERA
========================================== */

async function startCamera() {

    // Stop previous stream if one exists

    if (stream) {

        stream.getTracks().forEach(track => {
            track.stop();
        });

    }


    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: facingMode,

                width: {
                    ideal: 1920
                },

                height: {
                    ideal: 1080
                }
            },

            audio: false
        });

        video.srcObject = stream;

    } catch (error) {

        console.error(error);

        alert(
            "Camera permission was not granted. Please allow camera access and try again."
        );

    }

}


/* ==========================================
   SWITCH CAMERA
========================================== */

cameraSwitch.addEventListener("click", async () => {

    facingMode =
        facingMode === "user"
            ? "environment"
            : "user";

    await startCamera();

});


/* ==========================================
   TIMER
========================================== */

timerButton.addEventListener("click", () => {

    if (timerSeconds === 3) {

        timerSeconds = 5;

    } else {

        timerSeconds = 3;

    }

    timerButton.textContent = `⏱️ ${timerSeconds}s`;

});


/* ==========================================
   CAPTURE BUTTON
========================================== */

captureButton.addEventListener("click", async () => {

    await takePhoto();

});


/* ==========================================
   TAKE PHOTO
========================================== */

async function takePhoto() {

    await runCountdown();

    triggerFlash();

    captureImage();

}


/* ==========================================
   COUNTDOWN
========================================== */

function runCountdown() {

    return new Promise(resolve => {

        let number = timerSeconds;

        countdown.classList.remove("hidden");

        countdown.textContent = number;


        const interval = setInterval(() => {

            number--;

            if (number <= 0) {

                clearInterval(interval);

                countdown.classList.add("hidden");

                resolve();

            } else {

                countdown.textContent = number;

            }

        }, 1000);

    });

}


/* ==========================================
   FLASH
========================================== */

function triggerFlash() {

    flash.classList.remove("flash-active");

    // Force browser to restart animation

    void flash.offsetWidth;

    flash.classList.add("flash-active");

}


/* ==========================================
   CAPTURE IMAGE
========================================== */

function captureImage() {

    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;

    if (!videoWidth || !videoHeight) {

        alert("Camera is not ready yet.");

        return;

    }


    canvas.width = videoWidth;
    canvas.height = videoHeight;

    const ctx = canvas.getContext("2d");


    /* --------------------------------------
       Mirror front camera
    -------------------------------------- */

    if (facingMode === "user") {

        ctx.translate(videoWidth, 0);

        ctx.scale(-1, 1);

    }


    /* --------------------------------------
       Apply filter
    -------------------------------------- */

    switch (currentFilter) {

        case "vintage":

            ctx.filter =
                "sepia(0.35) contrast(0.9) saturate(0.85) brightness(1.05)";

            break;


        case "bw":

            ctx.filter =
                "grayscale(1) contrast(1.1)";

            break;


        case "cyber":

            ctx.filter =
                "saturate(1.6) hue-rotate(-15deg) contrast(1.05)";

            break;


        default:

            ctx.filter = "none";

    }


    ctx.drawImage(
        video,
        0,
        0,
        videoWidth,
        videoHeight
    );


    /* --------------------------------------
       Show captured photo
    -------------------------------------- */

    video.style.display = "none";

    canvas.style.display = "block";

}


/* ==========================================
   FILTER BUTTONS
========================================== */

document.querySelectorAll(".filter-option")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter-option")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            currentFilter =
                button.dataset.filter;


            applyPreviewFilter();

        });

    });


/* ==========================================
   PREVIEW FILTER
========================================== */

function applyPreviewFilter() {

    video.classList.remove(
        "filter-vintage",
        "filter-bw",
        "filter-cyber"
    );

    canvas.classList.remove(
        "filter-vintage",
        "filter-bw",
        "filter-cyber"
    );


    if (currentFilter === "vintage") {

        video.classList.add("filter-vintage");

    }

    if (currentFilter === "bw") {

        video.classList.add("filter-bw");

    }

    if (currentFilter === "cyber") {

        video.classList.add("filter-cyber");

    }

}


/* ==========================================
   FRAME BUTTONS
========================================== */

document.querySelectorAll(".frame-option")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".frame-option")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            currentFrame =
                button.dataset.frame;


            applyFrame();

        });

    });


/* ==========================================
   APPLY FRAME
========================================== */

function applyFrame() {

    polaroid.classList.remove(
        "frame-white",
        "frame-pink",
        "frame-lavender",
        "frame-checker",
        "frame-dots"
    );


    polaroid.classList.add(
        `frame-${currentFrame}`
    );

}


/* ==========================================
   TABS
========================================== */

document.querySelectorAll(".tab-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const target = button.dataset.tab;


            document
                .querySelectorAll(".tab-button")
                .forEach(btn =>
                    btn.classList.remove("active")
                );


            document
                .querySelectorAll(".tab-content")
                .forEach(content =>
                    content.classList.remove("active")
                );


            button.classList.add("active");

            document
                .getElementById(target)
                .classList.add("active");

        });

    });


/* ==========================================
   CAPTION
========================================== */

captionControl.addEventListener("input", () => {

    captionInput.value =
        captionControl.value;

});


captionInput.addEventListener("input", () => {

    captionControl.value =
        captionInput.value;

});


/* ==========================================
   TIMESTAMP
========================================== */

timestampToggle.addEventListener("change", () => {

    timestampPreview.classList.toggle(
        "hidden",
        !timestampToggle.checked
    );

});


/* ==========================================
   DATE
========================================== */

function getDateStamp() {

    const now = new Date();

    const month =
        String(now.getMonth() + 1).padStart(2, "0");

    const day =
        String(now.getDate()).padStart(2, "0");

    const year =
        String(now.getFullYear()).slice(-2);


    return `${month}.${day}.${year}`;

}


/* ==========================================
   STICKERS
========================================== */

document.querySelectorAll(".sticker-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            createSticker(
                button.dataset.sticker
            );

        });

    });


/* ==========================================
   CREATE STICKER
========================================== */

function createSticker(symbol) {

    const sticker =
        document.createElement("div");


    sticker.className = "sticker";

    sticker.textContent = symbol;


    // Random starting position

    const x =
        Math.random() * 60 + 15;

    const y =
        Math.random() * 60 + 15;


    sticker.style.left = `${x}%`;

    sticker.style.top = `${y}%`;


    sticker.dataset.rotation = "0";

    sticker.dataset.scale = "1";


    stickerLayer.appendChild(sticker);


    makeStickerInteractive(sticker);

}


/* ==========================================
   DRAG + SCALE + ROTATE STICKERS
========================================== */

function makeStickerInteractive(sticker) {

    let dragging = false;

    let startX = 0;
    let startY = 0;

    let initialLeft = 0;
    let initialTop = 0;


    sticker.addEventListener("pointerdown", event => {

        event.preventDefault();

        dragging = true;

        sticker.setPointerCapture(event.pointerId);

        startX = event.clientX;
        startY = event.clientY;


        const rect =
            stickerLayer.getBoundingClientRect();

        const stickerRect =
            sticker.getBoundingClientRect();


        initialLeft =
            stickerRect.left - rect.left;

        initialTop =
            stickerRect.top - rect.top;


        sticker.classList.add("selected");

    });


    sticker.addEventListener("pointermove", event => {

        if (!dragging) return;


        const rect =
            stickerLayer.getBoundingClientRect();


        const newLeft =
            initialLeft +
            (event.clientX - startX);

        const newTop =
            initialTop +
            (event.clientY - startY);


        sticker.style.left =
            `${(newLeft / rect.width) * 100}%`;

        sticker.style.top =
            `${(newTop / rect.height) * 100}%`;

    });


    sticker.addEventListener("pointerup", event => {

        dragging = false;

        sticker.releasePointerCapture(
            event.pointerId
        );

    });


    /* --------------------------------------
       Wheel = scale
    -------------------------------------- */

    sticker.addEventListener("wheel", event => {

        event.preventDefault();


        let scale =
            Number(sticker.dataset.scale);


        if (event.deltaY < 0) {

            scale += .1;

        } else {

            scale -= .1;

        }


        scale =
            Math.max(.5, Math.min(2, scale));


        sticker.dataset.scale = scale;

        updateStickerTransform(sticker);

    });


    /* --------------------------------------
       Double click = rotate
    -------------------------------------- */

    sticker.addEventListener("dblclick", () => {

        let rotation =
            Number(sticker.dataset.rotation);


        rotation += 15;


        sticker.dataset.rotation =
            rotation;


        updateStickerTransform(sticker);

    });


    /* --------------------------------------
       Click outside = deselect
    -------------------------------------- */

    document.addEventListener("pointerdown", event => {

        if (event.target !== sticker) {

            sticker.classList.remove("selected");

        }

    });

}


/* ==========================================
   STICKER TRANSFORM
========================================== */

function updateStickerTransform(sticker) {

    const scale =
        sticker.dataset.scale;

    const rotation =
        sticker.dataset.rotation;


    sticker.style.transform =
        `rotate(${rotation}deg) scale(${scale})`;

}


/* ==========================================
   DOWNLOAD POLAROID
========================================== */

downloadButton.addEventListener("click", () => {

    downloadPolaroid();

});


/* ==========================================
   CREATE HIGH-RES POLAROID
========================================== */

function downloadPolaroid() {

    if (!canvas.width) {

        alert("Take a photo first! 📸");

        return;

    }


    const output =
        document.createElement("canvas");


    const ctx =
        output.getContext("2d");


    /*
        Large output dimensions
        for better quality.
    */

    const outputWidth = 1200;
    const outputHeight = 1450;


    output.width = outputWidth;
    output.height = outputHeight;


    /* --------------------------------------
       Background / frame
    -------------------------------------- */

    drawFrameBackground(
        ctx,
        outputWidth,
        outputHeight
    );


    /* --------------------------------------
       Photo dimensions
    -------------------------------------- */

    const photoX = 60;
    const photoY = 60;

    const photoWidth = 1080;
    const photoHeight = 1080;


    /* --------------------------------------
       Draw image
    -------------------------------------- */

    ctx.save();


    applyCanvasFilter(ctx);


    ctx.drawImage(
        canvas,
        photoX,
        photoY,
        photoWidth,
        photoHeight
    );


    ctx.restore();


    /* --------------------------------------
       Draw caption
    -------------------------------------- */

    const caption =
        captionInput.value.trim();


    if (caption) {

        ctx.fillStyle = "#55475a";

        ctx.textAlign = "center";

        ctx.font =
            "32px Pacifico, cursive";


        ctx.fillText(
            caption,
            outputWidth / 2,
            1225
        );

    }


    /* --------------------------------------
       Date stamp
    -------------------------------------- */

    if (timestampToggle.checked) {

        ctx.save();

        ctx.fillStyle = "#f3d94f";

        ctx.fillRect(
            950,
            1020,
            170,
            40
        );


        ctx.fillStyle = "#514a1a";

        ctx.font =
            "20px monospace";

        ctx.textAlign = "center";


        ctx.fillText(
            getDateStamp(),
            1035,
            1047
        );

        ctx.restore();

    }


    /* --------------------------------------
       Draw stickers
    -------------------------------------- */

    drawStickersToCanvas(
        ctx,
        outputWidth,
        outputHeight,
        photoX,
        photoY,
        photoWidth,
        photoHeight
    );


    /* --------------------------------------
       Download
    -------------------------------------- */

    const link =
        document.createElement("a");


    link.download =
        `snapcute-${Date.now()}.png`;


    link.href =
        output.toDataURL(
            "image/png",
            1
        );


    link.click();


}


/* ==========================================
   FRAME BACKGROUND
========================================== */

function drawFrameBackground(
    ctx,
    width,
    height
) {

    switch (currentFrame) {

        case "pink":

            ctx.fillStyle = "#ffd5e5";

            break;


        case "lavender":

            ctx.fillStyle = "#ddd3ff";

            break;


        case "checker":

            ctx.fillStyle = "#edc6df";

            break;


        case "dots":

            ctx.fillStyle = "#ffe2ef";

            break;


        default:

            ctx.fillStyle = "#ffffff";

    }


    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    /* Checker pattern */

    if (currentFrame === "checker") {

        const size = 50;

        ctx.fillStyle = "#ffffff";


        for (
            let y = 0;
            y < height;
            y += size
        ) {

            for (
                let x = 0;
                x < width;
                x += size
            ) {

                if (
                    ((x / size) +
                    (y / size)) % 2 === 0
                ) {

                    ctx.fillRect(
                        x,
                        y,
                        size,
                        size
                    );

                }

            }

        }

    }


    /* Dots pattern */

    if (currentFrame === "dots") {

        ctx.fillStyle = "#d891b1";


        for (
            let y = 15;
            y < height;
            y += 30
        ) {

            for (
                let x = 15;
                x < width;
                x += 30
            ) {

                ctx.beginPath();

                ctx.arc(
                    x,
                    y,
                    4,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }

        }

    }

}


/* ==========================================
   CANVAS FILTER
========================================== */

function applyCanvasFilter(ctx) {

    switch (currentFilter) {

        case "vintage":

            ctx.filter =
                "sepia(.35) contrast(.9) saturate(.85) brightness(1.05)";

            break;


        case "bw":

            ctx.filter =
                "grayscale(1) contrast(1.1)";

            break;


        case "cyber":

            ctx.filter =
                "saturate(1.6) hue-rotate(-15deg) contrast(1.05)";

            break;


        default:

            ctx.filter = "none";

    }

}


/* ==========================================
   DRAW STICKERS TO CANVAS
========================================== */

function drawStickersToCanvas(
    ctx,
    outputWidth,
    outputHeight,
    photoX,
    photoY,
    photoWidth,
    photoHeight
) {

    const stickers =
        stickerLayer.querySelectorAll(".sticker");


    const layerRect =
        stickerLayer.getBoundingClientRect();


    stickers.forEach(sticker => {

        const stickerRect =
            sticker.getBoundingClientRect();


        const relativeX =
            stickerRect.left -
            layerRect.left;


        const relativeY =
            stickerRect.top -
            layerRect.top;


        const centerX =
            photoX +
            (relativeX / layerRect.width)
            * photoWidth +
            (stickerRect.width / 2);


        const centerY =
            photoY +
            (relativeY / layerRect.height)
            * photoHeight +
            (stickerRect.height / 2);


        const scale =
            Number(sticker.dataset.scale);


        const rotation =
            Number(sticker.dataset.rotation);


        const fontSize =
            stickerRect.width * 1.2;


        ctx.save();


        ctx.translate(
            centerX,
            centerY
        );


        ctx.rotate(
            rotation * Math.PI / 180
        );


        ctx.scale(
            scale,
            scale
        );


        ctx.font =
            `${fontSize}px sans-serif`;


        ctx.textAlign = "center";

        ctx.textBaseline = "middle";


        ctx.fillText(
            sticker.textContent,
            0,
            0
        );


        ctx.restore();

    });

}


/* ==========================================
   CLEAR
========================================== */

clearButton.addEventListener("click", () => {

    canvas.style.display = "none";

    video.style.display = "block";


    stickerLayer.innerHTML = "";


    captionInput.value = "";

    captionControl.value = "";


    timestampToggle.checked = false;

    timestampPreview.classList.add("hidden");


    photos = [];

    localStorage.removeItem("snapcute_photos");

    gallery.innerHTML = `
        <div class="empty-gallery">
            Your cute snaps will appear here ✨
        </div>
    `;

});


/* ==========================================
   GALLERY
========================================== */

function addToGallery() {

    const image =
        canvas.toDataURL("image/jpeg", .9);


    photos.unshift(image);


    if (photos.length > 8) {

        photos.pop();

    }

    try {
        localStorage.setItem("snapcute_photos", JSON.stringify(photos));
    } catch (e) {
        console.warn("Could not save to localStorage. Maybe full?", e);
    }

    renderGallery();

}


function renderGallery() {

    gallery.innerHTML = "";


    photos.forEach(photo => {

        const image =
            document.createElement("img");


        image.src = photo;

        image.className =
            "gallery-item";


        image.addEventListener(
            "click",
            () => {

                canvas.style.display = "block";

                video.style.display = "none";

            }
        );


        gallery.appendChild(image);

    });


    if (photos.length === 0) {

        gallery.innerHTML = `
            <div class="empty-gallery">
                Your cute snaps will appear here ✨
            </div>
        `;

    }

}


/* Load saved photos on startup */
try {
    const saved = localStorage.getItem("snapcute_photos");
    if (saved) {
        photos = JSON.parse(saved);
        renderGallery();
    }
} catch (e) {
    console.warn("Failed to load saved photos", e);
}


/* ==========================================
   ADD PHOTO AFTER CAPTURE
==========================================

   We wrap captureImage so the gallery
   automatically receives every photo.
========================================== */

const originalCaptureImage =
    captureImage;


captureImage = function () {

    originalCaptureImage();

    setTimeout(() => {

        if (canvas.width) {

            addToGallery();

        }

    }, 100);

};