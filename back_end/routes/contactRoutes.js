const express = require("express");
const router = express.Router();
const { createContact } = require("../controllers.js/contactControllers");

router.post("/", createContact);

module.exports = router;
