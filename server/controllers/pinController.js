const Pin = require("../models/Pin");


const createPin = async (req, res) => {
  try {
    const { title, image, description } = req.body;

    const pin = await Pin.create({
      title,
      image,
      description,
      user: req.user, //  IMPORTANT
    });
console.log("USER ID:", req.user);

  res.json({ message: "Pin created" });
    res.status(201).json(pin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPins = async (req, res) => {
  try {
    const pins = await Pin.find().populate("user", "username");
    res.json(pins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deletePin = async (req, res) => {
  try {
    await Pin.findByIdAndDelete(req.params.id);
    res.json({ message: "Pin deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getPinById = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id).populate("user", "username");

    if (!pin) {
      return res.status(404).json({ message: "Pin not found" });
    }

    res.json(pin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createPin, getPins, deletePin, getPinById };