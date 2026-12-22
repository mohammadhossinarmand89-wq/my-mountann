// ورود به سایت
function enterSite() {
  const intro = document.getElementById("intro");
  const main = document.getElementById("main");
  const music = document.getElementById("music");
  const control = document.getElementById("musicControl");

  intro.style.display = "none";
  main.classList.remove("hidden");
  control.classList.remove("hidden");

  // پخش موسیقی پس از کلیک کاربر؛ ممکن است به‌دلیل نبود music.mp3 اجرا نشود.
  music.play().then(() => {
    control.classList.add("playing");
  }).catch(() => {
    control.classList.remove("playing");
  });
}

// کنترل پخش و توقف موسیقی
function toggleMusic() {
  const music = document.getElementById("music");
  const control = document.getElementById("musicControl");

  if (music.paused) {
    music.play().then(() => control.classList.add("playing")).catch(() => {});
  } else {
    music.pause();
    control.classList.remove("playing");
  }
}

// نمایش عکس در اندازه بزرگ
function openPhoto(index) {
  const viewer = document.getElementById("photoViewer");
  const fullPhoto = document.getElementById("fullPhoto");
  const photos = ["photo1.jpg", "photo2.jpg"];

  fullPhoto.src = photos[index];
  viewer.classList.add("active");
}

// بستن نمایش عکس
function closePhoto() {
  document.getElementById("photoViewer").classList.remove("active");
}

document.getElementById("fullPhoto").addEventListener("click", function(event) {
  event.stopPropagation();
});

// باز و بسته کردن نامه
function openLetter() {
  const letter = document.getElementById("letter");
  const envelope = document.querySelector(".envelope");

  envelope.classList.toggle("open");
  letter.classList.toggle("hidden");

  if (!letter.classList.contains("hidden")) {
    setTimeout(() => {
      letter.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);
  }
}

// نمایش سورپرایز پایانی
function revealSurprise() {
  document.querySelector(".surprise-box").style.display = "none";
  const message = document.getElementById("surprise-message");
  message.classList.remove("hidden");
  message.scrollIntoView({ behavior: "smooth", block: "center" });
}

// بستن عکس با کلید Escape
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") closePhoto();
});
