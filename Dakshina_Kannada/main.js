// Debugging info
console.log("Dakshina Kannada Tourism Portal Loaded");

// Highlight current page in navbar
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll("nav a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

