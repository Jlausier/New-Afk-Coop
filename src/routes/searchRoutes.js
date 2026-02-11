const express = require("express");
const router = express.Router();

const { searchByGame } = require("../controllers/searchController");

router.post("/game", searchByGame);

module.exports = router;
