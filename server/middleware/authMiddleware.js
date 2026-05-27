const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  console.log("🔥 MIDDLEWARE RUNNING");

  const authHeader = req.headers.authorization;

  console.log("AUTH HEADER:", authHeader);

  if (!authHeader) {
    console.log("❌ NO AUTH HEADER");

    return res.status(401).json({
      message: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  console.log("TOKEN:", token);

  try {
    const decoded = jwt.verify(token, "secret");

    console.log("✅ DECODED TOKEN:", decoded);

    req.user = decoded.id;

    console.log("✅ USER ID SET:", req.user);

    next();
  } catch (err) {
    console.log("❌ JWT ERROR:", err.message);

    return res.status(401).json({
      message: "Token invalid",
    });
  }
};