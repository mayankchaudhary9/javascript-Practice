let btn = document.querySelector("#btn");
let fileinp = document.querySelector("#fileinp");

btn.addEventListener("click", function () {
  fileinp.click();
});

// after click , to change the name upload file -> name of that file we have use change eventlistener on fileinp

fileinp.addEventListener("change", function (dets) {
  const file = dets.target.files[0]; // this is the location of that file
  if (file) {
    btn.textContent = file.name;
  }
});
