const Joi = require('joi');

const meterSchema = Joi.object({
  meterId: Joi.string().required(),
  kwhConsumedAc: Joi.number().positive().required(),
  voltage: Joi.number().positive().required(),
  timestamp: Joi.date().required()
});

module.exports = meterSchema;
