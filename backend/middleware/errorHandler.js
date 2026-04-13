const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: '🔐 Unauthorized' });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || '⚠️ Server Error',
  });
};

module.exports = errorHandler;
