const switchBtn = document.getElementById("themeSwitch");
const html = document.documentElement;

// چک کردن حالت ذخیره شده در localStorage
if (localStorage.getItem("theme") === "dark") {
  html.setAttribute("data-theme", "dark");
  switchBtn.classList.add("active");
}

switchBtn.addEventListener("click", () => {
  switchBtn.classList.toggle("active");

  if (html.getAttribute("data-theme") === "dark") {
    html.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    html.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }

  
});
