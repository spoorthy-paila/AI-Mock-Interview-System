const express = require("express");

const router = express.Router();

router.post(
  "/generate",
  (req, res) => {

    const { role } = req.body;

    const questions = [

      `What is ${role}?`,

      "Explain OOP concepts",

      "Difference between Array and ArrayList",

      "Explain inheritance",

      "What is polymorphism?"

    ];

    res.json({
      questions
    });

  }
);

router.post(
  "/evaluate",
  (req, res) => {

    const feedback = `

    Score: 85/100

    Good communication skills.

    Strong technical knowledge.

    Need improvement in advanced concepts.

    `;

    res.json({
      result: feedback
    });

  }
);

module.exports = router;