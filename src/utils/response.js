const sendSuccess = (res, data = null, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const sendError = (res, message = "Something went wrong", statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: message,
  });
};

module.exports = { sendSuccess, sendError };