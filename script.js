
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Get HTML elements
const addBtn = document.getElementById("add-btn");
const modal = document.getElementById("transaction-modal");
const closeBtn = document.getElementById("close-btn");
const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");
const filterType = document.getElementById("filter-type");
const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");
const clearFilters = document.getElementById("clear-filters");

// Open the form
addBtn.addEventListener("click", function() {
    modal.style.display = "flex";
});

// Close the form
closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
});
filterType.addEventListener("change", function() {
    displayTransactions();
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


const editIndex = form.dataset.editIndex;

if (editIndex !== undefined) {
    // Update existing transaction
    transactions[Number(editIndex)] = transaction;

    delete form.dataset.editIndex;
} else {
    // Add new transaction
    transactions.push(transaction);
}

// Save updated array
localStorage.setItem("transactions", JSON.stringify(transactions));

displayTransactions();
updateSummary();

// Reset form
form.reset();
modal.style.display = "none";

// Restore original form heading and button
document.querySelector(".modal-content h2").textContent = "Add Transaction";
form.querySelector("button[type='submit']").textContent = "Save Transaction";


    // Clear the form and close the modal
    form.reset();
    modal.style.display = "none";
});

// Display transactions in the table


function displayTransactions() {
    transactionList.innerHTML = "";

    const selectedFilter = filterType.value;
const fromDate = startDate.value;
const toDate = endDate.value;

    transactions.forEach(function(transaction, index) {

        // Skip transactions that don't match the filter
        if (selectedFilter !== "all" &&
            transaction.type !== selectedFilter) {
            return;
        }
        // Filter by date range
if (fromDate !== "" && transaction.date < fromDate) {
    return;
}

if (toDate !== "" && transaction.date > toDate) {
    return;
}
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = transaction.name;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;

        if (transaction.type === "income") {
            typeCell.style.color = "green";
        } else {
            typeCell.style.color = "red";
        }

        const amountCell = document.createElement("td");
        amountCell.textContent = "₹" + transaction.amount.toFixed(2);

        const actionCell = document.createElement("td");

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", function() {
            editTransaction(index);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function() {
            deleteTransaction(index);
        });
startDate.addEventListener("change", displayTransactions);

endDate.addEventListener("change", displayTransactions);

clearFilters.addEventListener("click", function() {
    filterType.value = "all";
    startDate.value = "";
    endDate.value = "";

    displayTransactions();
});
        actionCell.appendChild(editBtn);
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

function editTransaction(index) {

    const transaction = transactions[index];

    // Fill the form with existing transaction details
    document.getElementById("name").value = transaction.name;
    document.getElementById("amount").value = transaction.amount;
    document.getElementById("type").value = transaction.type;
    document.getElementById("category").value = transaction.category;
    document.getElementById("date").value = transaction.date;

    // Open the form
    modal.style.display = "flex";

    // Change form heading and button text
    document.querySelector(".modal-content h2").textContent = "Edit Transaction";
    form.querySelector("button[type='submit']").textContent = "Update Transaction";

    // Remember which transaction is being edited
    form.dataset.editIndex = index;
}
