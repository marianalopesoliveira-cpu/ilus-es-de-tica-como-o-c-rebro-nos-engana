const toggleBtn = document.getElementById("toggleBtn");
const illusionBox = document.getElementById("illusionBox");

toggleBtn.addEventListener("click", () => {
  illusionBox.classList.toggle("hidden");
});