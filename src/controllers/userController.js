const { users } = require("../data/store");
const { sendSuccess, sendError } = require("../utils/response");

const getAllUsers = (req, res) => {
  const safeUsers = users.map(({ password, ...rest }) => rest);
  return sendSuccess(res, safeUsers, "Users fetched successfully");
};

const getUserById = (req, res) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return sendError(res, "User not found", 404);
  }

  const { password, ...safeUser } = user;
  return sendSuccess(res, safeUser, "User fetched successfully");
};

const updateUser = (req, res) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return sendError(res, "User not found", 404);
  }

  const { name, role, isActive } = req.body;

  if (role !== undefined) {
    const validRoles = ["admin", "analyst", "viewer"];
    if (!validRoles.includes(role)) {
      return sendError(res, `Role must be one of: ${validRoles.join(", ")}`, 400);
    }
    user.role = role;
  }

  if (isActive !== undefined) {
    if (typeof isActive !== "boolean") {
      return sendError(res, "isActive must be true or false", 400);
    }

    if (user.id === req.user.id && isActive === false) {
      return sendError(res, "You cannot deactivate your own account", 400);
    }

    user.isActive = isActive;
  }

  if (name !== undefined) {
    if (!name.trim()) {
      return sendError(res, "Name cannot be empty", 400);
    }
    user.name = name.trim();
  }

  const { password, ...safeUser } = user;
  return sendSuccess(res, safeUser, "User updated successfully");
};

const deleteUser = (req, res) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return sendError(res, "User not found", 404);
  }

  if (user.id === req.user.id) {
    return sendError(res, "You cannot deactivate your own account", 400);
  }

  user.isActive = false;

  return sendSuccess(res, null, "User deactivated successfully");
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };