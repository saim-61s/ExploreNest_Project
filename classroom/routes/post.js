const express = require("express");
const router = express.Router();

//Posts
//Index route
router.get("/", (req, res) => {
  res.send("GET  for posts");
});

//Show Route
router.get("/:id", (req, res) => {
  res.send("GET  for posts id");
});

//post Route
router.post("/", (req, res) => {
  res.send("POST  for posts");
});

//delete Route
router.delete("/:id", (req, res) => {
  res.send("delete  for posts id");
});

module.exports = router;