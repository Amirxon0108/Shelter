let headerBtn = document.querySelector(".header__btn");
let sideBarBtn = document.getElementsByClassName(".header__btn")[1];
headerBtn.addEventListener("click", function () {
  document.querySelector(".header__sidebar").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.querySelector(".header__logo").style.visibility = "hidden";
});

sideBarBtn.addEventListener("click", function () {
  document.querySelector(".header__slidebar").classList.add("hidden");
  document.querySelector(".header__logo").style.visibility = "visble";
  document.body.style.overflow = "scroll";
});
