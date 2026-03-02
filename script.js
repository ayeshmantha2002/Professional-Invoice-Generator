// Local Storage: Save Data
function saveToLocalStorage() {
  const data = {
    invoiceNumber: document.getElementById("invoice-number-input").value,
    companyName: document.getElementById("company-name").value,
    companyAddress: document.getElementById("company-address").value,
    date: document.getElementById("date").value,
    paymentTerms: document.getElementById("payment-terms").value,
    dueDate: document.getElementById("due-date").value,
    customerName: document.getElementById("customer-name").value,
    customerAddress: document.getElementById("customer-address").value,
    amountPaid: document.getElementById("amount-paid-input").value,
    discount: document.getElementById("discount-input").value,
    tax: document.getElementById("tax-input").value,
    additionalInfo: document.getElementById("additional-infomation").value,
    logo: document.getElementById("logo").src,
    items: [],
  };

  const rows = document.querySelectorAll("#invoice-table tbody tr");
  rows.forEach((row) => {
    data.items.push({
      description: row.querySelector(".description").value,
      quantity: row.querySelector(".quantity").value,
      unitPrice: row.querySelector(".unit-price").value,
    });
  });

  localStorage.setItem("invoiceData", JSON.stringify(data));
}

// Local Storage: Load Data
function loadFromLocalStorage() {
  const savedData = localStorage.getItem("invoiceData");
  if (savedData) {
    const data = JSON.parse(savedData);

    const setValue = (id, value) => {
      const el = document.getElementById(id);
      if (el && value !== undefined) {
        el.value = value;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    };

    setValue("invoice-number-input", data.invoiceNumber);
    setValue("company-name", data.companyName);
    setValue("company-address", data.companyAddress);
    setValue("date", data.date);
    setValue("payment-terms", data.paymentTerms);
    setValue("due-date", data.dueDate);
    setValue("customer-name", data.customerName);
    setValue("customer-address", data.customerAddress);
    setValue("amount-paid-input", data.amountPaid);
    setValue("discount-input", data.discount);
    setValue("tax-input", data.tax);
    setValue("additional-infomation", data.additionalInfo);

    if (data.logo && data.logo !== "placeholder.svg") {
      document.getElementById("logo").src = data.logo;
    }

    if (data.items && data.items.length > 0) {
      const tbody = document.querySelector("#invoice-table tbody");
      tbody.innerHTML = ""; // Clear default row

      data.items.forEach((item) => {
        document.getElementById("add-item").click(); // Trigger row creation
        const lastRow = tbody.lastElementChild;
        lastRow.querySelector(".description").value = item.description;
        lastRow.querySelector(".quantity").value = item.quantity;
        lastRow.querySelector(".unit-price").value = item.unitPrice;

        // Trigger inputs to calculate totals
        lastRow
          .querySelector(".unit-price")
          .dispatchEvent(new Event("input", { bubbles: true }));
        lastRow
          .querySelector(".description")
          .dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
  }
}

// Add Item Row
document.getElementById("add-item").addEventListener("click", function () {
  const table = document
    .getElementById("invoice-table")
    .getElementsByTagName("tbody")[0];
  const row = table.insertRow();
  row.innerHTML = `
      <td>
        <input type="text" placeholder="Item Description" class="description input-field">
        <span class="description-display print-text"></span>
      </td>
      <td>
        <input type="number" value="1" class="quantity input-field">
        <span class="quantity-display print-text">1</span>
      </td>
      <td>
        <input type="number" value="0" class="unit-price input-field">
        <span class="unit-price-display print-text">0</span>
      </td>
      <td class="total" data-value="0">LKR 0.00</td>
      <td class="remove-col no-print"><button class="remove-item">Remove</button></td>
  `;

  row.querySelector(".remove-item").addEventListener("click", function () {
    row.remove();
    updateTotal();
    saveToLocalStorage(); // Auto-save on remove
  });
  saveToLocalStorage(); // Auto-save on add
});

// Live Sync inputs to their respective spans & calculate totals
document
  .getElementById("invoice-table")
  .addEventListener("input", function (e) {
    const row = e.target.closest("tr");

    if (e.target.classList.contains("description")) {
      row.querySelector(".description-display").innerText = e.target.value;
    }

    if (
      e.target.classList.contains("quantity") ||
      e.target.classList.contains("unit-price")
    ) {
      if (e.target.classList.contains("quantity"))
        row.querySelector(".quantity-display").innerText = e.target.value;
      if (e.target.classList.contains("unit-price"))
        row.querySelector(".unit-price-display").innerText = e.target.value;

      updateRowTotal(row);
      updateTotal();
    }
  });

function updateRowTotal(row) {
  const quantity = parseFloat(row.querySelector(".quantity").value) || 0;
  const unitPrice = parseFloat(row.querySelector(".unit-price").value) || 0;
  const total = quantity * unitPrice;

  const totalCell = row.querySelector(".total");
  totalCell.setAttribute("data-value", total); // Store raw value
  totalCell.innerText = `LKR ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function updateTotal() {
  const rows = document.querySelectorAll("#invoice-table tbody tr");
  let subtotal = 0;

  rows.forEach((row) => {
    const rowTotal =
      parseFloat(row.querySelector(".total").getAttribute("data-value")) || 0;
    subtotal += rowTotal;
  });

  const discountPercentage =
    parseFloat(document.getElementById("discount-input").value) || 0;
  const taxPercentage =
    parseFloat(document.getElementById("tax-input").value) || 0;
  const amountPaid =
    parseFloat(document.getElementById("amount-paid-input").value) || 0;

  const discount = (subtotal * discountPercentage) / 100;
  const tax = ((subtotal - discount) * taxPercentage) / 100;
  const total = subtotal - discount + tax;
  const balanceDue = total - amountPaid;

  const setTotalUI = (id, value) => {
    const el = document.getElementById(id);
    el.setAttribute("data-value", value);
    el.innerText = value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  setTotalUI("subtotal", subtotal);
  setTotalUI("discount", discount);
  setTotalUI("tax", tax);
  setTotalUI("invoice-total", total);
  setTotalUI("balance-due", balanceDue);
  setTotalUI("amount-paid", amountPaid);
}

document
  .getElementById("invoice-number-input")
  .addEventListener("input", function () {
    const invoiceNumberDisplay = document.getElementById("hash-number");
    if (invoiceNumberDisplay) {
      invoiceNumberDisplay.innerText = "# " + this.value;
    }
  });

// Sync top level inputs to their display elements
const inputElements = document.querySelectorAll(
  ".invoice-inputs input:not([type='file']):not(#amount-paid-input):not(#discount-input):not(#tax-input), .invoice-inputs textarea",
);

inputElements.forEach((input) => {
  input.addEventListener("input", function () {
    const displayElement = document.getElementById(input.id + "-display");
    if (displayElement) {
      if (input.type === "date") {
        displayElement.innerText = formatDateString(input.value);
      } else {
        displayElement.innerText = input.value;
      }
    }
  });
});

document.getElementById("logo-upload").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      document.getElementById("logo").src = event.target.result;
      saveToLocalStorage(); // Save logo
    };
    reader.readAsDataURL(file);
  }
});

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateString(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const day = date.getDate();
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  return `${month}-${day}-${year}`;
}

// Text formatting buttons
const formatText = (tag) => {
  const textarea = document.getElementById("additional-infomation");
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  if (start !== end) {
    const selectedText = textarea.value.substring(start, end);
    const beforeText = textarea.value.substring(0, start);
    const afterText = textarea.value.substring(end);

    if (
      selectedText.startsWith(`<${tag}>`) &&
      selectedText.endsWith(`</${tag}>`)
    ) {
      const unformattedText = selectedText.slice(
        tag.length + 2,
        -(tag.length + 3),
      );
      textarea.value = beforeText + unformattedText + afterText;
    } else {
      textarea.value =
        beforeText + `<${tag}>` + selectedText + `</${tag}>` + afterText;
    }
    document.getElementById("additional-infomation-display").innerHTML =
      textarea.value.replace(/\n/g, "<br>");
    saveToLocalStorage(); // Save formatting changes
  }
};

document
  .getElementById("bold-text")
  .addEventListener("click", () => formatText("b"));
document
  .getElementById("italic-text")
  .addEventListener("click", () => formatText("i"));
document
  .getElementById("Underline-text")
  .addEventListener("click", () => formatText("u"));

document
  .getElementById("additional-infomation")
  .addEventListener("input", function () {
    document.getElementById("additional-infomation-display").innerHTML =
      this.value.replace(/\n/g, "<br>");
  });

// UX Fix: Preview Invoice Toggle (Hides inputs safely & Manages Empty States)
document
  .getElementById("generate-invoice")
  .addEventListener("click", function () {
    const invoice = document.getElementById("invoice");
    invoice.classList.toggle("preview-mode");

    if (invoice.classList.contains("preview-mode")) {
      this.innerText = "Edit Invoice";
      if (this.classList.contains("btn-secondary")) {
        this.classList.replace("btn-secondary", "btn-primary");
      }

      // Hide empty elements for clean UX
      document
        .querySelectorAll(".invoice-details p, .invoice-details h2")
        .forEach((el) => {
          const span = el.querySelector("span");
          if (span && span.innerText.trim() === "") {
            el.style.display = "none";
            el.classList.add("hidden-in-preview");
          }
        });
    } else {
      this.innerText = "Preview Invoice";
      if (this.classList.contains("btn-primary")) {
        this.classList.replace("btn-primary", "btn-secondary");
      }

      // Show hidden elements again
      document.querySelectorAll(".hidden-in-preview").forEach((el) => {
        el.style.display = "";
        el.classList.remove("hidden-in-preview");
      });
    }
  });

// Print / Download PDF
document.getElementById("download-pdf").addEventListener("click", function () {
  window.print();
});

// Editable table headers
const headers = document.querySelectorAll("th.editable");
headers.forEach((header) => {
  header.addEventListener("click", function () {
    if (document.getElementById("invoice").classList.contains("preview-mode"))
      return; // Disable edit in preview

    const currentText = header.innerText;
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.style.width = "100px";

    const saveHeader = () => {
      header.innerText = input.value;
    };

    input.addEventListener("blur", saveHeader);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") saveHeader();
    });

    header.innerText = "";
    header.appendChild(input);
    input.focus();
  });
});

// Logo click event
document.getElementById("logo").addEventListener("click", function () {
  document.getElementById("logo-upload").click();
});

// Initial remove items binding
document.querySelectorAll(".remove-item").forEach((button) => {
  button.addEventListener("click", function () {
    button.parentElement.parentElement.remove();
    updateTotal();
    saveToLocalStorage();
  });
});

// Trigger save on ANY input change inside the invoice
document
  .getElementById("invoice")
  .addEventListener("input", saveToLocalStorage);
document
  .getElementById("invoice")
  .addEventListener("change", saveToLocalStorage);

// Load data when page loads
window.addEventListener("DOMContentLoaded", loadFromLocalStorage);

// Real-time calculation for Discount, Tax, and Amount Paid
document
  .getElementById("discount-input")
  .addEventListener("input", updateTotal);
document.getElementById("tax-input").addEventListener("input", updateTotal);
document
  .getElementById("amount-paid-input")
  .addEventListener("input", updateTotal);
