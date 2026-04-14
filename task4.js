const toggleBtn = document.getElementById("theme-toggle");

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (!localStorage.getItem("theme")) {
  if (prefersDark) {
    document.body.classList.add("dark-mode");
  }
}

// Load saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "🌞";
  } else {
    toggleBtn.textContent = "🌙";
  }
};

// Toggle theme
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "🌞";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙";
  }
});