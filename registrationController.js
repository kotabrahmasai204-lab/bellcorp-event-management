import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

export const registerEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user;

    const event = await Event.findById(eventId);
    if (!event)
      return res.status(404).json({ message: "Event not found" });

    const existing = await Registration.findOne({ userId, eventId });
    if (existing)
      return res.status(400).json({ message: "Already registered" });

    const count = await Registration.countDocuments({ eventId });
    if (count >= event.capacity)
      return res.status(400).json({ message: "Event full" });

    await Registration.create({ userId, eventId });

    res.json({ message: "Registered successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
