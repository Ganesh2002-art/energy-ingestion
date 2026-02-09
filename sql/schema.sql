-- Meter History (COLD)
CREATE TABLE meter_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    meter_id VARCHAR(50),
    kwh_consumed_ac DECIMAL(10,3),
    voltage DECIMAL(6,2),
    recorded_at DATETIME,
    INDEX idx_meter_time (meter_id, recorded_at)
);

-- Vehicle History (COLD)
CREATE TABLE vehicle_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    vehicle_id VARCHAR(50),
    soc INT,
    kwh_delivered_dc DECIMAL(10,3),
    battery_temp DECIMAL(5,2),
    recorded_at DATETIME,
    INDEX idx_vehicle_time (vehicle_id, recorded_at)
);

-- Meter Live (HOT)
CREATE TABLE meter_live (
    meter_id VARCHAR(50) PRIMARY KEY,
    last_kwh_consumed_ac DECIMAL(10,3),
    last_voltage DECIMAL(6,2),
    updated_at DATETIME
);

-- Vehicle Live (HOT)
CREATE TABLE vehicle_live (
    vehicle_id VARCHAR(50) PRIMARY KEY,
    current_soc INT,
    last_kwh_delivered_dc DECIMAL(10,3),
    updated_at DATETIME
);
