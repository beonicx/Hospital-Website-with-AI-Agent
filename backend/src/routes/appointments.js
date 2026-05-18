const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");

// In-memory store (replace with DB in production)
let appointments = [];

// POST /api/appointments
router.post("/", (req, res) => {
  const { patientName, patientEmail, patientPhone, doctorId, date, timeSlot, reason } = req.body;

  if (!patientName || !patientEmail || !doctorId || !date || !timeSlot) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const appointment = {
    id: uuidv4(),
    patientName,
    patientEmail,
    patientPhone,
    doctorId,
    date,
    timeSlot,
    reason,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  appointments.push(appointment);
  res.status(201).json({ data: appointment, message: "Appointment booked successfully!" });
});

// GET /api/appointments - with pagination
router.get("/", (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const total = appointments.length;
  const totalPages = Math.ceil(total / limitNum);
  const start = (pageNum - 1) * limitNum;
  const paginated = appointments.slice(start, start + limitNum);

  res.json({
    data: paginated,
    pagination: { currentPage: pageNum, totalPages, totalItems: total, itemsPerPage: limitNum },
  });
});

// GET available time slots
router.get("/slots/:doctorId/:date", (req, res) => {
  const allSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  ];

  const booked = appointments
    .filter((a) => a.doctorId === req.params.doctorId && a.date === req.params.date)
    .map((a) => a.timeSlot);

  const available = allSlots.filter((slot) => !booked.includes(slot));
  res.json({ data: available });
});

module.exports = router;
