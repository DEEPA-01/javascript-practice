function findNumbers() {
    let start = parseInt(document.getElementById("start").value);
    let end = parseInt(document.getElementById("end").value);

    let evenNumbers = "";
    let oddNumbers = "";
    let evenCount = 0;
    let oddCount = 0;


    if(isNaN(start) || isNaN(end)) {
        alert("Please enter valid numnbers")
        return;
    }

    for(let i = start ; i<=end ; i++) {

        if (i % 2 === 0) {
            evenNumbers += i + " ";
            evenCount++;
        } else {
            oddNumbers += i + " ";
            oddCount++;
        }
    }


// document.getElementById("even").innerHTML = "Even Numbers : " + evenNumbers
document.getElementById("even").innerHTML =
"Even Numbers: " + evenNumbers;

document.getElementById("odd").innerHTML = "Odd Numbers: " +oddNumbers;

document.getElementById("count").innerHTML = "Even Count: " +evenCount + " | oddCount: " + oddCount ;
}