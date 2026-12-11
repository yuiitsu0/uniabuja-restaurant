// old version javascript - Grilli

function goTo(id) {
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

function showType(type) {
  var dishes = document.querySelectorAll(".dish");
  for (var i = 0; i < dishes.length; i++) {
    if (type == "all" || dishes[i].getAttribute("data-type") == type) {
      dishes[i].style.display = "block";
    } else {
      dishes[i].style.display = "none";
    }
  }
}

function bookTable() {
  var name = document.getElementById("pname").value;
  var people = document.getElementById("people").value;
  var time = document.getElementById("ptime").value;
  var msg = document.getElementById("msg");

  if (name == "" || people == "" || time == "") {
    msg.innerHTML = "ERROR!!! Please fill in everything";
    msg.style.color = "red";
  } else {
    msg.innerHTML = "Thank you " + name + "! Table for " + people + " at " + time + " is booked.";
    msg.style.color = "blue";
    alert("Booking done!");
  }
}

// fake visitor counter
var count = localStorage.getItem("grilliVisitors");
if (count == null) {
  count = 1000;
}
count = parseInt(count) + 1;
localStorage.setItem("grilliVisitors", count);
document.getElementById("visitors").innerHTML = count;
