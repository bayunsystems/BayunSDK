function addLoadMask() {
  console.log("addLoadMask");
  document.querySelector(".loadmask-container").classList.remove("hidden");
}

function removeLoadMask() {
  console.log("removeLoadMask");
  document.querySelector(".loadmask-container").classList.add("hidden");
}
