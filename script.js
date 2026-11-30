const RECIPIENT_PROFILES = {
    "francis": {
        password: "143849",
        displayName: "Francis",
        giftSubtitle: "Francis, another meaningful year of faithful service to celebrate.",
        keepsakeNote: "Thank you for all your sacrifices and for your willingness to devote your time and energy to volunteering at LDC. I'm genuinely happy and proud to see the privileges of service you've been entrusted with and the way you continue to use them in serving Jehovah."
    },
    "precious": {
        password: "040504",
        displayName: "Precious",
        giftSubtitle: "Precious, another meaningful year of faithful service to celebrate.",
        keepsakeNote: "Thank you for your faithful service to Jehovah. Although I may not see everything you do or all the efforts you put into serving Him, I'm genuinely happy and proud to know that you continue to remain faithful despite your many responsibilities and obligations. I hope you never lose the joy of serving Jehovah and always find the strength to keep going. Looking forward to seeing you soon!"
    },
    "ederlyn": {
        password: "393214",
        displayName: "Ederlyn",
        giftSubtitle: "Ederlyn, another meaningful year of faithful service to celebrate.",
        keepsakeNote: "I truly appreciate all the sacrifices, time, and effort you put into serving Jehovah. Even the things that may go unnoticed by others are certainly valuable. I hope you never lose your enthusiasm and continue serving Jehovah with the same love, faith, and dedication. Keep going, and may you always find joy in serving Him!"
    },
    "jovilyn": {
        password: "200516",
        displayName: "Jovilyn",
        giftSubtitle: "Jovilyn, another meaningful year of faithful service to celebrate.",
        keepsakeNote: "Thank you for all the sacrifices you've made in serving Jehovah. I know it may not always be easy, and there may be times when things become overwhelming, but despite all the challenges, you continue to fulfill your commitment to Him. Jehovah sees every tear you've shed, every struggle you've faced, and every effort you've made. What makes it even more admirable is that, through it all, you continue to remain faithful to Him. I hope you never lose that faith and determination to keep going. Please remember that your sacrifices and faithfulness are never unnoticed or unappreciated by Jehovah."
    }
};

// Step 2: Accepted Callsign Answers
const ACCEPTED_CALLSIGNS = [
    "limang uttot",
    "limang utot",
    "ang limang utot",
    "ang limang uttot"
];

// Step 3: Accepted 2019 Convention Theme Answers
const ACCEPTED_THEMES = [
    "ti ayat saan a pulos agpatingga",
    "love never fails",
    "ang pag-ibig ay hindi kailanman nabibigo"
];

// Night / Stargazing Mode Toggle
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const starfieldLayer = document.getElementById("starfieldLayer");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function buildStarfield() {
    const starCount = 48;
    for (let i = 0; i < starCount; i++) {
        const dot = document.createElement("span");
        dot.className = "star-dot";
        const size = 1.5 + Math.random() * 2.5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${Math.random() * 100}%`;
        dot.style.setProperty("--dur", `${2.8 + Math.random() * 3.5}s`);
        dot.style.setProperty("--delay", `${Math.random() * 3}s`);
        starfieldLayer.appendChild(dot);
    }
}

function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    themeToggleBtn.setAttribute("aria-pressed", String(enabled));
    if (enabled) {
        themeIcon.textContent = "☀️";
        themeLabel.textContent = "Day Mode";
        if (themeMeta) themeMeta.setAttribute("content", "#141832");
    } else {
        themeIcon.textContent = "🌙";
        themeLabel.textContent = "Night Mode";
        if (themeMeta) themeMeta.setAttribute("content", "#a3d6f8");
    }
}

buildStarfield();
themeToggleBtn.addEventListener("click", () => {
    setNightMode(!document.body.classList.contains("night-mode"));
});

const nameScreen = document.getElementById("nameScreen");
const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const passwordInput = document.getElementById("passwordInput");
const nameError = document.getElementById("nameError");

const callsignScreen = document.getElementById("callsignScreen");
const callsignGreeting = document.getElementById("callsignGreeting");
const callsignForm = document.getElementById("callsignForm");
const callsignInput = document.getElementById("callsignInput");
const callsignError = document.getElementById("callsignError");

const themeScreen = document.getElementById("themeScreen");
const lockForm = document.getElementById("lockForm");
const passcodeInput = document.getElementById("passcodeInput");
const lockError = document.getElementById("lockError");

const fingerprintScreen = document.getElementById("fingerprintScreen");
const fingerprintPrompt = document.getElementById("fingerprintPrompt");
const fingerprintPad = document.getElementById("fingerprintPad");
const fingerprintRingFill = document.getElementById("fingerprintRingFill");
const fingerprintStatus = document.getElementById("fingerprintStatus");

const unwrapButton = document.getElementById("unwrapButton");
const giftBox = document.getElementById("giftBox");
const giftScreen = document.getElementById("giftScreen");
const giftSubtitle = document.getElementById("giftSubtitle");

const letterScreen = document.getElementById("letterScreen");
const recipientPill = document.getElementById("recipientPill");

const verseToggle = document.getElementById("verseToggle");
const verseBox = document.getElementById("verseBox");
const saveKeepsakeBtn = document.getElementById("saveKeepsakeBtn");
const replayGiftBtn = document.getElementById("replayGiftBtn");
const burstLayer = document.getElementById("burstLayer");

// Lightbox Elements
const lightboxModal = document.getElementById("lightboxModal");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let activeProfile = null;
let scanTimer = null;
let scanProgress = 0;
let scanCompleted = false;
let isUnwrapped = false;
let msgObserver = null;
let currentPhotoIndex = 0;
let lastFocusedPhoto = null;
let touchStartX = 0;

const RING_CIRCUMFERENCE = 352;
const SCAN_DURATION_MS = 1800;

// Collect photos in data-photo-index order
const photoItems = Array.from(document.querySelectorAll(".clickable-photo"))
    .sort((a, b) => Number(a.dataset.photoIndex) - Number(b.dataset.photoIndex))
    .map((el, idx) => {
        const img = el.querySelector("img");
        const capEl = el.querySelector("figcaption");
        const rawCap = capEl ? capEl.textContent.trim() : "";
        return {
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt") || `Memory #${idx + 1}`,
            caption: rawCap || `Memory #${idx + 1}`
        };
    });

function renderLightboxPhoto(index) {
    const total = photoItems.length;
    currentPhotoIndex = ((index % total) + total) % total;
    const item = photoItems[currentPhotoIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `Photo ${currentPhotoIndex + 1} of ${total}`;
}

function openLightbox(index, triggerEl) {
    if (!photoItems.length) return;
    lastFocusedPhoto = triggerEl || null;
    renderLightboxPhoto(index);
    lightboxModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
}

function closeLightbox() {
    lightboxModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocusedPhoto && typeof lastFocusedPhoto.focus === "function") {
        lastFocusedPhoto.focus();
    }
}

document.querySelectorAll(".clickable-photo").forEach((el) => {
    el.addEventListener("click", () => {
        openLightbox(Number(el.dataset.photoIndex), el);
    });
    el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(Number(el.dataset.photoIndex), el);
        }
    });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex - 1));
lightboxNext.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex + 1));

lightboxModal.addEventListener("click", (event) => {
    if (event.target === lightboxModal) {
        closeLightbox();
    }
});

lightboxStage.addEventListener("touchstart", (event) => {
    if (event.touches.length === 1) {
        touchStartX = event.touches[0].clientX;
    }
}, { passive: true });

lightboxStage.addEventListener("touchend", (event) => {
    if (!touchStartX || !event.changedTouches.length) return;
    const diffX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diffX) > 45) {
        if (diffX < 0) {
            renderLightboxPhoto(currentPhotoIndex + 1);
        } else {
            renderLightboxPhoto(currentPhotoIndex - 1);
        }
    }
    touchStartX = 0;
}, { passive: true });

document.addEventListener("keydown", (event) => {
    if (lightboxModal.classList.contains("hidden")) return;
    if (event.key === "Escape") {
        closeLightbox();
    } else if (event.key === "ArrowLeft") {
        renderLightboxPhoto(currentPhotoIndex - 1);
    } else if (event.key === "ArrowRight") {
        renderLightboxPhoto(currentPhotoIndex + 1);
    }
});

function normalizeText(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[!?.]+$/g, "")
        .replace(/\s+/g, " ");
}

function applyRecipientPersonalization(profile) {
    giftSubtitle.textContent = profile.giftSubtitle;
    recipientPill.textContent = `Specially for ${profile.displayName} ♡`;
}

function revealLetterAnimations() {
    const targets = letterScreen.querySelectorAll(".msg-anim");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("visible"));
        return;
    }

    if (msgObserver) msgObserver.disconnect();

    msgObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    msgObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el, index) => {
        el.classList.remove("visible");
        setTimeout(() => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95) {
                el.classList.add("visible");
            } else {
                msgObserver.observe(el);
            }
        }, index * 60);
    });
}

// STEP 1 HANDLER: Validate Name & Individual Password
nameForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredName = normalizeText(nameInput.value);
    const enteredPassword = passwordInput.value.trim();
    const matchedProfile = RECIPIENT_PROFILES[enteredName];

    if (matchedProfile && enteredPassword === matchedProfile.password) {
        activeProfile = matchedProfile;
        applyRecipientPersonalization(activeProfile);
        nameError.textContent = "";
        passwordInput.value = "";
        callsignGreeting.textContent = `Hello, ${activeProfile.displayName}!`;
        nameScreen.classList.add("hidden");
        callsignScreen.classList.remove("hidden");
        callsignInput.focus();
    } else {
        nameError.textContent = "Hindi tugma ang pangalan o password—subukan ulit.";
        nameScreen.classList.remove("shake");
        void nameScreen.offsetWidth;
        nameScreen.classList.add("shake");
        passwordInput.value = "";
        passwordInput.focus();
    }
});

// STEP 2 HANDLER: Validate Callsign
callsignForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const entered = normalizeText(callsignInput.value);
    const isCorrect = ACCEPTED_CALLSIGNS.some(
        (ans) => normalizeText(ans) === entered
    );

    if (isCorrect) {
        callsignError.textContent = "";
        callsignScreen.classList.add("hidden");
        themeScreen.classList.remove("hidden");
        passcodeInput.focus();
    } else {
        callsignError.textContent = "Hindi pa tama ang sagot—subukan ulit.";
        callsignScreen.classList.remove("shake");
        void callsignScreen.offsetWidth;
        callsignScreen.classList.add("shake");
        callsignInput.focus();
        callsignInput.select();
    }
});

// STEP 3 HANDLER: Validate 2019 Convention Theme
lockForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const entered = normalizeText(passcodeInput.value);
    const isCorrect = ACCEPTED_THEMES.some(
        (ans) => normalizeText(ans) === entered
    );

    if (isCorrect) {
        lockError.textContent = "";
        fingerprintPrompt.textContent = `Pindutin nang matagal ang fingerprint para buksan ang regalo, ${activeProfile.displayName}.`;
        themeScreen.classList.add("hidden");
        fingerprintScreen.classList.remove("hidden");
        fingerprintPad.focus();
    } else {
        lockError.textContent = "Hindi pa tama ang tema—subukan ulit.";
        themeScreen.classList.remove("shake");
        void themeScreen.offsetWidth;
        themeScreen.classList.add("shake");
        passcodeInput.focus();
        passcodeInput.select();
    }
});

// STEP 4 HANDLER: Hold Fingerprint to Unlock Gift
function updateRing(progress) {
    const clamped = Math.min(1, Math.max(0, progress));
    const offset = RING_CIRCUMFERENCE * (1 - clamped);
    fingerprintRingFill.style.strokeDashoffset = offset;
}

function startFingerprintScan(event) {
    if (event) event.preventDefault();
    if (scanCompleted || scanTimer) return;

    const startTime = Date.now() - scanProgress * SCAN_DURATION_MS;
    fingerprintPad.classList.add("scanning");
    fingerprintStatus.textContent = "Scanning fingerprint... huwag bitawan";

    scanTimer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        scanProgress = Math.min(1, elapsed / SCAN_DURATION_MS);
        updateRing(scanProgress);

        if (scanProgress >= 1) {
            clearInterval(scanTimer);
            scanTimer = null;
            scanCompleted = true;
            fingerprintStatus.textContent = "Verified! Binubuksan ang regalo...";

            setTimeout(() => {
                fingerprintScreen.classList.add("hidden");
                giftScreen.classList.remove("hidden");
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 450);
        }
    }, 30);
}

function stopFingerprintScan() {
    if (scanCompleted || !scanTimer) return;
    clearInterval(scanTimer);
    scanTimer = null;
    scanProgress = 0;
    updateRing(0);
    fingerprintPad.classList.remove("scanning");
    fingerprintStatus.textContent = "Binitiwan nang maaga—pindutin nang matagal ulit.";
}

fingerprintPad.addEventListener("mousedown", startFingerprintScan);
fingerprintPad.addEventListener("touchstart", startFingerprintScan, { passive: false });
fingerprintPad.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.code === "Enter") {
        startFingerprintScan(event);
    }
});
fingerprintPad.addEventListener("keyup", (event) => {
    if (event.code === "Space" || event.code === "Enter") {
        stopFingerprintScan();
    }
});
window.addEventListener("mouseup", stopFingerprintScan);
window.addEventListener("touchend", stopFingerprintScan);
window.addEventListener("touchcancel", stopFingerprintScan);
window.addEventListener("blur", stopFingerprintScan);

// Celebratory Particle Burst
function triggerCelebrationBurst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const symbols = ["✿", "✧", "♡", "❀"];
    const colors = ["#a992d0", "#bd839d", "#619DC6", "#c9b6e8"];
    const count = 26;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "burst-particle";
        el.textContent = symbols[i % symbols.length];
        el.style.color = colors[i % colors.length];
        el.style.left = `${45 + (Math.random() - 0.5) * 20}%`;
        el.style.top = `${45 + (Math.random() - 0.5) * 15}%`;
        el.style.fontSize = `${16 + Math.random() * 14}px`;

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const distance = 120 + Math.random() * 220;
        el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
        el.style.setProperty("--dy", `${Math.sin(angle) * distance - 40}px`);
        el.style.setProperty("--rot", `${(Math.random() - 0.5) * 260}deg`);
        el.style.animationDelay = `${Math.random() * 0.25}s`;

        burstLayer.appendChild(el);
        setTimeout(() => el.remove(), 3100);
    }
}

// UNWRAP GIFT BOX
unwrapButton.addEventListener("click", () => {
    if (isUnwrapped) return;
    isUnwrapped = true;
    unwrapButton.disabled = true;
    giftBox.classList.add("opening");
    triggerCelebrationBurst();

    setTimeout(() => {
        giftScreen.classList.add("disappear");
    }, 350);

    setTimeout(() => {
        giftScreen.classList.add("hidden");
        letterScreen.classList.remove("hidden");
        letterScreen.setAttribute("tabindex", "-1");
        letterScreen.focus();
        letterScreen.scrollIntoView({ behavior: "smooth", block: "start" });
        revealLetterAnimations();
    }, 1100);
});

// REPLAY GIFT ANIMATION
replayGiftBtn.addEventListener("click", () => {
    isUnwrapped = false;
    unwrapButton.disabled = false;
    giftBox.classList.remove("opening");
    giftScreen.classList.remove("disappear", "hidden");
    letterScreen.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// PROVERBS 17:17 VERSE TOGGLE
verseToggle.addEventListener("click", () => {
    const isHidden = verseBox.classList.toggle("hidden");
    verseToggle.setAttribute("aria-expanded", String(!isHidden));
});

// SAVE KEEPSAKE IMAGE (PNG via Canvas - includes special note only here)
saveKeepsakeBtn.addEventListener("click", () => {
    const isNight = document.body.classList.contains("night-mode");
    const recipientName = activeProfile ? activeProfile.displayName : "Friend";
    const noteText = activeProfile
        ? activeProfile.keepsakeNote
        : "Happy 7th Baptism Anniversary! Patuloy tayong pagpalain at patatagin ni Jehovah.";

    const canvas = document.createElement("canvas");
    const width = 900;
    const height = 1120;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (isNight) {
        bgGrad.addColorStop(0, "#0d1224");
        bgGrad.addColorStop(1, "#2a1e44");
    } else {
        bgGrad.addColorStop(0, "#a3d6f8");
        bgGrad.addColorStop(1, "#c9b6e8");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const pad = 60;
    ctx.fillStyle = isNight ? "#1c162a" : "#fffdf9";
    ctx.beginPath();
    ctx.roundRect(pad, pad, width - pad * 2, height - pad * 2, 24);
    ctx.fill();
    ctx.strokeStyle = isNight ? "rgba(201, 182, 232, 0.35)" : "#f2dce5";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = isNight ? "#d7c3f8" : "#a992d0";
    ctx.font = "bold 18px Arial, sans-serif";
    ctx.fillText("✦  NOVEMBER 30, 2019 – NOVEMBER 30, 2026  ✦", width / 2, 145);

    ctx.fillStyle = isNight ? "#e7b9ce" : "#bd839d";
    ctx.font = "44px Georgia, serif";
    ctx.fillText("Happy 7th Baptism Anniversary!", width / 2, 220);

    ctx.fillStyle = isNight ? "#decbff" : "#7d61a8";
    ctx.font = "italic 26px Georgia, serif";
    ctx.fillText(`Specially for ${recipientName} ♡`, width / 2, 275);

    ctx.strokeStyle = isNight ? "rgba(201, 182, 232, 0.25)" : "#f0dce5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 315);
    ctx.lineTo(width - 220, 315);
    ctx.stroke();

    function drawWrappedText(text, x, startY, maxWidth, lineHeight) {
        const words = text.split(" ");
        let line = "";
        let y = startY;
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + " ";
            if (ctx.measureText(testLine).width > maxWidth && n > 0) {
                ctx.fillText(line.trim(), x, y);
                line = words[n] + " ";
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), x, y);
        return y;
    }

    ctx.fillStyle = isNight ? "#e6d7e3" : "#795d6a";
    ctx.font = "22px Arial, sans-serif";
    let nextY = drawWrappedText(noteText, width / 2, 390, 640, 35);

    nextY += 50;
    ctx.fillStyle = isNight ? "#cbb9d4" : "#806b75";
    ctx.font = "italic 21px Georgia, serif";
    nextY = drawWrappedText(
        "“A true friend shows love at all times, and is a brother who is born for times of distress.” — Proverbs 17:17",
        width / 2,
        nextY,
        620,
        32
    );

    const signOffY = Math.max(nextY + 60, 840);
    ctx.fillStyle = isNight ? "#f6e8f0" : "#3a2d32";
    ctx.font = "italic 28px Georgia, serif";
    ctx.fillText("With warm love & appreciation,", width / 2, signOffY);
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText("- Bongkzkiee", width / 2, signOffY + 45);

    ctx.fillStyle = isNight ? "#d7c3f8" : "#a992d0";
    ctx.font = "22px Georgia, serif";
    ctx.fillText("✿  7 Years of faith  ✿", width / 2, signOffY + 125);

    const link = document.createElement("a");
    const safeName = recipientName.toLowerCase().replace(/\s+/g, "-");
    link.download = `7th-baptism-anniversary-${safeName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
});
