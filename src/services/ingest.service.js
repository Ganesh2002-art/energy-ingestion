const meterRepo = require('../repositories/meter.repository');
const vehicleRepo = require('../repositories/vehicle.repository');

exports.processPayload = async (payload) => {
  if (payload.meterId) {
    await meterRepo.saveMeterData(payload);
  } else if (payload.vehicleId) {
    await vehicleRepo.saveVehicleData(payload);
  } else {
    throw new Error('Invalid payload');
  }
};
