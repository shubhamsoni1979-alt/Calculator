
  let operators = document.querySelectorAll('.op');
  // Get display element
  const display = document.getElementById("display");

  // Add number or operator
  function press(value) {
    display.value += value;
  }

  // Clear display
  function clearScreen() {
    display.value = "";
  }

  // Calculate result
  function calculate() {
    try {
      display.value = eval(display.value);
    } catch (error) {
      display.value = "Error";
    }
  }
