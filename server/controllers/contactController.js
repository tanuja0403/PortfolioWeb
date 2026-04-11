import Contact from "../models/Contact.js";

export async function submitContact(req, res) {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "name, email, and message are required" });
    }
    const entry = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, id: entry._id });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to save message" });
  }
}
