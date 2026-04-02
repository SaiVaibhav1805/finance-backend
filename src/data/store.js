const bcrypt = require("bcryptjs");

const adminPasswordHash = bcrypt.hashSync("admin123", 10);
const analystPasswordHash = bcrypt.hashSync("analyst123", 10);
const viewerPasswordHash = bcrypt.hashSync("viewer123", 10);

const users = [
  {
    id: "user-1",
    name: "Admin User",
    email: "admin@finance.com",
    password: adminPasswordHash,
    role: "admin",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "user-2",
    name: "Analyst User",
    email: "analyst@finance.com",
    password: analystPasswordHash,
    role: "analyst",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "user-3",
    name: "Viewer User",
    email: "viewer@finance.com",
    password: viewerPasswordHash,
    role: "viewer",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

const records = [
  {
    id: "rec-1",
    amount: 50000,
    type: "income",
    category: "Salary",
    date: "2024-03-01",
    notes: "Monthly salary",
    createdBy: "user-1",
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "rec-2",
    amount: 1200,
    type: "expense",
    category: "Rent",
    date: "2024-03-05",
    notes: "Monthly rent payment",
    createdBy: "user-1",
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "rec-3",
    amount: 300,
    type: "expense",
    category: "Food",
    date: "2024-03-10",
    notes: "Groceries",
    createdBy: "user-2",
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "rec-4",
    amount: 8000,
    type: "income",
    category: "Freelance",
    date: "2024-03-12",
    notes: "Web project payment",
    createdBy: "user-2",
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const FIXED_CATEGORIES = [
  "Salary",
  "Freelance",
  "Food",
  "Rent",
  "Travel",
  "Utilities",
  "Healthcare",
  "Entertainment",
  "Other",
];

module.exports = { users, records, FIXED_CATEGORIES };