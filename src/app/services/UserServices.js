import { UserRepository } from "../repositories/UserRepository.js";
import bcrypt from "bcrypt";
import { AppError } from "../../errors/AppErrors.js";

class UserService {
  async registerUser(data) {
    const emailAlreadyRegistered = await UserRepository.FindByEmail(data.email);

    if (emailAlreadyRegistered) {
      throw new AppError("Este e-mail já está cadastrado!", 409);
    }

    const hash = await bcrypt.hash(data.password, 10);

    const user = await UserRepository.CreateUser(data, hash);

    return user;
  }

  async updateUser(userId, data) {
    const user = await UserRepository.FindById(userId);

    if (!user) {
      throw new AppError("Usuário não encontrado!", 404);
    }

    const payload = { ...data };

    if (payload.password) {
      const hash = await bcrypt.hash(payload.password, 10);
      payload.password = hash;
    }

    user.update(payload);

    return user;
  }

  async deleteUser(userId) {
    const user = await UserRepository.FindById(userId);

    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }

    user.destroy();

    return user;
  }

  async listSelfEvents(userId) {
    const events = await UserRepository.ShowMyEnvents(userId);

    if (!events) {
      return "Sem eventos cadatrados";
    }

    return events;
  }
}

export default new UserService();
