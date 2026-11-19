const BASE_URL = "https://crudcrud.com/api/2c41568df77043fa92d47a149750bcf4";
const TABLES = ["table1", "table2", "table3"];

// ── Fetch all orders on page load ────────────────────────────
async function fetchAllOrders() {
  for (const table of TABLES) {
    try {
      const res = await axios.get(`${BASE_URL}/${table}`);
      res.data.forEach(order => renderOrder(table, order));
    } catch (err) {
      console.error(`Error fetching ${table}:`, err);
    }
  }
}

// ── Add a new order ──────────────────────────────────────────
async function addOrder() {
  const price = document.getElementById("priceInput").value.trim();
  const dish = document.getElementById("dishInput").value.trim();
  const table = document.getElementById("tableSelect").value;

  if (!price || !dish) {
    alert("Please enter both a price and a dish name.");
    return;
  }

  try {
    const res = await axios.post(`${BASE_URL}/${table}`, { price, dish, table });
    renderOrder(table, res.data);
    document.getElementById("priceInput").value = "";
    document.getElementById("dishInput").value = "";
  } catch (err) {
    console.error("Error adding order:", err);
    alert("Failed to add order. Please try again.");
  }
}

// ── Delete an order ──────────────────────────────────────────
async function deleteOrder(table, id, li) {
  try {
    await axios.delete(`${BASE_URL}/${table}/${id}`);
    li.remove();
  } catch (err) {
    console.error("Error deleting order:", err);
    alert("Failed to delete order. Please try again.");
  }
}

// ── Render a single order item ───────────────────────────────
function renderOrder(table, order) {
  const ul = document.getElementById(`list-${table}`);
  const li = document.createElement("li");

  const label = document.createTextNode(
    `${order.price} - ${order.table} - ${order.dish} `
  );

  const btn = document.createElement("button");
  btn.textContent = "Delete Order";
  btn.className = "delete-btn";
  btn.onclick = () => deleteOrder(table, order._id, li);

  li.appendChild(label);
  li.appendChild(btn);
  ul.appendChild(li);
}

// ── Allow Enter key on inputs to submit ──────────────────────
document.addEventListener("DOMContentLoaded", () => {
  ["priceInput", "dishInput"].forEach(id => {
    document.getElementById(id).addEventListener("keydown", e => {
      if (e.key === "Enter") addOrder();
    });
  });

  fetchAllOrders();
});
