const express = require('express');
const controller = require('../controllers/bmiController');
const router = express.Router();
router.get('/', controller.showPage);
router.post('/calculate-bmi', controller.calculate);
module.exports = router;
