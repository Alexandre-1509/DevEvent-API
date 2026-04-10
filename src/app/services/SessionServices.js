import { UserRepository } from "../repositories/UserRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppError } from "../../errors/AppErrors.js";

class SessionServices {
  async login(email, password) {
    const user = await UserRepository.FindByEmail(email);
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!user || !passwordMatch) {
      throw new AppError("E-mail ou senha incorretos!", 400);
    }

    const token = await jwt.sign(
      { id: user.id, email: user.email, password: user.password },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    return { user, token };
  }
}

export default new SessionServices();
