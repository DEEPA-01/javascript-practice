function calculate(operator) {
    let num1 = Number(document.getElementById("num1").value)
    // Number() converts text to number Stored in num1.
    let num2 = Number(document.getElementById("num2").value)
     let result;    // Variable to store final answer.

    if(operator === "+") {
        result = num1 + num2;
    } else if(operator === "-") {
        result = num1 -num2;
    }
  document.getElementById("result").innerText = "Result: " + result;   
//   Selects paragraph with id result Displays the calculated answer on screen.
}