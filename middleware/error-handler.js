const { CustomAPIError } = require('../errors')
const { StatusCodes } = require('http-status-codes')

const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    return res
      .status(err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: err.message })
  }

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((item) => item.message)
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: messages.join(', ') || 'Validation failed' })
  }

  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue || err.keyPattern || {})
    const message = fields.length
      ? `Duplicate value entered for ${fields.join(', ')} field, please choose another value`
      : 'Duplicate value entered, please choose another value'

    return res.status(StatusCodes.BAD_REQUEST).json({ msg: message })
  }

  if (err.name === 'CastError') {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: `No item found with id : ${err.value}` })
  }

  return res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json({ msg: 'Something went wrong, please try again later' })
}

module.exports = errorHandlerMiddleware
