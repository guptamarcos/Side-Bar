const container = document.querySelector(".container");
const bars = document.querySelector(".fa-bars");
const sideBar = document.querySelector(".sidebar");
const navBar = document.querySelector(".navbar");

bars.addEventListener("click", () => {
  console.log("hi");
  sideBar.style.transform = "translateX(0%)";
});

document.addEventListener("click", (evt) => {
  if ((evt.target.className === "container") || (evt.target.className === "navbar")) {
    sideBar.style.transform = "translateX(-100%)";
  }
});
