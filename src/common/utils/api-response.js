
export function sendSuccess(
  res,
  {
    message,
    data = null,
    meta = null,
    statusCode = 200,
  }
) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    meta,
  });
}

export function sendFailure(
  res,
  {
    message,
    errors = [],
    meta = null,
    statusCode = 500,
  }
) {
  return res.status(statusCode).json({
    success: false,
    message,
    data: null,
    errors,
    meta,
  });
}
