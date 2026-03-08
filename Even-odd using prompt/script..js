let start = parseInt(prompt("ENter start no."));  
let end = parseInt(prompt("Enter end number."));
// prompt() takes input  and parseInt() converts string → number


if (isNaN(start) || isNaN(end)) {     //If user enters letters → show error.
    alert("Please enter valid numbers");
} else {
    let evenNumbers = "";
    let oddNumbers = "";
    let evenCount = 0;      //These variables count how many even and odd numbers appear.
    let oddCount = 0;

    console.log("Even Numbers: ");

    for(let i = start; i<=end ; i++) {    //Start from start and Continue until end Increase by 1 each time
        if (i % 2 === 0) {               //% gives remainder and If remainder is 0 → Even Otherwise → Odd
            evenNumbers += i + " ";
            evenCount ++ ;         //++ increases value by 1.
        } else {
           oddNumbers += i + " ";
            oddCount++;           //++ increases value by 1.
        }
    }
    console.log("Even Numbers: " +evenNumbers);
    console.log("Odd Numbers: " +oddNumbers);

    console.log("Total Even Numbers: " +evenCount);
    console.log("Total Odd Numbers: " + oddCount);
    alert ("Check console for output");
}