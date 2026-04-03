const Ticket = require("../models/Ticket");
const { analyzeTicket } = require("../analyzers/ticketAnalyzer");

async function analyzeAndCreateTicket(message) {
  const analysis = analyzeTicket(message);

  const ticket = await Ticket.create({
    message,
    ...analysis,
  });

  return ticket;
}

async function getLatestTickets() {
  const tickets = await Ticket.find()
    .select("message category priority urgency confidence createdAt")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return tickets;
}

module.exports = {
  analyzeAndCreateTicket,
  getLatestTickets,
};
