module.exports = (err, req, res, next) => {
  const send = (status, message, errors) =>
    res.status(status).json({ success: false, message, errors });

  if (err.name === 'SequelizeUniqueConstraintError') return send(409, 'Email already exists');
  if (err.name === 'SequelizeValidationError') {
    return send(400, 'Validation failed', err.errors.map((e) => e.message));
  }
  if (err.type === 'entity.parse.failed') return send(400, 'Invalid JSON body');

  console.error(err);
  send(err.status || 500, 'Something went wrong on the server');
};
