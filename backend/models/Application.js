const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  companyName: {
    type: String,
    required: true
  },

  jobRole: {
    type: String,
    required: true
  },

  applicationDate: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: ["Applied", "Waiting","Interview", "Selected", "Rejected"],
    default: "Applied"
  },

  applicationLink: {
    type: String
  },

  notes: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);