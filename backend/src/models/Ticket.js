const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Billing", "Technical", "Account", "Feature Request", "Other"],
    },
    priority: {
      type: String,
      required: true,
      enum: ["P0", "P1", "P2", "P3"],
    },
    keywords: {
      type: [String],
      default: [],
    },
    urgency: {
      type: Boolean,
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 1,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  },
);

ticketSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Ticket", ticketSchema);
