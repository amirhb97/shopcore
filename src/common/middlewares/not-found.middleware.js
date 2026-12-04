export function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: 'Route not found',
    data: null,
    errors: [],
  });
}