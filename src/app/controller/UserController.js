import UserServices from "../services/UserServices.js";

class UserController {
  async store(request, response) {
    const data = request.body;

    const user = await UserServices.registerUser(data);

    return response.status(201).json(user);
  }

  async update(request, response) {
    const userId = request.userId;
    const data = request.body;

    const user = await UserServices.updateUser(userId, data);

    return response.status(200).json(user);
  }

  async delete(request, response) {
    const userId = request.userId;

    const user = await UserServices.deleteUser(userId);

    return response.status(200).json(user);
  }

  async showSelfEvents(request, response) {
    const userId = request.userId;

    const events = await UserServices.listSelfEvents(userId);
    return response.status(200).json(events);
  }
}

export default new UserController();
