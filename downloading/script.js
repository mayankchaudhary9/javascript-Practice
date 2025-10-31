let count = 0;
let sec = 10;
let download = document.querySelector(".progress-bar");
let percent = document.querySelector("#percent");

setInterval(function () {
  if (count <= 99) {
    count++;
    download.style.width = `${count}%`;
    percent.textContent = `${count}%`;
  } else {
    document.querySelector(".title").textContent = "Downloaded";
  }
}, (sec * 1000) / 100);
