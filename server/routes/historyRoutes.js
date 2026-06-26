const express = require("express");

const router = express.Router();

const Interview =
require("../models/Interview");

router.post("/save", async(req, res) => {

  try {

    const newInterview =
    new Interview(req.body);

    await newInterview.save();

    res.json({
      success: true
    });

  } catch(error) {

    console.log(error);

    res.status(500).json({
      error: "Save failed"
    });

  }

});

router.get("/all", async(req, res) => {

  try {

    const interviews =
    await Interview.find()
    .sort({ createdAt: -1 });

    res.json(interviews);

  } catch(error) {

    console.log(error);

    res.status(500).json({
      error: "Fetch failed"
    });

  }

});

module.exports = router;