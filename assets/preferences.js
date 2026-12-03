const root = document.documentElement;
const languageToggle = document.querySelector("#language");
const themeToggle = document.querySelector("#theme");
const navLinks = document.querySelectorAll("nav a[href^='#']");
const colorPreference = window.matchMedia("(prefers-color-scheme: dark)");
let themeOverride;

function showLanguage(language) {
  root.lang = language;
  const isChinese = language === "zh-CN";
  document.querySelector("#language-label").textContent = isChinese ? "中文" : "EN";
  languageToggle.setAttribute("aria-label", isChinese ? "Switch to English" : "切换到中文");
  themeToggle.setAttribute("aria-label", isChinese ? "切换主题" : "Toggle theme");
  document.title = isChinese ? "秦孟鑫 · 个人主页 | Mengxin Qin" : "Mengxin Qin · Academic Homepage";
}

function showTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.querySelector(".bi").className = dark ? "bi bi-sun" : "bi bi-moon-stars";
}

function markSection() {
  const section = location.hash || "#about";
  navLinks.forEach(link => {
    if (link.hash === section) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

const requestedLanguage = new URLSearchParams(location.search).get("lang");
showLanguage(requestedLanguage === "en" ? "en" : "zh-CN");
showTheme(colorPreference.matches);
markSection();
languageToggle.hidden = false;
themeToggle.hidden = false;

languageToggle.addEventListener("click", () => {
  const language = root.lang === "zh-CN" ? "en" : "zh-CN";
  const url = new URL(location.href);
  if (language === "en") {
    url.searchParams.set("lang", "en");
  } else {
    url.searchParams.delete("lang");
  }
  history.replaceState(null, "", url);
  showLanguage(language);
});

themeToggle.addEventListener("click", () => {
  themeOverride = root.dataset.theme !== "dark";
  showTheme(themeOverride);
});
colorPreference.addEventListener("change", event => {
  if (themeOverride === undefined) showTheme(event.matches);
});
window.addEventListener("hashchange", markSection);

document.querySelectorAll(".gallery").forEach(gallery => {
  const certificates = Array.from(gallery.querySelectorAll("figure"));
  const controls = gallery.querySelector(".gallery-controls");
  const count = gallery.querySelector(".gallery-count");
  let current = 0;

  function showItem() {
    certificates.forEach((certificate, index) => {
      certificate.hidden = index !== current;
    });
    count.textContent = (current + 1) + " / " + certificates.length;
  }

  controls.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      current = (current + Number(button.dataset.step) + certificates.length) % certificates.length;
      showItem();
    });
  });
  showItem();
  controls.hidden = false;
});

const like = document.querySelector("#like");
let liked = false;
try {
  liked = localStorage.getItem("academic-homepage-like") === "1";
} catch {
  // The control remains usable for this visit when storage is disabled.
}

function showLike() {
  like.setAttribute("aria-pressed", String(liked));
  document.querySelector("#like-count").textContent = liked ? "1" : "0";
}

showLike();
like.hidden = false;
like.addEventListener("click", () => {
  liked = !liked;
  try {
    localStorage.setItem("academic-homepage-like", liked ? "1" : "0");
  } catch {
    // Keep this visit's state when storage is disabled.
  }
  showLike();
});
