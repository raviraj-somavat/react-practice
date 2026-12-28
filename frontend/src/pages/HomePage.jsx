import { useEffect, useState } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import SummaryCard from '../components/SummaryCard';

const API_URL = '/api/v1/expense';
const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

// Helper to get today's date in YYYY-MM-DD format for the date input
const getTodayDate = () => new Date().toISOString().split('T')[0];

function HomePage() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(getTodayDate());

  // Track which expense is currently being edited (null = adding new)
  const [editingId, setEditingId] = useState(null);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch all expenses when the page first loads
  useEffect(() => {
    let ignore = false;

    async function loadExpenses() {
      try {
        console.log('[GET] Fetching expenses from:', API_URL);
        const response = await fetch(API_URL);
        const result = await response.json();
        console.log('[GET] Response received:', result);

        if (!response.ok) {
          throw new Error(result.msg || 'Failed to fetch expenses');
        }

        if (!ignore) {
          setExpenses(result.data || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Could not connect to the server');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadExpenses();
    return () => {
      ignore = true;
    };
  }, []);

  function resetForm() {
    setTitle('');
    setAmount('');
    setCategory(CATEGORIES[0]);
    setDate(getTodayDate());
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim() || amount === '' || Number(amount) < 0) {
      setError('Please enter a valid title and a non-negative amount.');
      return;
    }

    const payload = {
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
    };

    // Convert JS object to a JSON string before sending over HTTP
    const jsonBody = JSON.stringify(payload);

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';

      console.log(`[${method}] Sending request to:`, url);
      console.log(`[${method}] JS Object (payload):`, payload);
      console.log(`[${method}] JSON String (body):`, jsonBody, '| type:', typeof jsonBody);

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: jsonBody,
      });

      const result = await response.json();
      console.log(`[${method}] Response from backend:`, result);

      if (!response.ok) {
        throw new Error(result.msg || 'Failed to save expense');
      }

      if (editingId) {
        setExpenses((prev) =>
          prev.map((item) => (item._id === editingId ? result.data : item))
        );
        console.log('Expense updated:', result.data);
      } else {
        console.log('Expense added:', result.data);
        setExpenses((prev) => [result.data, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err.message || 'Something went wrong while saving');
    }
  }

  function handleEdit(expense) {
    console.log('[EDIT] Selected expense:', expense);
    setEditingId(expense._id);
    setTitle(expense.title);
    setAmount(String(expense.amount));
    setCategory(expense.category);
    setDate(expense.date ? expense.date.split('T')[0] : getTodayDate());
  }

  async function handleDelete(id) {
    setError('');
    try {
      console.log('[DELETE] Deleting expense at:', `${API_URL}/${id}`);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      console.log('[DELETE] Response from backend:', result);

      if (!response.ok) {
        throw new Error(result.msg || 'Failed to delete expense');
      }

      setExpenses((prev) => prev.filter((item) => item._id !== id));

      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message || 'Something went wrong while deleting');
    }
  }

  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((item) => item.category === selectedCategory);

  const totalAmount = filteredExpenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="container">
      <header className="header">
        <h1>Expense Tracker</h1>
        <p className="subtitle">Keep track of your daily spending</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="sidebar">
        <SummaryCard
          selectedCategory={selectedCategory}
          totalAmount={totalAmount}
          count={filteredExpenses.length}
        />

        <ExpenseForm
          categories={CATEGORIES}
          title={title}
          setTitle={setTitle}
          amount={amount}
          setAmount={setAmount}
          category={category}
          setCategory={setCategory}
          date={date}
          setDate={setDate}
          editingId={editingId}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />
      </div>

      <ExpenseList
        expenses={filteredExpenses}
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default HomePage;
