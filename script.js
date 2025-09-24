document.addEventListener("DOMContentLoaded", () => {
  const borrowForm = document.getElementById("borrowForm");
  const returnForm = document.getElementById("returnForm"); // if return form exists
  const loggedInUsername = localStorage.getItem("loggedInUser");
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex(u => u.username === loggedInUsername);
  
  if (loggedInUsername && userIndex === -1) {
    alert("User not found. Please log in again.");
    window.location.href = "login.html";
  }
  
  // ----- BORROW FORM -----
  if (borrowForm) {
    borrowForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const equipmentInput = document.getElementById("equipment");
      const conditionInput = document.getElementById("condition");
      const customConditionInput = document.getElementById("customCondition");
      
      let isValid = true;
      
      if (!equipmentInput.value.trim()) {
        equipmentInput.setCustomValidity("Please enter the equipment name.");
        isValid = false;
      } else equipmentInput.setCustomValidity("");
      
      if (!conditionInput.value) {
        conditionInput.setCustomValidity("Please select the equipment condition.");
        isValid = false;
      } else if (conditionInput.value === "Other" && !customConditionInput.value.trim()) {
        customConditionInput.setCustomValidity("Please specify the condition if 'Other' is selected.");
        isValid = false;
      } else {
        conditionInput.setCustomValidity("");
        customConditionInput.setCustomValidity("");
      }
      
      if (!isValid) {
        borrowForm.reportValidity();
        return;
      }
      
      let condition = conditionInput.value === "Other" ? customConditionInput.value.trim() : conditionInput.value;
      
      const now = new Date();
      const timestamp = `${now.toLocaleDateString()} (${now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})})`;
      
      const newRecord = {
        equipment: equipmentInput.value.trim(),
        condition: condition,
        timestamp: timestamp
      };
      
      // Save borrowed item in user
      if (!users[userIndex].borrowedItems) users[userIndex].borrowedItems = [];
      users[userIndex].borrowedItems.push(newRecord);
      
      localStorage.setItem("users", JSON.stringify(users));
      
      alert("Borrow record saved successfully!");
      borrowForm.reset();
    });
  }
  
  // ----- RETURN FORM -----
  if (returnForm) {
    returnForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const returnInput = document.getElementById("returnEquipment");
      const conditionInput = document.getElementById("returnCondition");
      const customConditionInput = document.getElementById("customReturnCondition");
      
      if (!returnInput.value.trim()) {
        alert("Please select equipment to return.");
        return;
      }
      
      let condition = conditionInput.value === "Other" ? customConditionInput.value.trim() : conditionInput.value;
      if (conditionInput.value === "Other" && condition === "") {
        alert("Please specify the equipment condition.");
        customConditionInput.focus();
        return;
      }
      
      const now = new Date();
      const timestamp = `${now.toLocaleDateString()} (${now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})})`;
      
      const returnRecord = { equipment: returnInput.value.trim(), condition: condition, timestamp: timestamp };
      
      // Save returned item
      if (!users[userIndex].returnedItems) users[userIndex].returnedItems = [];
      users[userIndex].returnedItems.push(returnRecord);
      
      // Remove from borrowedItems
      if (users[userIndex].borrowedItems) {
        users[userIndex].borrowedItems = users[userIndex].borrowedItems.filter(b => b.equipment !== returnInput.value.trim());
      }
      
      localStorage.setItem("users", JSON.stringify(users));
      alert("Return recorded successfully!");
      returnForm.reset();
      customConditionInput.style.display = "none";
    });
  }
  
  // ----- HAMBURGER MENU -----
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
  }
});