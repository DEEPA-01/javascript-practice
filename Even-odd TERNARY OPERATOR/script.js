let num = parseInt(prompt("Enter a number: "));

if(isNaN(num)) {
    alert("Enter a valid number");
} else {

    let result = (num % 2 ===0) ? "Even number✅" : "Odd number❌";

    alert("Result: " + result);
}