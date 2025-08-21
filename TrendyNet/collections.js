var sidenav = document.querySelector(".side-navbar");

function showNavbar() {
  sidenav.style.left = "0%";
}
function closeNavbar() {
  sidenav.style.left = "-60%";
}

var productContainer = document.getElementById("product");
var search = document.getElementById("search");
var productList = productContainer.querySelectorAll("div");
search.addEventListener("keyup", function () {
  var enteredValue = event.target.value.toUpperCase();
  for (var count = 0; count < productList.length; count = count + 1) {
    var productname = productList[count].querySelector("h3").textContent;

    if (productname.toUpperCase().indexOf(enteredValue) < 0) {
      productList[count].style.display = "none";
    } else {
      productList[count].style.display = "block";
    }
  }
});
