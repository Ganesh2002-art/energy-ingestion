const db = require('../config/db');
const logger = require('../utils/logger');

exports.saveMeterData = async (data) => {
  try {
    // 1️⃣ Insert into history table (COLD DATA)
    await db.execute(
  `INSERT INTO meter_history
   (meter_id, kwh_consumed_ac, voltage, recorded_at)
   VALUES (?, ?, ?, ?)`,
  [
    data.meterId,
    data.kwhConsumedAc,
    data.voltage,
    new Date(data.timestamp) // ✅ FIX
  ]
);


    // 2️⃣ Upsert into live table (HOT DATA)
    await db.execute(
      `INSERT INTO meter_live
       (meter_id, last_kwh_consumed_ac, last_voltage, updated_at)
       VALUES (?, ?, ?, NOW())
       ON DUPLICATE KEY UPDATE
         last_kwh_consumed_ac = VALUES(last_kwh_consumed_ac),
         last_voltage = VALUES(last_voltage),
         updated_at = NOW()`,
      [
        data.meterId,
        data.kwhConsumedAc,
        data.voltage
      ]
    );

    logger.info('Meter data saved', { meterId: data.meterId });
  } catch (error) {
    logger.error('Failed to save meter data', error);
    throw error;
  }
};
