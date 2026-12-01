const loading = document.querySelector("#loading");
const error = document.querySelector("#error");
const table = document.querySelector("#userTable");
const tbody = table.querySelector("tbody");
const retryBtn = document.querySelector("#retryBtn");

async function loadUsers() {
  loading.hidden = false;
  loading.textContent = "Loading data...";
  error.textContent = "";
  retryBtn.hidden = true;
  table.hidden = true;
  tbody.replaceChildren();

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Failed to fetch data. Please try again.");
    const users = await response.json();

    users.forEach((user) => {
      const row = document.createElement("tr");
      [user.id, user.name, user.username, user.email].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });

    table.hidden = false;
    loading.hidden = true;
  } catch (err) {
    loading.hidden = true;
    error.textContent = `Error: ${err.message}`;
    retryBtn.hidden = false;
  }
}
retryBtn.addEventListener("click", loadUsers);
loadUsers();
