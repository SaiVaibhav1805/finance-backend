const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const { users } = require("../data/store");
const { generateToken } = require("../utils/token");
const { sendSuccess, sendError } = require("../utils/response");

const register = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return sendError(res, "Name, email, password, and role are required", 400);
  }

  const validRoles = ["admin", "analyst", "viewer"];
  if (!validRoles.includes(role)) {
    return sendError(res, `Role must be one of: ${validRoles.join(", ")}`, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return sendError(res, "Invalid email format", 400);
  }

  if (password.length < 6) {
    return sendError(res, "Password must be at least 6 characters", 400);
  }

  const existingUser = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existingUser) {
    return sendError(res, "A user with this email already exists", 409);
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser = {
    id: uuidv4(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role,
    isActive: true,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  const { password: _removed, ...userWithoutPassword } = newUser;

  return sendSuccess(res, userWithoutPassword, "User created successfully", 201);
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, "Email and password are required", 400);
  }

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (!user) {
    return sendError(res, "Invalid email or password", 401);
  }

  if (!user.isActive) {
    return sendError(res, "Your account has been deactivated", 403);
  }

  const isPasswordValid = bcrypt.compareSync(password, user.password);
  if (!isPasswordValid) {
    return sendError(res, "Invalid email or password", 401);
  }

  const token = generateToken(user);

  const { password: _removed, ...userWithoutPassword } = user;

  return sendSuccess(
    res,
    { token, user: userWithoutPassword },
    "Login successful"
  );
};

const getMe = (req, res) => {
  const { password: _removed, ...userWithoutPassword } = req.user;
  return sendSuccess(res, userWithoutPassword, "Profile fetched successfully");
};

module.exports = { register, login, getMe };