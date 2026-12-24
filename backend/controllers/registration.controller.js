import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const createRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All registration fields are mandatory." });
    }
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Please select a valid event." });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Selected event does not exist." });

    const duplicate = await Registration.findOne({ rollNumber: rollNumber.trim(), eventId });
    if (duplicate) {
      return res.status(409).json({ message: "This student is already registered for this event." });
    }

    const currentCount = await Registration.countDocuments({ eventId });
    if (currentCount >= event.maxParticipants) {
      return res.status(409).json({ message: "This event has reached its participant limit." });
    }

    const registration = await Registration.create({
      studentName, rollNumber, email, department, eventId
    });
    const populated = await registration.populate("eventId", "title category venue eventDate");
    res.status(201).json({ message: "Student registered successfully.", registration: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "This student is already registered for this event." });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "Could not register student.", error: error.message });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch registrations.", error: error.message });
  }
};
