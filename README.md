# Energy Ingestion & Analytics Service

## Overview
This project implements a high-scale backend ingestion and analytics service for energy telemetry data.
It is designed to handle frequent telemetry events from smart meters and electric vehicles, correlate them, and provide fast analytical insights into energy efficiency.

### Key Goals
- Handle high-frequency telemetry ingestion
- Provide fast access to current device status
- Enable efficient time-based analytics without full table scans

---

## Tech Stack
- Node.js
- Express.js
- MySQL
- Joi (request validation)

Docker support is optional and provided for deployment convenience.  
The application can also run using a locally installed MySQL instance.

---

## System Design

## Project Structure

The project follows a layered architecture to keep responsibilities clearly separated and maintainable.

energy-ingestion/
├── src/
│ ├── config/ # Database configuration
│ ├── controllers/ # HTTP request/response handling
│ ├── routes/ # API route definitions
│ ├── services/ # Business logic
│ ├── repositories/ # Database access layer
│ ├── validators/ # Request validation schemas
│ ├── utils/ # Shared utilities (logger, helpers)
│ ├── app.js # Express app setup
│ └── server.js # Application entry point
│
├── sql/
│ └── schema.sql # Database schema
│
├── package.json
├── README.md
└── .gitignore

### Data Streams

#### 1. Smart Meter (Grid Side)
- Measures AC power consumed from the grid
- Represents billed energy usage

Example payload:
```json
{
  "meterId": "M2001",
  "kwhConsumedAc": 15.5,
  "voltage": 230,
  "timestamp": "2026-02-09T10:00:00Z"
}
2. Vehicle / Charger (Vehicle Side)
Measures DC power delivered to the battery

Represents actual stored energy

Example payload:

{
  "vehicleId": "V1001",
  "soc": 75,
  "kwhDeliveredDc": 12.1,
  "batteryTemp": 34.5,
  "timestamp": "2026-02-09T10:05:00Z"
}
Data Strategy: Hot & Cold Storage
To support both high-frequency ingestion and fast analytics, the database is split into two layers:

Cold Store (Historical Data)
Append-only tables

Stores every telemetry event

Used for reporting and analytics

Tables:

meter_history

vehicle_history

Hot Store (Operational Data)
One row per device

Stores only the latest known state

Used for dashboards and real-time queries

Tables:

meter_live

vehicle_live

Insert vs Upsert Strategy
Data Type	Operation	Reason
Historical data	INSERT	Audit trail and analytics
Live status	UPSERT	Fast access to latest values
API Endpoints
Ingest Telemetry
POST

/v1/ingest
Automatically detects meter or vehicle payload

Validates input

Inserts into history tables

Upserts into live tables

Response:

{
  "message": "Telemetry ingested"
}
Analytics: Vehicle Performance
GET

/v1/analytics/performance/:vehicleId
Returns a 24-hour summary:

Total AC energy consumed

Total DC energy delivered

Efficiency ratio (DC / AC)

Average battery temperature

Example response:

{
  "totalAc": "15.500",
  "totalDc": "12.100",
  "efficiency": 0.7806,
  "avgBatteryTemp": "34.5"
}
Performance Considerations
Indexed queries on (device_id, recorded_at)

Time-bounded analytics (last 24 hours)

No full table scans during ingestion or analytics

Connection pooling for database access

The design comfortably scales to 14.4 million records per day
(10,000 devices reporting every minute).

Why This Design?
Separating hot and cold data avoids scanning large tables for real-time queries

Append-only history ensures auditability and accurate analytics

UPSERT-based live tables enable constant-time access to current device state

Time-bounded queries ensure predictable performance at scale

Local Setup (Without Docker)
1. Install Dependencies
npm install
2. Configure Environment
Create a .env file:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=energy_db
DB_PORT=3306
3. Create Database
CREATE DATABASE energy_db;
Run the schema from:

/sql/schema.sql
4. Start the Server
npm start
Server runs on:

http://localhost:3000
