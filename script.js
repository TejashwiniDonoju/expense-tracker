
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Get HTML elements
const addBtn = document.getElementById("add-btn");
const modal = document.getElementById("transaction-modal");
const closeBtn = document.getElementById("close-btn");
const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

// Open the form
addBtn.addEventListener("click", function() {
    modal.style.display = "flex";
});

// Close the form
closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
});

// Save a new transaction
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (name === "" || amount <= 0 || !Number.isFinite(amount) || date === "") {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        name: name,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

transactions.push(transaction);

// Save transactions in LocalStorage
localStorage.setItem("transactions", JSON.stringify(transactions));

displayTransactions();
updateSummary();

    // Clear the form and close the modal
    form.reset();
    modal.style.display = "none";
});

// Display transactions in the table

function displayTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function(transaction, index) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = transaction.name;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;

        const amountCell = document.createElement("td");
        amountCell.textContent = "₹" + transaction.amount.toFixed(2);

        // Create Delete button
        const actionCell = document.createElement("td");
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            deleteTransaction(index);
        });

        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        transactionList.appendChild(row);
    });
}


function updateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else if (transaction.type === "expense") {
            totalExpense += transaction.amount;
        }

    });

    const balance = totalIncome - totalExpense;

    document.getElementById("income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}
// Display previously saved transactions when the page loads
displayTransactions();
updateSummary();


function deleteTransaction(index) {
    transactions.splice(index, 1);

    // Update LocalStorage
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Refresh table and summary
    displayTransactions();
    updateSummary();
}
