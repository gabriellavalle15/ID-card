function idCard() {
  var firstName = document.getElementById("firstName").value;
  var lastName = document.getElementById("lastName").value;
  var address = document.getElementById("address").value;

  document.getElementById("postFullName").innerHTML = firstName + " " + lastName;
  document.getElementById("postAddress").innerHTML = address;

  var age = parseInt(document.getElementById("age")).value;
  var phoneNumber = parseInt(document.getElementById("phoneNumber")).value;

  var numberArray = [];
  numberArray.push(age, phoneNumber); 

  for (var i = 0; i < numberArray.length; i++) {
    console.log(numberArray[i]);

    if (var numberArray[i] === "number"  numberArray[i] <= 100) {
      document.getElementById("postFullName").innerHTML += "Age: " + age;
    } 
    else if (var numberArray[i] === "number" numberArray[i] > 100) {
      document.getElementById("postAddress").innerHTML += "Phone Number: " + phoneNumber;
    }
  }
}
