// ====== BORROW FORM HANDLER ======
document.addEventListener("DOMContentLoaded", function () {
  const borrowForm = document.getElementById("borrowForm");
  const message = document.getElementById("message");

  if (borrowForm) {
    borrowForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const equipmentName = document.getElementById("equipment").value;
      if (!equipmentName) return;

      // Save record
      saveBorrowRecord(equipmentName);

      message.textContent = `${equipmentName} borrowed successfully!`;

      // Reset form
      borrowForm.reset();
    });
  }

  // ====== LOAD BORROW HISTORY ======
  const historyContainer = document.getElementById("historyContainer");
  const noRecords = document.getElementById("noRecords");

  if (historyContainer) {
    const borrowHistory = JSON.parse(localStorage.getItem("borrowHistory")) || [];

    if (borrowHistory.length === 0) {
      noRecords.style.display = "block";
    } else {
      noRecords.style.display = "none";

      borrowHistory.forEach(record => {
        const recordDiv = document.createElement("div");
        recordDiv.classList.add("record");

        recordDiv.innerHTML = `
          <p><strong>Equipment:</strong> ${record.equipment}</p>
          <p><strong>Date Borrowed:</strong> ${record.date}</p>
          <p><strong>Status:</strong> ${record.status}</p>
        `;

        historyContainer.appendChild(recordDiv);
      });
    }
  }
});

// ====== SAVE FUNCTION ======
function saveBorrowRecord(equipmentName) {
  const borrowHistory = JSON.parse(localStorage.getItem("borrowHistory")) || [];

  const newRecord = {
    equipment: equipmentName,
    date: new Date().toLocaleDateString(),
    status: "Borrowed"
  };

  borrowHistory.push(newRecord);
  localStorage.setItem("borrowHistory", JSON.stringify(borrowHistory));
}
