import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const createEvent = async (req, res) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;
    if (!title || !description || !category || !venue || !eventDate || maxParticipants === undefined) {
      return res.status(400).json({ message: "All event fields are required." });
    }

    const event = await Event.create({
      title, description, category, venue, eventDate, maxParticipants
    });
    res.status(201).json({ message: "Event created successfully.", event });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Could not create event.", error: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch events.", error: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid event ID." });
    }
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });

    // Remove registrations linked to the deleted event to avoid orphan records.
    await Registration.deleteMany({ eventId: event._id });
    res.json({ message: "Event and its registrations deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Could not delete event.", error: error.message });
  }
};
