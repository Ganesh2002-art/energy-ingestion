const Joi = require('joi');

const vehicleSchema = Joi.object({
  vehicleId: Joi.string().required(),
  soc: Joi.number().min(0).max(100).required(),
  kwhDeliveredDc: Joi.number().positive().required(),
  batteryTemp: Joi.number().required(),
  timestamp: Joi.date().required()
});

module.exports = vehicleSchema;
