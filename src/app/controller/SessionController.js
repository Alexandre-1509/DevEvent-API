import SessionServices from "../services/SessionServices.js";

class SessionController {
  async store(request, response) {
    const { email, password } = request.body;

    const { user, token } = await SessionServices.login(email, password);

    return response.status(200).json({ user, token });
  }
}

export default new SessionController();
