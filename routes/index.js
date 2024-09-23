const authRoute = require("./authRoute");

// Make sure your routes come after the session middleware

const mountRoutes = (app) => {
  app.use("/auth", authRoute);
};

module.exports = mountRoutes;
