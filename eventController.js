import Event from "../models/Event.js";

export const getEvents = async (req, res) => {
  try {
    const { search, location, category } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (location) query.location = location;
    if (category) query.category = category;

    const events = await Event.find(query);
    res.json(events);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
