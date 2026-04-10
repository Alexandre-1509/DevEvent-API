import EventServices from "../services/EventServices.js";

class EventController {
  async store(request, response) {
    const userId = request.userId;
    const data = request.body;

    const event = await EventServices.createEvent(data, userId);

    return response.status(201).json(event);
  }

  async index(_request, response) {
    const events = await EventServices.allEvents();

    return response.status(200).json(events);
  }

  async update(request, response) {
    const eventId = request.params.id;
    const data = request.body;

    const event = await EventServices.updateEvent(eventId, data);

    return response.status(200).json(event);
  }

  async delete(request, response) {
    const eventId = request.params.id;

    const event = await EventServices.deleteEvent(eventId);

    return response.status(200).json(event);
  }

  async subscribe(request, response) {
    const userId = request.userId;
    const eventId = request.params.id;

    const eventSubscribed = await EventServices.subscribeEvent(userId, eventId);

    return response.status(201).json(eventSubscribed);
  }
}

export default new EventController();
