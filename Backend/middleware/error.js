const isProduction = process.env.NODE_ENV === 'production'

const errorHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err)

  let status  = err.statusCode || err.status || 500
  let message = err.message || 'Internal server error.'

  // Mongoose field validation
  if (err.name === 'ValidationError') {
    status  = 400
    message = Object.values(err.errors).map((e) => e.message).join(', ')
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    status  = 400
    message = 'Invalid ID format.'
  }

  // MongoDB duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field'
    status  = 409
    message = `${field} already exists.`
  }

  // JSON parse failure
  if (err.type === 'entity.parse.failed') {
    status  = 400
    message = 'Request body must be valid JSON.'
  }

  // Body too large
  if (err.type === 'entity.too.large') {
    status  = 413
    message = 'Request body too large.'
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError')  { status = 401; message = 'Invalid token.' }
  if (err.name === 'TokenExpiredError')  { status = 401; message = 'Token expired.' }

  // Log server errors (do not log 4xx in production)
  if (status >= 500) {
    console.error(`[${new Date().toISOString()}] Server Error:`, err)
  }

  // Never send stack traces or internal details to clients in production
  if (isProduction && status >= 500) {
    message = 'Internal server error.'
  }

  return res.status(status).json({ success: false, message })
}

export default errorHandler
