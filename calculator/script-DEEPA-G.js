let num1 =parseFloat(prompt("ENter a num1: "));
// prompt() shows a popup and takes input from user.
// prompt() always returns string.
// parseFloat() converts that string into a number (decimal allowed).
// The value is stored in variable num1.
let num2 =parseFloat(prompt("Enter a num2: "));
let operator = prompt("Enter operator (+, -, *, /):");
// Takes operator input from user.
// Stored as a string.
// Example values: "+", "-", "*", "/"
// No need to convert because operators are strings.

let result;
// Declares a variable named result.No value assigned yet.It will store the final answer after calculation.
if (isNaN(num1) || isNaN(num2)) {
    // isNaN() checks whether a value is Not a Number.
    alert("Enter valid numbers");
}else {
    switch(operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1  - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            result = num2 !==0 ? num1/num2: "cannot divide by zero";
            break;

        default:
                result ="Invalid Operator"
    }

    alert("Result: " + result);
}