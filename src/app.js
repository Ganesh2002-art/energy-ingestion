const express = require('express');
const app = express();

app.use(express.json());

app.use('/v1/ingest', require('./routes/ingest.routes'));
app.use('/v1/analytics', require('./routes/analytics.routes'));

module.exports = app;
