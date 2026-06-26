const express = require("express");

const cors = require("cors");

const mongoose = require("mongoose");

require("dotenv").config();

const interviewRoutes =
require("./routes/interviewRoutes");

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => {

  console.log("MongoDB Connected");

})
.catch((error) => {

  console.log(error);

});

app.use(
  "/api/interview",
  interviewRoutes
);

app.get("/", (req, res) => {

  res.send("Server Running");

});

app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});