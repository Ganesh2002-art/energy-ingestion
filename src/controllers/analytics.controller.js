const service = require('../services/analytics.service');

exports.getPerformance = async (req, res) => {
  const data = await service.getVehicleAnalytics(req.params.vehicleId);
  res.json(data);
};
