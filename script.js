const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("portal-theme");

if (savedTheme) {
  root.dataset.theme = savedTheme;
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("portal-theme", nextTheme);
});

for (const navButton of document.querySelectorAll(".nav-item")) {
  navButton.addEventListener("click", () => {
    document.querySelector(".nav-item.active")?.classList.remove("active");
    navButton.classList.add("active");
  });
}
