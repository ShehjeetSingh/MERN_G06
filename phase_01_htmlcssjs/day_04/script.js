// Grab references to the elements we need
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const emailInput = document.getElementById("emailInput");
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#userTable tbody");

// Runs when "Add User" is clicked
function addUser() {
  // .value gives the text typed in the input; .trim() removes extra spaces
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const email = emailInput.value.trim();

  // Simple validation: all fields must be filled
  if (name === "" || age === "" || email === "") {
    alert("Please fill in all fields.");
    return; // stop here, don't add an empty row
  }

  // Create a new table row: <tr>
  const row = document.createElement("tr");

  // Create one <td> per field and put the text inside it
  const nameCell = document.createElement("td");
  nameCell.textContent = name;

  const ageCell = document.createElement("td");
  ageCell.textContent = age;

  const emailCell = document.createElement("td");
  emailCell.textContent = email;

  // Attach the cells to the row, then the row to the table body
  row.appendChild(nameCell);
  row.appendChild(ageCell);
  row.appendChild(emailCell);
  tableBody.appendChild(row);

  // Clear the inputs so the user can type the next entry
  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
  nameInput.focus(); // put the cursor back in the first box
}

// Run addUser every time the button is clicked
addBtn.addEventListener("click", addUser);