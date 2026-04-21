module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.message === 'NOT_FOUND') {
    return res.status(404).json({ message: 'Not found' });
  }

  if (err.message === 'VALIDATION_ERROR') {
    return res.status(400).json({ message: 'Validation error' });
  }

  res.status(500).json({ message: 'Internal server error' });
};