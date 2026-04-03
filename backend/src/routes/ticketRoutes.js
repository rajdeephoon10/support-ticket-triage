const express = require("express");

const {
  analyzeTicketController,
  getTicketsController,
} = require("../controllers/ticketController");
const validateAnalyzeTicket = require("../middleware/validateAnalyzeTicket");

const router = express.Router();

router.post("/analyze", validateAnalyzeTicket, analyzeTicketController);
router.get("/", getTicketsController);

module.exports = router;
