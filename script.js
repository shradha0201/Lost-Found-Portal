// SAVE LOST ITEM
const form = document.getElementById("lostForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const item = document.getElementById("item").value;
    const location = document.getElementById("location").value;

    const lostItem = {
      name,
      item,
      location,
      date: new Date().toLocaleDateString()
    };

    let reports = JSON.parse(localStorage.getItem("lostReports")) || [];
    reports.push(lostItem);
    localStorage.setItem("lostReports", JSON.stringify(reports));

    document.getElementById("successMsg").innerText =
      "✅ Lost item reported successfully!";

    form.reset();
  });
}

// DISPLAY LOST ITEMS
const table = document.getElementById("itemsTable");
if (table) {
  const reports = JSON.parse(localStorage.getItem("lostReports")) || [];

  reports.forEach(report => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${report.name}</td>
      <td>${report.item}</td>
      <td>${report.location}</td>
      <td>${report.date}</td>
    `;
    table.appendChild(row);
  });
}
