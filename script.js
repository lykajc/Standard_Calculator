//Display clicked button on screen
function appendValue(value) {
  let display = document.getElementById("display");

  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

//delete all function
function clearDisplay() {
  document.getElementById("display").value = "0";
}

//backspace function
function deleteLast() {
  let display = document.getElementById("display");

  if(display.value.length > 1){
    display.value = display.value.slice(0,-1);
  }else{
    display.value = "0";
  }
}

//equal sign
function calculate() {
  let display = document.getElementById("display");

  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

//Numpad
document.addEventListener("keydown", function (event) {
  const key = event.key;

  //for numbers
  if(!isNaN(key)){
    appendValue(key);
  }

  //operators
  else if (key === "+" || key === "-" || key === "*" || key === "/" ){
    appendValue(key);
  }
  //Decimal
  else if (key === "." ){
    appendValue(".");
  }
  //Enter
  else if (key === "Enter" || key === "="){
    event.preventDefault();
    calculate();
  }
  //Erase
  else if (key === "Backspace"){
    deleteLast();
  }
  //Clear
  else if (key === "Escape"){
    clearDisplay();
  }

});
