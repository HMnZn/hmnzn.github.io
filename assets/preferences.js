const root = document.documentElement;
const languageToggle = document.querySelector("#language");
const themeToggle = document.querySelector("#theme");
const navLinks = document.querySelectorAll("nav a[href^='#']");
const colorPreference = window.matchMedia("(prefers-color-scheme: dark)");
let themeOverride;

function showLanguage(language) {
  root.lang = language;
  const isChinese = language === "zh-CN";
  languageToggle.textContent = isChinese ? "EN" : "中文";
  languageToggle.setAttribute("aria-label", isChinese ? "Switch to English" : "切换到中文");
  document.title = isChinese ? "秦孟鑫 · 个人主页 | Mengxin Qin" : "Mengxin Qin · Academic Homepage";
}

function showTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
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

const gallery = document.querySelector(".gallery");
const certificates = Array.from(gallery.querySelectorAll("figure"));
const controls = gallery.querySelector(".gallery-controls");
const count = gallery.querySelector(".gallery-count");
let currentCertificate = 0;

function showCertificate() {
  certificates.forEach((certificate, index) => {
    certificate.hidden = index !== currentCertificate;
  });
  count.textContent = (currentCertificate + 1) + " / " + certificates.length;
}

controls.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    currentCertificate = (currentCertificate + Number(button.dataset.step) + certificates.length) % certificates.length;
    showCertificate();
  });
});
showCertificate();
controls.hidden = false;
