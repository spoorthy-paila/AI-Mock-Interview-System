const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({

  name: {
    type: String
  },

  role: {
    type: String
  },

  answers: {
    type: Array
  },

  feedback: {
    type: String
  },

  score: {
    type: Number
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
mongoose.model(
  "Interview",
  interviewSchema
);