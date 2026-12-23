const music = document.getElementById("music");

const intro = document.getElementById("intro");
const main = document.getElementById("main");

const musicControl = document.getElementById("musicControl");

// ورود به سایت و شروع موسیقی
async function enterSite() {

    intro.classList.add("hidden");
    main.classList.remove("hidden");

    musicControl.classList.remove("hidden");

    try {

        await music.play();

        musicControl.textContent = "Ⅱ";

    } catch (error) {

        alert("امکان پخش آهنگ وجود ندارد. فایل music.mp3 را بررسی کن.");

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// توقف و پخش مجدد موسیقی
async function toggleMusic() {

    if (music.paused) {

        try {

            await music.play();

            musicControl.textContent = "Ⅱ";

        } catch (error) {

            alert("فایل آهنگ پیدا نشد!");

        }

    } else {

        music.pause();

        musicControl.textContent = "♫";

    }

}

// باز کردن نامه
function openLetter() {

    const letter = document.getElementById("letter");

    letter.classList.toggle("hidden");

    if (!letter.classList.contains("hidden")) {

        setTimeout(() => {

            letter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 100);

    }

}

// باز کردن عکس
function openPhoto(src) {

    const viewer = document.getElementById("photoViewer");

    const fullPhoto = document.getElementById("fullPhoto");

    fullPhoto.src = src;

    viewer.classList.add("active");

}

// بستن عکس
function closePhoto() {

    document.getElementById("photoViewer").classList.remove("active");

}

// بستن عکس با کلید Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closePhoto();

    }

});

// نمایش سورپرایز
function revealSurprise() {

    const surprise = document.getElementById("surpriseMessage");

    surprise.classList.remove("hidden");

    setTimeout(() => {

        surprise.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 100);

}
