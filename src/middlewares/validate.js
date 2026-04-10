export default (schema) => async (request, response, next) => {
  try {
    await schema.validateSync(request.body, {
      abortEarly: false,
      strict: true,
    });
    return next();
  } catch (error) {
    return response.status(400).json({ error: error.message });
  }
};
