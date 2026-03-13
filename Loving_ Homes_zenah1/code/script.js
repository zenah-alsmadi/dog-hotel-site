const clickSound = new Audio("../audio/click_sound.mp3");
const barkSound = new Audio("../audio/dog_bark.mp3");

function playClick() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function playBark() {
  barkSound.currentTime = 0;
  barkSound.play().catch(() => {});
}

function goPage(page) {
  playClick();
  setTimeout(() => {
    window.location.href = page;
  }, 120);
}

function bindDogImage() {
  const dogImage = document.getElementById("dogImage");
  if (!dogImage) return;

  dogImage.addEventListener("click", () => {
    dogImage.classList.remove("bark-animate");
    void dogImage.offsetWidth;
    dogImage.classList.add("bark-animate");
    playBark();
  });
}

function changeFont(size) {
  document.documentElement.style.setProperty("--base-font-size", size + "px");

  const fontValue = document.getElementById("fontValue");
  if (fontValue) {
    fontValue.textContent = size;
  }
}

/* intentionally not saved between pages */
function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-ar]");

  elements.forEach((el) => {
    const text = el.getAttribute("data-" + lang);
    if (text) {
      el.textContent = text;
    }
  });

  document.documentElement.lang = lang;

  if (lang === "ar") {
    document.body.dir = "rtl";
  } else {
    document.body.dir = "ltr";
  }
}

function changeTheme(theme) {
  const root = document.documentElement;

  if (theme === "light1") {
    root.style.setProperty("--bg", "#f7f7f7");
    root.style.setProperty("--surface", "#ffffff");
    root.style.setProperty("--text", "#1f1f1f");
    root.style.setProperty("--border", "#d9e0ea");
  }

  if (theme === "light2") {
    root.style.setProperty("--bg", "#eef7fb");
    root.style.setProperty("--surface", "#ffffff");
    root.style.setProperty("--text", "#163142");
    root.style.setProperty("--border", "#d6e3ee");
  }

  if (theme === "dark1") {
    root.style.setProperty("--bg", "#171a1f");
    root.style.setProperty("--surface", "#1f242b");
    root.style.setProperty("--text", "#ffffff");
    root.style.setProperty("--border", "#2f3944");
  }

  /* intentionally low contrast */
  if (theme === "dark2") {
    root.style.setProperty("--bg", "#2a2140");
    root.style.setProperty("--surface", "#32274d");
    root.style.setProperty("--text", "#b9add1");
    root.style.setProperty("--border", "#43365e");
  }
}

function readSelectedText() {
  const text = window.getSelection().toString().trim();

  if (!text) {
    alert("Please select text first");
    return;
  }

  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = document.documentElement.lang;
    speechSynthesis.speak(speech);
  } else {
    alert("Text to speech is not supported in this browser.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bindDogImage();
  document.documentElement.lang = "ar";
  document.body.dir = "rtl";
});