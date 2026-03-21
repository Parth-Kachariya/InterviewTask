// Get All Customer Details
const customerName = document.getElementById("customerName");
const customerAddress = document.getElementById("customerAddress");
const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");

// Get All Product Details
const itemName = document.getElementById("itemName");
const quantity = document.getElementById("quantity");
const price = document.getElementById("price");
const discount = document.getElementById("discount");

// Get Table Body
const invoiceBody = document.getElementById("invoiceBody");

// Get Total Section
const subtotal = document.getElementById("subtotal");
const totalDiscount = document.getElementById("totalDiscount");
const tax = document.getElementById("tax");
const grandTotal = document.getElementById("grandTotal");

// Initialize Totals
let totalSubtotal = 0;
let totalDiscountValue = 0;
let totalTax = 0;
let totalGrandTotal = 0;

// Save data
function saveToLocalStorage() {
  const invoiceData = {
    customerName: customerName.value,
    customerAddress: customerAddress.value,
    invoiceNumber: invoiceNumber.value,
    invoiceDate: invoiceDate.value,
    items: invoiceBody.innerHTML,
    totals: {
      subtotal: totalSubtotal,
      discount: totalDiscountValue,
      tax: totalTax,
      grandTotal: totalGrandTotal,
    },
  };

  localStorage.setItem("invoiceData", JSON.stringify(invoiceData));
}

// Load data on refresh
function loadFromLocalStorage() {
  const data = JSON.parse(localStorage.getItem("invoiceData"));
  if (!data) return;

  customerName.value = data.customerName;
  customerAddress.value = data.customerAddress;
  invoiceNumber.value = data.invoiceNumber;
  invoiceDate.value = data.invoiceDate;

  invoiceBody.innerHTML = data.items;

  totalSubtotal = data.totals.subtotal;
  totalDiscountValue = data.totals.discount;
  totalTax = data.totals.tax;
  totalGrandTotal = data.totals.grandTotal;

  subtotal.textContent = totalSubtotal.toFixed(2);
  totalDiscount.textContent = totalDiscountValue.toFixed(2);
  tax.textContent = totalTax.toFixed(2);
  grandTotal.textContent = totalGrandTotal.toFixed(2);
}

// save
[
  customerName,
  customerAddress,
  invoiceNumber,
  invoiceDate,
  itemName,
  quantity,
  price,
  discount,
].forEach((input) => {
  input.addEventListener("input", saveToLocalStorage);
});


// Reset Invoice
function resetInvoice() {
  customerName.value = "";
  customerAddress.value = "";
  invoiceNumber.value = "";
  invoiceDate.value = "";

  itemName.value = "";
  quantity.value = "";
  price.value = "";
  discount.value = "";

  invoiceBody.innerHTML = "";

  totalSubtotal = 0;
  totalDiscountValue = 0;
  totalTax = 0;
  totalGrandTotal = 0;

  subtotal.textContent = "0.00";
  totalDiscount.textContent = "0.00";
  tax.textContent = "0.00";
  grandTotal.textContent = "0.00";

  localStorage.removeItem("invoiceData");
}

// Clear Form
function ClearForm() {
  if (
    itemName.value == "" &&
    quantity.value == "" &&
    price.value == "" &&
    discount.value == "" &&
    customerName.value == "" &&
    customerAddress.value == "" &&
    invoiceNumber.value == "" &&
    invoiceDate.value == ""
  ) {
    alert("the Form is Already empty");
    return;
  } else {
    itemName.value = "";
    quantity.value = "";
    price.value = "";
    discount.value = "";

    customerName.value = "";
    customerAddress.value = "";
    invoiceNumber.value = "";
    invoiceDate.value = "";

    localStorage.removeItem("invoiceData");
  }
}

// Remove Item
function removeItem(element) {
  const row = element.parentElement.parentElement;

  const itemSubtotal = parseFloat(
    row.children[4].textContent.replace("₹ ", "")
  );

  const itemDiscount = discount.value
    ? (itemSubtotal * discount.value) / 100
    : 0;

  const itemTax = (itemSubtotal - itemDiscount) * 0.18;
  const itemGrandTotal = itemSubtotal - itemDiscount + itemTax;

  totalSubtotal -= itemSubtotal;
  totalDiscountValue -= itemDiscount;
  totalTax -= itemTax;
  totalGrandTotal -= itemGrandTotal;

  subtotal.textContent = totalSubtotal.toFixed(2);
  totalDiscount.textContent = totalDiscountValue.toFixed(2);
  tax.textContent = totalTax.toFixed(2);
  grandTotal.textContent = totalGrandTotal.toFixed(2);

  row.remove();

  saveToLocalStorage();

  if (totalGrandTotal <= 0) {
    resetInvoice();
  }
}

// Add Item
function addItem() {
  if (!itemName.value || !quantity.value || !price.value) {
    alert("Please fill in all required fields");
    return;
  }

  const itemSubtotal = quantity.value * price.value;

  const itemDiscount = discount.value
    ? (itemSubtotal * discount.value) / 100
    : 0;

  const itemTax = (itemSubtotal - itemDiscount) * 0.18;
  const itemGrandTotal = itemSubtotal - itemDiscount + itemTax;

  totalSubtotal += itemSubtotal;
  totalDiscountValue += itemDiscount;
  totalTax += itemTax;
  totalGrandTotal += itemGrandTotal;

  subtotal.textContent = totalSubtotal.toFixed(2);
  totalDiscount.textContent = totalDiscountValue.toFixed(2);
  tax.textContent = totalTax.toFixed(2);
  grandTotal.textContent = totalGrandTotal.toFixed(2);

  const row = document.createElement("tr");
  row.classList.add("bg-white");

  row.innerHTML = `
    <td class="border p-2 text-center">${itemName.value}</td>
    <td class="border p-2 text-center">${quantity.value}</td>
    <td class="border p-2 text-center">₹ ${parseFloat(price.value).toFixed(2)}</td>
    <td class="border p-2 text-center">${discount.value ? discount.value + "%" : "0%"}</td>
    <td class="border p-2 text-center">₹ ${itemSubtotal.toFixed(2)}</td>
    <td class="border p-2 text-center">
      <i class="fa-solid fa-trash text-red-500 cursor-pointer" onclick="removeItem(this)"></i>
    </td>
  `;

  invoiceBody.appendChild(row);

  itemName.value = "";
  quantity.value = "";
  price.value = "";
  discount.value = "";

  saveToLocalStorage();
}

// Print
function printInvoice() {
  window.print();

  customerName.value = "";
  customerAddress.value = "";
  invoiceNumber.value = "";
  invoiceDate.value = "";
}

// Load on page start
window.onload = loadFromLocalStorage;