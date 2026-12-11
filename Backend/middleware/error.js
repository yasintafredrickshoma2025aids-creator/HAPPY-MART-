const errorHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err)

  let status  = err.statusCode || err.status || 500
  let message = err.message || 'Internal server error.'

  // Mongoose validation
  if (err.name === 'ValidationError') {
    status  = 400
    message = Object.values(err.errors).map((e) => e.message).join(', ')
  }

  // Mongoose cast (bad ObjectId)
  if (err.name === 'CastError') {
    status  = 400
    message = 'Invalid ID format.'
  }

  // Duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field'
    status  = 409
    message = `${field} already exists.`
  }

  // JSON parse error
  if (err.type === 'entity.parse.failed') {
    status  = 400
    message = 'Request body must be valid JSON.'
  }

  if (status >= 500) console.error('Server error:', err)

  return res.status(status).json({ success: false, message })
}

export default errorHandler
