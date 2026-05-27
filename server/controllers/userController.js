const User = require("../models/User");
const Pin = require("../models/Pin");

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password");

    const pins = await Pin.find({
      user: req.params.id,
    });

    res.json({
      user,
      pins,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getUserProfile,
};