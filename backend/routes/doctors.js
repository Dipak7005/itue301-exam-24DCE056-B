const express = require('express');
const router = express.Router();
const { doctors } = require('../data/store');

// GET /api/v1/doctors - return all doctors
router.get('/', (req, res) => {
  res.status(200).json(doctors);
});

module.exports = router;
