import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "T-shirt", price: 299, image: "/shirt.jpg" },
    { id: 2, name: "Jeans", price: 799, image: "/jeans.jpg" }
  ]);
});

export default router;
