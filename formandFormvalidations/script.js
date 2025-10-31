let nm = document.querySelector("#name");
let form = document.querySelector("form");

nm.addEventListener("submit", function (dets) {
  dets.preventDefault();

  if (nm.value.length <= 2) {
    document.querySelector("#hide").style.display = "initial";
  } else {
    document.querySelector("#hide").style.display = "none";
  }
});
