// 🔹 PART 3: Step-by-Step Logic

// Algorithm:

// Store correct username & password (global)

// Create function login()

// Take user input

// Ask confirmation

// Check:

// If confirmed

// AND username correct

// AND password correct

// Show result


// Global Variables
// Variables declared outside a function.
// Accessible throughout the program.
let correctUsername = "Deepa";
let correctPassword = "12345";

//function
function loginSystem() {

    let username = prompt("ENter Username");
    let password = prompt("Enter Password");

    let confirmation = confirm("Do u want to login?");

    if(confirmation && username === correctUsername && password === correctPassword) {
//         This means:
// ✔ User clicked OK
// ✔ Username matches
// ✔ Password matches
// If ANY condition fails → Login fails.
        alert("Login Successfully✅");
    } else {
        alert("Login Unsuccessfull❌");
    }

}

//function call
loginSystem();