function calculate(num1 , num2 , operator) {

    // A function is a reusable block of code that performs a specific task.

// Here:

// calculate is the function name.

// It performs mathematical operations.
// =============================================================================
// 2️⃣ Parameters (num1, num2, operator)

// Parameters are variables defined inside function parentheses.
// They receive values when function is called.
// Example:
// calculate(5, 3, "+")

// Here:

// num1 = 5, num2 = 3 ,operator = "+"
    
    if(isNaN(num1) || isNaN(num2)){
        return "Invalid Numbers";
}

switch(operator) {

    case "+":
        return num1 + num2;

    case "-":
        return num1 - num2;

    case "*":
        return num1* num2;
    
    case "/":
        return num2 !==0 ? num1/num2 : "Cannot divide by zero";
    
    default:
        return "Invalid Operator";

}
}

    let num1 = parseFloat(prompt("Enter num1: "));
    let num2 = parseFloat(prompt("Enter num2: "));
    let operator = prompt("ENter operator (+,-,/,*):");

    let result = calculate(num1,num2,operator);

    alert("Result: " +result);



    // 3️⃣ Return Value
// return num1 + num2;
// return sends value back to where the function was called.
// Example: let result = calculate(5, 3, "+");
// The returned value gets stored inside result.