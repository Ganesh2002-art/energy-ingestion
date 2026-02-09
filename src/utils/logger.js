const log = (level, message, data = null) => {
  const time = new Date().toISOString();

  if (data) {
    console.log(`[${time}] [${level}] ${message}`, data);
  } else {
    console.log(`[${time}] [${level}] ${message}`);
  }
};

module.exports = {
  info: (msg, data) => log('INFO', msg, data),
  warn: (msg, data) => log('WARN', msg, data),
  error: (msg, data) => log('ERROR', msg, data)
};
