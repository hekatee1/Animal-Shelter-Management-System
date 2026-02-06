const morgan = require('morgan');

const logger = (env) => {
  if (env === 'production') {
    return morgan('combined');
  }
  return morgan('dev');
};

module.exports = logger;

