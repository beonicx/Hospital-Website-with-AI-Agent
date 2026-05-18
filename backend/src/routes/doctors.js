const express = require("express");
const router = express.Router();
const doctors = require("../data/doctors");

// GET /api/doctors - with pagination and filters
router.get("/", (req, res) => {
  const {
    page = 1,
    limit = 6,
    specialty,
    department,
    available,
    search,
    sort = "rating",
  } = req.query;

  let filtered = [...doctors];

  // Filter by specialty
  if (specialty) {
    filtered = filtered.filter((d) =>
      d.specialty.toLowerCase().includes(specialty.toLowerCase())
    );
  }

  // Filter by department
  if (department) {
    filtered = filtered.filter((d) =>
      d.department.toLowerCase().includes(department.toLowerCase())
    );
  }

  // Filter by availability
  if (available !== undefined) {
    filtered = filtered.filter((d) => d.available === (available === "true"));
  }

  // Search by name or specialty
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q)
    );
  }

  // Sort
  if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sort === "experience") {
    filtered.sort((a, b) => b.experience - a.experience);
  } else if (sort === "fee") {
    filtered.sort((a, b) => a.consultationFee - b.consultationFee);
  }

  // Pagination
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const total = filtered.length;
  const totalPages = Math.ceil(total / limitNum);
  const start = (pageNum - 1) * limitNum;
  const paginatedDoctors = filtered.slice(start, start + limitNum);

  res.json({
    data: paginatedDoctors,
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

// GET /api/doctors/:id
router.get("/:id", (req, res) => {
  const doctor = doctors.find((d) => d.id === req.params.id);
  if (!doctor) {
    return res.status(404).json({ error: "Doctor not found" });
  }
  res.json({ data: doctor });
});

// GET /api/doctors/specialties/list
router.get("/meta/specialties", (req, res) => {
  const specialties = [...new Set(doctors.map((d) => d.specialty))];
  res.json({ data: specialties });
});

module.exports = router;
