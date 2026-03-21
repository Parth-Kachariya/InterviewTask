// Get All Customer Details
const customerName = document.getElementById("customerName");
const customerAddress = document.getElementById("customerAddress");
const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");

//Get All Product Details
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

// Reset Invoice Function
function resetInvoice() {
  // Clear Customer Details
  customerName.value = "";
  customerAddress.value = "";
  invoiceNumber.value = "";
  invoiceDate.value = "";

  // Clear Product Details
  itemName.value = "";
  quantity.value = "";
  price.value = "";
  discount.value = "";

  // Reset Table Body
  invoiceBody.innerHTML = "";

  // Reset Totals
  totalSubtotal = 0;
  totalDiscountValue = 0;
  totalTax = 0;
  totalGrandTotal = 0;

  // Update UI with new totals
  subtotal.textContent = "0.00";
  totalDiscount.textContent = "0.00";
  tax.textContent = "0.00";
  grandTotal.textContent = "0.00";
}
// addNewInvoice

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
    console.log(alert ,"the Form is Already empty");
    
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
  }
}
// Remove Item Function
function removeItem(element) {
  const row = element.parentElement.parentElement;
  const itemSubtotal = parseFloat(
    row.children[4].textContent.replace("₹ ", ""),
  );
  const itemDiscount = discount.value
    ? (itemSubtotal * discount.value) / 100
    : 0;
  const itemTax = (itemSubtotal - itemDiscount) * 0.18;
  const itemGrandTotal = itemSubtotal - itemDiscount + itemTax;

  // Update Totals
  totalSubtotal -= itemSubtotal;
  totalDiscountValue -= itemDiscount;
  totalTax -= itemTax;
  totalGrandTotal -= itemGrandTotal;

  // Update UI with new totals
  subtotal.textContent = totalSubtotal.toFixed(2);
  totalDiscount.textContent = totalDiscountValue.toFixed(2);
  tax.textContent = totalTax.toFixed(2);
  grandTotal.textContent = totalGrandTotal.toFixed(2);

  // Remove the row from the table
  row.remove();

  // if all value is zero then reset the invoice
  if (totalGrandTotal <= 0) {
    resetInvoice();
  }
}

// Add Item Function
function addItem() {
  // Validate Inputs
  if (!itemName.value || !quantity.value || !price.value) {
    alert("Please fill in all required fields");
    return;
  }

  // Calculate Values
  const itemSubtotal = quantity.value * price.value;
  const itemDiscount = discount.value
    ? (itemSubtotal * discount.value) / 100
    : 0;
  const itemTax = (itemSubtotal - itemDiscount) * 0.18;
  const itemGrandTotal = itemSubtotal - itemDiscount + itemTax;

  // Update Totals
  totalSubtotal += itemSubtotal;
  totalDiscountValue += itemDiscount;
  totalTax += itemTax;
  totalGrandTotal += itemGrandTotal;

  // Update UI with new totals
  subtotal.textContent = totalSubtotal.toFixed(2);
  totalDiscount.textContent = totalDiscountValue.toFixed(2);
  tax.textContent = totalTax.toFixed(2);
  grandTotal.textContent = totalGrandTotal.toFixed(2);

  // Create Table Row
  const row = document.createElement("tr");
  row.classList.add("bg-white");
  row.innerHTML = `
        <td class="border p-2 text-center">${itemName.value}</td>
        <td class="border p-2 text-center">${quantity.value}</td>
        <td class="border p-2 text-center">₹ ${parseFloat(price.value).toFixed(2)}</td>
        <td class="border p-2 text-center">${discount.value ? discount.value + "%" : "0%"}</td>
        <td class="border p-2 text-center">₹ ${itemSubtotal.toFixed(2)}</td>
        <td class="border p-2 text-center"> <i class="fa-solid fa-trash text-red-500 cursor-pointer" onclick="removeItem(this), row.remove()"></i> </td>
    `;
  invoiceBody.appendChild(row);

  // Clear Input Fields
  itemName.value = "";
  quantity.value = "";
  price.value = "";
  discount.value = "";
}

// Save Invoice as PDF
function printInvoice() {
  window.print();

  customerName.value = "";
  customerAddress.value = "";
  invoiceNumber.value = "";
  invoiceDate.value = "";
}
