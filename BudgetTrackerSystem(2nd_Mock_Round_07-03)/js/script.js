let expenses = [];
let editIndex = -1;

// Load data from localStorage
function loadData() {
  let data = localStorage.getItem("expenses");

  if (data) {
    expenses = JSON.parse(data);
  }

  showExpenses();
}

// Save data
function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add Expense
function addExpense() {
  let date = document.getElementById("date").value;
  let description = document.getElementById("description").value;
  let amount = document.getElementById("amount").value;

  if (date === "" || description === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  amount = Number(amount);

  if (amount <= 0) {
    alert("Amount must be greater than 0");
    return;
  }

  let expense = {
    date: date,
    description: description,
    amount: amount,
  };

  if (editIndex === -1) {
    expenses.push(expense);
  } else {
    expenses[editIndex] = expense;
    editIndex = -1;
  }

  saveData();
  showExpenses();
  clearForm();
}

function clearForm() {
  let date = (document.getElementById("date").value = "");
  let description = (document.getElementById("description").value = "");
  let amount = (document.getElementById("amount").value = "");
}

// Show expenses in table
function showExpenses() {
  let table = document.getElementById("expenseTable");
  table.innerHTML = "";

  for (let i = 0; i < expenses.length; i++) {
    let exp = expenses[i];

    table.innerHTML += `
        <tr class="border-b py-2">
        <td class=" text-center text-white text-[18px] font-semibold p-2">${exp.date}</td>
        <td class=" text-center text-white text-[18px] font-semibold p-2">${exp.description}</td>
        <td class=" text-center text-white text-[18px] font-semibold p-2">₹ ${exp.amount}</td>
        <td class=" text-center text-white text-[18px] font-semibold p-2 flex justify-evenly">
        <button class="px-4 py-2 bg-green-500 text-white font-semibold rounded-xl" onclick="editExpense(${i})">Edit</button>
        <button class="px-4 py-2 bg-red-500 text-white font-semibold rounded-xl" onclick="deleteExpense(${i})">Delete</button>
        </td>
        </tr>
        `;
  }

  calculateTotal();
}

// Calculate
function calculateTotal() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].amount;
  }

  document.getElementById("total").innerText = total.toFixed(2);
}

// Delete
function deleteExpense(index) {
  expenses.splice(index, 1);
  saveData();
  showExpenses();
}

// Edit expense
function editExpense(index) {
  let exp = expenses[index];

  document.getElementById("date").value = exp.date;
  document.getElementById("description").value = exp.description;
  document.getElementById("amount").value = exp.amount;

  editIndex = index;
}

// Reset all data
function resetAll() {
  expenses = [];
  localStorage.removeItem("expenses");
  showExpenses();
}

// print-data
function printData() {
  window.print();
}

// Sort
document.getElementById("sortOption").addEventListener("change", function () {
  let value = this.value;

  if (value === "date") {
    expenses.sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    });
  }

  if (value === "amount") {
    expenses.sort(function (a, b) {
      return a.amount - b.amount;
    });
  }

  showExpenses();
});
loadData();
