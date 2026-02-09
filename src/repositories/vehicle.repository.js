const db = require('../config/db');

exports.saveVehicleData = async (data) => {
  await db.execute(
    `INSERT INTO vehicle_history 
     (vehicle_id, soc, kwh_delivered_dc, battery_temp, recorded_at)
     VALUES (?, ?, ?, ?, ?)`,
    [data.vehicleId, data.soc, data.kwhDeliveredDc, data.batteryTemp, new Date(data.timestamp)]
  );

  await db.execute(
    `INSERT INTO vehicle_live
     (vehicle_id, current_soc, last_kwh_delivered_dc, updated_at)
     VALUES (?, ?, ?, NOW())
     ON DUPLICATE KEY UPDATE
       current_soc = VALUES(current_soc),
       last_kwh_delivered_dc = VALUES(last_kwh_delivered_dc),
       updated_at = NOW()`,
    [data.vehicleId, data.soc, data.kwhDeliveredDc]
  );
};
