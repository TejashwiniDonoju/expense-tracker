
console.log("Expense Tracker Application Started!");

// Get HTML elements

const addBtn = document.getElementById("add-btn");
const modal = document.getElementById("transaction-modal");
const closeBtn = document.getElementById("close-btn");

// Open the form

addBtn.addEventListener("click", function() {
    modal.style.display = "flex";
});

// Close the form

closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
});
