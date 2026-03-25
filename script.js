// Select elements from the page (DOM)
const display = document.getElementById("count"); // number display
const reduce = document.getElementById("decrease"); // "-" button
const addd = document.getElementById("increase"); // "+" button
const clear = document.getElementById("reset"); // reset button



// ----------------------
// Local Storage Logic
// ----------------------

// Get saved count from localStorage
// parseInt converts string → number
// if nothing exists (null), default to 0
let count = parseInt(localStorage.getItem('count')) || 0;

// Function to update UI + save data
function updateDisplay() {
    display.textContent = count; // update number on screen

    // Save current count so it persists after refresh
    localStorage.setItem('count', count);

    // Change color depending on value
    if (count == 0){
        display.style.color = 'green'
    }
    else {
        display.style.color = 'black'
    }
}

// "+" button → increase count
addd.addEventListener("click", () => {
    count += 1; // increment
    updateDisplay(); // update UI + save
})

// "-" button → decrease count
reduce.addEventListener("click", () => {
    count -= 1; // decrement

    // Prevent negative numbers
    if (count <= 0){
        count = 0;
    }

    updateDisplay(); // update UI + save
})

// "Reset" button → reset count
clear.addEventListener("click", () => {
    count = 0; // reset to 0
    updateDisplay(); // update UI + save
})

// Run once when page loads to display saved value
updateDisplay();