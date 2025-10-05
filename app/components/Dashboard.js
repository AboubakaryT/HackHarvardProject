"use client";

import { useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import AIChatbot from "./AIChatbot";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [incomeInput, setIncomeInput] = useState("");
  const [expenseInput, setExpenseInput] = useState("");
  const [category, setCategory] = useState("General");
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (type) => {
    const value = type === "Income" ? Number(incomeInput) : Number(expenseInput);
    if (value <= 0) return;

    const newTransaction = { type, category, amount: value };
    setTransactions([...transactions, newTransaction]);

    if (type === "Income") setIncomeInput("");
    else setExpenseInput("");
  };

  const totalIncome = transactions
    .filter(t => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const remaining = totalIncome - totalExpenses;

  const expenseByCategory = transactions
    .filter(t => t.type === "Expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const chartData = {
    labels: Object.keys(expenseByCategory),
    datasets: [{
      label: "Expenses by Category",
      data: Object.values(expenseByCategory),
      backgroundColor: [
        "#F97316", "#16A34A", "#3B82F6", "#F43F5E", "#FACC15", "#8B5CF6"
      ],
      hoverOffset: 10
    }]
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col gap-6 relative">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <span className="text-gray-500 uppercase text-sm">Spent</span>
          <span className="text-orange-500 text-4xl font-semibold">${totalExpenses.toLocaleString()}</span>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <span className="text-gray-500 uppercase text-sm">Remaining</span>
          <span className="text-green-600 text-4xl font-semibold">${remaining.toLocaleString()}</span>
        </div>
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <span className="text-gray-500 uppercase text-sm">Total Income</span>
          <span className="text-blue-600 text-4xl font-semibold">${totalIncome.toLocaleString()}</span>
        </div>
      </div>

      {/* Add Transaction */}
      <section className="bg-white rounded-xl shadow p-6 w-full md:w-3/4 mx-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">Add Transaction</h2>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
          <input
            type="number"
            placeholder="Income"
            value={incomeInput}
            onChange={e => setIncomeInput(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="number"
            placeholder="Expense"
            value={expenseInput}
            onChange={e => setExpenseInput(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
            <option value="Investment">Investment</option>
            <option value="Savings">Savings</option>
            <option value="Health">Health</option>
            <option value="Travel">Travel</option>
            <option value="Subscriptions">Subscriptions</option>
            <option value="Education">Education</option>
            <option value="Gifts">Gifts</option>
            <option value="Clothing">Clothing</option>
            <option value="Transportation">Transportation</option>
          </select>
          <button
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
            onClick={() => addTransaction("Income")}
          >
            Add Income
          </button>
          <button
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
            onClick={() => addTransaction("Expense")}
          >
            Add Expense
          </button>
        </div>
      </section>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Transactions */}
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800 text-center">Transactions</h2>
          <ul className="divide-y divide-gray-200">
            {transactions.length === 0 && (
              <li className="py-3 text-center text-gray-400">No transactions yet</li>
            )}
            {transactions.map((t, idx) => (
              <li key={idx} className="py-3 flex justify-between text-gray-700">
                <span>{t.type} - {t.category}</span>
                <span>${t.amount}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pie Chart */}
        <section className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Expenses by Category</h2>
          <div className="h-64 w-full">
            <Pie data={chartData} />
          </div>
        </section>
      </div>

      {/* AI Chatbot */}
      <AIChatbot transactions={transactions} />
    </div>
  );
}
