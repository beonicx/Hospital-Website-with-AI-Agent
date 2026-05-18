const express = require("express");
const router = express.Router();
const departments = require("../data/departments");

// GET /api/departments
router.get("/", (req, res) => {
  const { page = 1, limit = 8 } = req.query;
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const total = departments.length;
  const totalPages = Math.ceil(total / limitNum);
  const start = (pageNum - 1) * limitNum;
  const paginated = departments.slice(start, start + limitNum);

  res.json({
    data: paginated,
    pagination: {
      currentPage: pageNum,
      totalPages,
      totalItems: total,
      itemsPerPage: limitNum,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1,
    },
  });
});

// GET /api/departments/:id
router.get("/:id", (req, res) => {
  const dept = departments.find((d) => d.id === req.params.id);
  if (!dept) {
    return res.status(404).json({ error: "Department not found" });
  }
  res.json({ data: dept });
});

module.exports = router;
