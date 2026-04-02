const { v4: uuidv4 } = require("uuid");
const { records, FIXED_CATEGORIES } = require("../data/store");
const { sendSuccess, sendError } = require("../utils/response");

const getAllRecords = (req, res) => {
  const { type, category, startDate, endDate, page, limit } = req.query;

  let filtered = records.filter((r) => !r.isDeleted);

  if (type) {
    if (!["income", "expense"].includes(type)) {
      return sendError(res, "Type must be 'income' or 'expense'", 400);
    }
    filtered = filtered.filter((r) => r.type === type);
  }

  if (category) {
    filtered = filtered.filter(
      (r) => r.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (startDate) {
    const start = new Date(startDate);
    if (isNaN(start)) return sendError(res, "Invalid startDate format", 400);
    filtered = filtered.filter((r) => new Date(r.date) >= start);
  }

  if (endDate) {
    const end = new Date(endDate);
    if (isNaN(end)) return sendError(res, "Invalid endDate format", 400);
    filtered = filtered.filter((r) => new Date(r.date) <= end);
  }

  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 10;
  const startIndex = (pageNum - 1) * limitNum;
  const paginatedRecords = filtered.slice(startIndex, startIndex + limitNum);

  return sendSuccess(
    res,
    {
      records: paginatedRecords,
      pagination: {
        total: filtered.length,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(filtered.length / limitNum),
      },
    },
    "Records fetched successfully"
  );
};

const getRecordById = (req, res) => {
  const record = records.find(
    (r) => r.id === req.params.id && !r.isDeleted
  );

  if (!record) {
    return sendError(res, "Record not found", 404);
  }

  return sendSuccess(res, record, "Record fetched successfully");
};

const createRecord = (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  if (!amount || !type || !category || !date) {
    return sendError(res, "Amount, type, category, and date are required", 400);
  }

  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return sendError(res, "Amount must be a positive number", 400);
  }

  if (!["income", "expense"].includes(type)) {
    return sendError(res, "Type must be 'income' or 'expense'", 400);
  }

  if (isNaN(new Date(date))) {
    return sendError(res, "Invalid date format. Use YYYY-MM-DD", 400);
  }

  if (!category.trim()) {
    return sendError(res, "Category cannot be empty", 400);
  }

  const newRecord = {
    id: uuidv4(),
    amount: parsedAmount,
    type,
    category: category.trim(),
    date,
    notes: notes ? notes.trim() : "",
    createdBy: req.user.id,
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  records.push(newRecord);

  return sendSuccess(res, newRecord, "Record created successfully", 201);
};

const updateRecord = (req, res) => {
  const record = records.find(
    (r) => r.id === req.params.id && !r.isDeleted
  );

  if (!record) {
    return sendError(res, "Record not found", 404);
  }

  const { amount, type, category, date, notes } = req.body;

  if (amount !== undefined) {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return sendError(res, "Amount must be a positive number", 400);
    }
    record.amount = parsedAmount;
  }

  if (type !== undefined) {
    if (!["income", "expense"].includes(type)) {
      return sendError(res, "Type must be 'income' or 'expense'", 400);
    }
    record.type = type;
  }

  if (category !== undefined) {
    if (!category.trim()) {
      return sendError(res, "Category cannot be empty", 400);
    }
    record.category = category.trim();
  }

  if (date !== undefined) {
    if (isNaN(new Date(date))) {
      return sendError(res, "Invalid date format", 400);
    }
    record.date = date;
  }

  if (notes !== undefined) {
    record.notes = notes.trim();
  }

  record.updatedAt = new Date().toISOString();

  return sendSuccess(res, record, "Record updated successfully");
};

const deleteRecord = (req, res) => {
  const record = records.find(
    (r) => r.id === req.params.id && !r.isDeleted
  );

  if (!record) {
    return sendError(res, "Record not found", 404);
  }

  record.isDeleted = true;
  record.deletedAt = new Date().toISOString();
  record.deletedBy = req.user.id;

  return sendSuccess(res, null, "Record deleted successfully");
};

const getCategories = (req, res) => {
  return sendSuccess(res, FIXED_CATEGORIES, "Categories fetched successfully");
};

module.exports = {
  getAllRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
  getCategories,
};
