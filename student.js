var btn = document.getElementById("btn");
var table = document.getElementById("studentsBody");

btn.addEventListener("click", function (event) {
  event.preventDefault();
  var uname = document.getElementById("username").value;
  var age = document.getElementById("age").value;
  var email = document.getElementById("mail").value;
  var gender = document.querySelector('input[name="gender"]:checked').value;
  var course = document.getElementById("course").value;

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!uname || !age || !email || !course || !gender) {
    alert("Please fill all fields and select course & gender.");
    return;
  }

  // ✅ Validate email format
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  } else {
    var row = document.createElement("tr");
    var cell1 = document.createElement("td");
    var cell2 = document.createElement("td");
    var cell3 = document.createElement("td");
    var cell4 = document.createElement("td");
    var cell5 = document.createElement("td");
    var cell6 = document.createElement("td");

    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.addEventListener("click", function () {
      table.removeChild(row);
    });
    cell6.appendChild(deleteBtn);

    cell1.innerHTML = uname;
    cell2.innerHTML = age;
    cell3.innerHTML = email;
    cell4.innerHTML = gender;
    cell5.innerHTML = course;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);
    row.appendChild(cell5);
    row.appendChild(cell6);

    table.appendChild(row);
  }
});
