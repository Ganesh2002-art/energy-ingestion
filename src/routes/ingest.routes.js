const router = require('express').Router();
const controller = require('../controllers/ingest.controller');

router.post('/', controller.ingestTelemetry);

module.exports = router;
