const STORAGE_KEY = 'expenses';

/** @type {Array<{id: string, amount: number, description: string, category: string}>} */
let expenses = [];
/** @type {string | null} */
let editingId = null;

const expenseForm = document.getElementById('expenseForm');
const amountInput = document.getElementById('expenseAmount');
const descriptionInput = document.getElementById('expenseDescription');
const categorySelect = document.getElementById('expenseCategory');
const expenseList = document.getElementById('expenseList');

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `exp_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function saveToLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (err) {
    console.error('Failed to save expenses to localStorage:', err);
  }
}

function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      expenses = [];
      return;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      expenses = [];
      return;
    }

    expenses = parsed
      .filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          Number.isFinite(Number(item.amount)) &&
          Number(item.amount) > 0 &&
          typeof item.description === 'string' &&
          item.description.trim().length > 0 &&
          typeof item.category === 'string' &&
          item.category.trim().length > 0
      )
      .map((item) => ({
        id: typeof item.id === 'string' && item.id ? item.id : generateId(),
        amount: Number(item.amount),
        description: item.description.trim(),
        category: item.category.trim(),
      }));
  } catch (err) {
    console.error('Failed to load expenses from localStorage:', err);
    expenses = [];
  }
}

function addExpense(amount, description, category) {
  expenses.push({
    id: generateId(),
    amount,
    description,
    category,
  });
  saveToLocalStorage();
  render();
}

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  if (editingId === id) {
    editingId = null;
  }
  saveToLocalStorage();
  render();
}

function editExpense(id) {
  const target = expenses.find((expense) => expense.id === id);
  if (!target) {
    return;
  }

  editingId = target.id;
  amountInput.value = String(target.amount);
  descriptionInput.value = target.description;
  categorySelect.value = target.category;
  amountInput.focus();
}

function updateExpense(id, amount, description, category) {
  expenses = expenses.map((expense) =>
    expense.id === id
      ? {
          ...expense,
          amount,
          description,
          category,
        }
      : expense
  );
  editingId = null;
  saveToLocalStorage();
  render();
}

function render() {
  expenseList.innerHTML = '';

  expenses.forEach((expense) => {
    const li = document.createElement('li');
    li.textContent = `${expense.amount} - ${expense.category} - ${expense.description} `;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete Expense';
    deleteBtn.addEventListener('click', () => deleteExpense(expense.id));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit Expense';
    editBtn.addEventListener('click', () => editExpense(expense.id));

    li.appendChild(deleteBtn);
    li.appendChild(document.createTextNode(' '));
    li.appendChild(editBtn);

    expenseList.appendChild(li);
  });
}

expenseForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const amount = Number(amountInput.value.trim());
  const description = descriptionInput.value.trim();
  const category = categorySelect.value;

  if (!Number.isFinite(amount) || amount <= 0 || !description || !category) {
    expenseForm.reportValidity();
    return;
  }

  if (editingId !== null) {
    updateExpense(editingId, amount, description, category);
  } else {
    addExpense(amount, description, category);
  }

  expenseForm.reset();
});

loadFromLocalStorage();
render();

