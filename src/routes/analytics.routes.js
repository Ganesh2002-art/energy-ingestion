const router = require('express').Router();
const controller = require('../controllers/analytics.controller');

router.get('/performance/:vehicleId', controller.getPerformance);

module.exports = router;
