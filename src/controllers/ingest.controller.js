const service = require('../services/ingest.service');

exports.ingestTelemetry = async (req, res) => {
  await service.processPayload(req.body);
  res.json({ message: 'Telemetry ingested' });
};
