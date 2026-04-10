import jwt from "jsonwebtoken";

export const authMiddleware = (request, response, next) => {
  const authToken = request.headers.authorization;

  if (!authToken) {
    return response.status(401).json("Token not provided");
  }

  const token = authToken.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    request.userId = decoded.id;
    request.userName = decoded.name;
    request.userEmail = decoded.userEmail;

    return next();
  } catch (error) {
    return response.status(403).json("Token not authorized");
  }
};
