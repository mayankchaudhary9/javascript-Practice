// yaha pe li ki jagha humne ul pe js laggai h taki bubbling k through sab li pe js eventlistener lag jae
let ul = document.querySelector("ul");

ul.addEventListener("click", function (dets) {
  dets.target.classList.toggle("lt");
  // toggle -- ye lagi file ko hata deti h or hati file ko laga deti
});
