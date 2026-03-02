# 📄 Professional Invoice Generator

A professional, fully responsive, client-side Invoice Generator built with HTML, CSS, and Vanilla JavaScript. Features real-time calculations, auto-save capabilities, and pixel-perfect PDF printing. 

Perfect for freelancers, small businesses, and agencies looking to generate quick, clean, and customizable invoices directly from their web browser without any server-side processing.

## ✨ Key Features

* **⚡ Real-Time Calculations:** Instantly calculates line-item totals, subtotals, configurable taxes, discounts, and final balance due as you type.
* **💾 Auto-Save (Local Storage):** Never lose your work. All inputted data, including items and uploaded logos, is automatically saved to the browser's local storage and restored on reload.
* **🖨️ Pixel-Perfect PDF Export:** Dedicated `@media print` stylesheets ensure the invoice prints perfectly on A4 paper or exports to a clean PDF, hiding UI elements (like buttons and inputs) automatically.
* **🖼️ Custom Logo Upload:** Easily upload and embed your company logo directly into the invoice (saved as Base64).
* **📱 Fully Responsive Web UI:** Mobile-friendly interface that collapses tables into readable cards on smaller screens for easy on-the-go editing.
* **👁️ Seamless Preview Mode:** Toggle between "Edit" and "Preview" modes to see exactly how the final invoice will look, automatically hiding empty fields.
* **📝 Rich Text Formatting:** Add custom bold, italic, and underlined text to the "Additional Information" section.
* **✏️ Editable Headers:** Click on table headers to rename them to suit different languages or specific billing needs.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure.
* **CSS3:** Custom styling with Google Fonts (Poppins), Flexbox/Grid layouts, and strict print-media queries.
* **Vanilla JavaScript (ES6+):** DOM manipulation, event handling, real-time math, and `localStorage` integration without any heavy external frameworks.

## 🚀 Getting Started

Since this is a fully client-side application, no server or build process is required.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ayeshmantha2002/Professional-Invoice-Generator.git
    ```
2.  **Open the application:**
    Simply open the `index.html` file in any modern web browser.
    *Alternatively, host it using GitHub Pages, Netlify, or Vercel for live access.*

## 💡 How to Use

1.  **Fill Details:** Enter your company details, customer information, and invoice metadata (Dates, Payment Terms).
2.  **Upload Logo:** Click the logo placeholder to upload your company logo.
3.  **Add Items:** Click "Add Item" to add billable services or products. Adjust quantities and rates—totals will calculate automatically.
4.  **Adjust Financials:** Add any applicable discounts (%), tax rates (%), and the amount already paid.
5.  **Preview:** Click "Preview Invoice" to hide input boxes and review the clean document.
6.  **Print/Download:** Click "Print / Download PDF" to open the browser's native print dialog. Select "Save as PDF" to generate the final file.

## 🤝 Contributing


Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](../../issues) if you want to contribute.

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---
Developed with ❤️ by Sameera Ayeshmantha.
