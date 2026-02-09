const db = require('../config/db');

exports.getVehicleAnalytics = async (vehicleId) => {
  const [[dc]] = await db.execute(
    `SELECT SUM(kwh_delivered_dc) total_dc,
            AVG(battery_temp) avg_temp
     FROM vehicle_history
     WHERE vehicle_id = ?
       AND recorded_at >= NOW() - INTERVAL 24 HOUR`,
    [vehicleId]
  );

  const [[ac]] = await db.execute(
    `SELECT SUM(kwh_consumed_ac) total_ac
     FROM meter_history
     WHERE recorded_at >= NOW() - INTERVAL 24 HOUR`
  );

  return {
  totalAc: Number(ac.total_ac),
  totalDc: Number(dc.total_dc),
  efficiency: Number(dc.total_dc) / Number(ac.total_ac),
  avgBatteryTemp: Number(dc.avg_temp)
};

};
