import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  res.json({ message: "Order placed successfully" });
});

router.get("/:id", (req, res) => {
  res.json({ id: req.params.id, status: "Pending" });
});

export default router;
