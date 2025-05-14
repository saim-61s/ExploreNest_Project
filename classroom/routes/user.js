const express = require("express");
const router = express.Router();

//Index route
router.get("/", (req, res) => {
  res.send("GET  for users");
});

//Show Route
router.get("/:id", (req, res) => {
  res.send("GET  for users id");
});

//post Route
router.post("/", (req, res) => {
  res.send("POST  for users");
});

//delete Route
router.delete("/:id", (req, res) => {
  res.send("delete  for users id");
});

module.exports = router;
