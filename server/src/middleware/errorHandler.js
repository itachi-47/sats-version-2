const { ZodError } = require('zod');

function errorHandler(err, req, res, next) {
  const isProd = process.env.NODE_ENV === 'production';

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'ValidationError',
      details: err.errors?.map(e => ({ path: e.path, message: e.message }))
    });
  }

  const status = err.statusCode || err.status || 500;

  return res.status(status).json({
    error: err.name || 'Error',
    message: isProd ? 'Something went wrong' : (err.message || 'Unknown error')
  });
}

module.exports = { errorHandler };
