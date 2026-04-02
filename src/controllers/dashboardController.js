const { records } = require("../data/store");
const { sendSuccess } = require("../utils/response");

const activeRecords = () => records.filter((r) => !r.isDeleted);

const getSummary = (req, res) => {
  const active = activeRecords();

  const totalIncome = active
    .filter((r) => r.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpenses = active
    .filter((r) => r.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  return sendSuccess(
    res,
    {
      totalIncome: parseFloat(totalIncome.toFixed(2)),
      totalExpenses: parseFloat(totalExpenses.toFixed(2)),
      netBalance: parseFloat(netBalance.toFixed(2)),
      totalRecords: active.length,
    },
    "Summary fetched successfully"
  );
};

const getByCategory = (req, res) => {
  const active = activeRecords();

  const categoryMap = {};

  active.forEach((record) => {
    const cat = record.category;

    if (!categoryMap[cat]) {
      categoryMap[cat] = { income: 0, expense: 0 };
    }

    categoryMap[cat][record.type] += record.amount;
  });

  const result = Object.entries(categoryMap).map(([category, totals]) => ({
    category,
    totalIncome: parseFloat(totals.income.toFixed(2)),
    totalExpense: parseFloat(totals.expense.toFixed(2)),
    net: parseFloat((totals.income - totals.expense).toFixed(2)),
  }));

  result.sort((a, b) => Math.abs(b.net) - Math.abs(a.net));

  return sendSuccess(res, result, "Category breakdown fetched successfully");
};

const getMonthlyTrends = (req, res) => {
  const active = activeRecords();

  const monthMap = {};

  active.forEach((record) => {
    const month = record.date.slice(0, 7);

    if (!monthMap[month]) {
      monthMap[month] = { income: 0, expense: 0 };
    }

    monthMap[month][record.type] += record.amount;
  });

  const result = Object.entries(monthMap)
    .map(([month, totals]) => ({
      month,
      income: parseFloat(totals.income.toFixed(2)),
      expense: parseFloat(totals.expense.toFixed(2)),
      net: parseFloat((totals.income - totals.expense).toFixed(2)),
    }))
    .sort((a, b) => a.month.localeCompare(b.month));

  return sendSuccess(res, result, "Monthly trends fetched successfully");
};

const getRecentActivity = (req, res) => {
  const active = activeRecords();

  const recent = [...active]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return sendSuccess(res, recent, "Recent activity fetched successfully");
};

module.exports = {
  getSummary,
  getByCategory,
  getMonthlyTrends,
  getRecentActivity,
};