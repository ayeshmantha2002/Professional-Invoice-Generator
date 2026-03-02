document.getElementById("add-item").addEventListener("click", function () {
  const table = document
    .getElementById("invoice-table")
    .getElementsByTagName("tbody")[0];
  const row = table.insertRow();
  row.innerHTML = `
                  <td><input type="text" placeholder="Item Description" class="description"></td>
                  <td><input type="number" value="1" class="quantity"></td>
                  <td><input type="number" value="0" class="unit-price"></td>
                  <td class="total">LKR 0.00</td>
                  <td><button class="remove-item">Remove</button></td>
              `;

  // Add event listener to the new remove button
  row.querySelector(".remove-item").addEventListener("click", function () {
    row.remove();
    updateTotal();
  });
});

document
  .getElementById("invoice-table")
  .addEventListener("input", function (e) {
    if (
      e.target.classList.contains("quantity") ||
      e.target.classList.contains("unit-price")
    ) {
      updateRowTotal(e.target.parentElement.parentElement);
      updateTotal();
    }
  });

function updateRowTotal(row) {
  const quantity = row.querySelector(".quantity").value;
  const unitPrice = row.querySelector(".unit-price").value;
  const total = (quantity * unitPrice).toFixed(2);
  row.querySelector(".total").innerText = `LKR ${Number(
    total
  ).toLocaleString()}`;
}

function updateTotal() {
  const rows = document.querySelectorAll("#invoice-table tbody tr");
  let subtotal = 0;
  rows.forEach((row) => {
    const rowTotal = parseFloat(
      row
        .querySelector(".total")
        .innerText.replace("LKR ", "")
        .replace(/,/g, "")
    );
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

  document.getElementById("subtotal").innerText = Number(
    subtotal.toFixed(2)
  ).toLocaleString();
  document.getElementById("discount").innerText = Number(
    discount.toFixed(2)
  ).toLocaleString();
  document.getElementById("tax").innerText = Number(
    tax.toFixed(2)
  ).toLocaleString();
  document.getElementById("invoice-total").innerText = Number(
    total.toFixed(2)
  ).toLocaleString();
  document.getElementById("balance-due").innerText = Number(
    balanceDue.toFixed(2)
  ).toLocaleString();
  document.getElementById("amount-paid").innerText = Number(
    amountPaid.toFixed(2)
  ).toLocaleString();
}

document
  .getElementById("invoice-number-input")
  .addEventListener("input", function () {
    const invoiceNumberDisplay = document.getElementById("hash-number");
    if (invoiceNumberDisplay) {
      invoiceNumberDisplay.innerText = "# " + this.value;
    } else {
      const invoiceHeader = document.querySelector(".invoice-header");
      const invoiceNumberElement = document.createElement("h2");
      invoiceNumberElement.id = "hash-number";
      invoiceNumberElement.innerText = this.value;
      invoiceHeader.appendChild(invoiceNumberElement);
    }
  });

const inputElements = document.querySelectorAll(
  ".invoice-inputs input, .invoice-inputs textarea"
);

inputElements.forEach((input) => {
  input.addEventListener("input", function () {
    const displayElement = document.getElementById(input.id + "-display");
    if (displayElement) {
      displayElement.innerText = input.value;
    }
    if (input.id === "logo-upload") {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = function (e) {
        document.getElementById("logo").src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
    updateTotal();
  });

  input.addEventListener("focus", function () {
    if (input.placeholder === "Your Company Name") {
      input.placeholder = "";
    }
    if (input.placeholder === "Company Address") {
      input.placeholder = "";
    }
  });

  input.addEventListener("blur", function () {
    if (input.value === "" && input.id === "company-name") {
      input.placeholder = "Company Name";
    }
    if (input.value === "" && input.id === "company-address") {
      input.placeholder = "Company Address";
    }
  });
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
  const date = new Date(dateString);
  const day = date.getDate();
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  return `${month}-${day}-${year}`;
}

function updateDateDisplay(inputId, displayId) {
  const input = document.getElementById(inputId);
  input.addEventListener("change", function () {
    const formattedDate = formatDateString(input.value);
    input.setAttribute("data-formatted-date", formattedDate);
    document.getElementById(displayId).textContent = formattedDate;
  });
}

updateDateDisplay("date", "date-display");
updateDateDisplay("due-date", "due-date-display");

document.getElementById("bold-text").addEventListener("click", function () {
  const textarea = document.getElementById("additional-infomation");
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  if (start !== end) {
    const selectedText = textarea.value.substring(start, end);
    const beforeText = textarea.value.substring(0, start);
    const afterText = textarea.value.substring(end);

    if (selectedText.startsWith("<b>") && selectedText.endsWith("</b>")) {
      const unboldedText = selectedText.slice(3, -4);
      textarea.value = beforeText + unboldedText + afterText;
    } else {
      textarea.value = beforeText + "<b>" + selectedText + "</b>" + afterText;
    }
  }
});

document.getElementById("italic-text").addEventListener("click", function () {
  const textarea = document.getElementById("additional-infomation");
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  if (start !== end) {
    const selectedText = textarea.value.substring(start, end);
    const beforeText = textarea.value.substring(0, start);
    const afterText = textarea.value.substring(end);

    if (selectedText.startsWith("<i>") && selectedText.endsWith("</i>")) {
      const unboldedText = selectedText.slice(3, -4);
      textarea.value = beforeText + unboldedText + afterText;
    } else {
      textarea.value = beforeText + "<i>" + selectedText + "</i>" + afterText;
    }
  }
});

document
  .getElementById("Underline-text")
  .addEventListener("click", function () {
    const textarea = document.getElementById("additional-infomation");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start !== end) {
      const selectedText = textarea.value.substring(start, end);
      const beforeText = textarea.value.substring(0, start);
      const afterText = textarea.value.substring(end);

      if (selectedText.startsWith("<u>") && selectedText.endsWith("</u>")) {
        const unboldedText = selectedText.slice(3, -4);
        textarea.value = beforeText + unboldedText + afterText;
      } else {
        textarea.value = beforeText + "<u>" + selectedText + "</u>" + afterText;
      }
    }
  });

document
  .getElementById("generate-invoice")
  .addEventListener("click", function () {
    document.getElementById("additional-infomation-display").innerHTML =
      document
        .getElementById("additional-infomation")
        .value.replace(/\n/g, "<br>");
    const rows = document.querySelectorAll("#invoice-table tbody tr");
    rows.forEach((row) => {
      const description = row.querySelector(".description").value;
      row.querySelector(".description").parentElement.innerText = description;
      const quantity = row.querySelector(".quantity").value;
      row.querySelector(".quantity").parentElement.innerText = quantity;
      const unitPrice = row.querySelector(".unit-price").value;
      row.querySelector(".unit-price").parentElement.innerText = unitPrice;
    });
    updateTotal();
  });

document.getElementById("download-pdf").addEventListener("click", function () {
  const invoiceElement = document.getElementById("invoice");

  // Hide buttons and inputs for PDF generation
  document
    .querySelectorAll("input, button, .invoice-inputs")
    .forEach((element) => {
      element.style.display = "none";
    });

  // Hide the "Remove" column for PDF generation
  document
    .querySelectorAll(
      "#invoice-table th:last-child, #invoice-table td:last-child"
    )
    .forEach((element) => {
      element.style.display = "none";
    });

  // Remove style.css and apply pdf.css
  const styleLink = document.querySelector('link[href="style.css"]');
  if (styleLink) {
    styleLink.remove();
  }

  const pdfStyleLink = document.createElement("link");
  pdfStyleLink.rel = "stylesheet";
  pdfStyleLink.href = "pdf.css";
  document.head.appendChild(pdfStyleLink);

  // Wait for the CSS to load before generating the PDF
  pdfStyleLink.onload = () => {
    html2canvas(invoiceElement, { scale: 2, backgroundColor: "#fff" }).then(
      (canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        let imgProps = pdf.getImageProperties(imgData);
        let imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
          heightLeft -= pdfHeight;
        }

        pdf.save("invoice.pdf");

        // Show buttons and inputs again
        document.querySelectorAll("input, button").forEach((element) => {
          element.style.display = "";
        });

        // Show the "Remove" column again
        document
          .querySelectorAll(
            "#invoice-table th:last-child, #invoice-table td:last-child"
          )
          .forEach((element) => {
            element.style.display = "";
          });

        // Remove the pdf.css link and re-apply style.css
        document.head.removeChild(pdfStyleLink);
        document.head.appendChild(styleLink);
      }
    );
  };
});

// Editable table headers
const headers = document.querySelectorAll("th.editable");

headers.forEach((header) => {
  header.addEventListener("click", function () {
    const currentText = header.innerText;
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.style.width = "100px";
    input.addEventListener("blur", function () {
      header.innerText = input.value;
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        header.innerText = input.value;
        header.removeChild(input);
      }
    });
    header.innerText = "";
    header.appendChild(input);
    input.focus();
  });
});

// Logo click event to trigger file input
document.getElementById("logo").addEventListener("click", function () {
  document.getElementById("logo-upload").click();
});

// Remove item functionality
document.querySelectorAll(".remove-item").forEach((button) => {
  button.addEventListener("click", function () {
    button.parentElement.parentElement.remove();
    updateTotal();
  });
});
