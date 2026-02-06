const http = require('http');
const app = require('./app');
const connectDatabase = require('./config/db');
const env = require('./config/env');

const startServer = async () => {
  await connectDatabase();

  const server = http.createServer(app);

  server.listen(env.port, () => {
    console.log(`Animal Welfare System API running on port ${env.port}`);
  });
};

startServer();

