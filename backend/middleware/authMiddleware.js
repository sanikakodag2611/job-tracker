const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {

    // get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json("No token provided");
    }

    // verify token
    const decoded = jwt.verify(authHeader, "secretkey");

    // attach user id
    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json("Invalid token");
  }
};

module.exports = auth;
