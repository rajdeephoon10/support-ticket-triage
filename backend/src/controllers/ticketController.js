const { analyzeAndCreateTicket, getLatestTickets } = require("../services/ticketService");

async function analyzeTicketController(req, res, next) {
  try {
    const { message } = req.body;
    const ticket = await analyzeAndCreateTicket(message.trim());
    res.status(201).json(ticket);
  } catch (error) {
    next(error);
  }
}

async function getTicketsController(_req, res, next) {
  try {
    const tickets = await getLatestTickets();
    res.status(200).json(tickets);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  analyzeTicketController,
  getTicketsController,
};
