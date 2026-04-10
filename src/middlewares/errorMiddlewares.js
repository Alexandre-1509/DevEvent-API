export const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  console.error("Erro capturado", {
    message,
    stack: err.stack,
    statusCode,
  });

  res.status(statusCode).json({
    status: "Error",
    message: message,
  });
};
