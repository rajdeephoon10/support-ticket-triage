function validateAnalyzeTicket(req, res, next) {
  const { message } = req.body;

  if (typeof message !== "string") {
    return res.status(400).json({
      message: "Validation error",
      errors: ["message must be a string"],
    });
  }

  const trimmedMessage = message.trim();

  if (!trimmedMessage) {
    return res.status(400).json({
      message: "Validation error",
      errors: ["message is required"],
    });
  }

  if (trimmedMessage.length > 2000) {
    return res.status(400).json({
      message: "Validation error",
      errors: ["message must be 2000 characters or fewer"],
    });
  }

  next();
}

module.exports = validateAnalyzeTicket;
