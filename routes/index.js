const authRoute = require("./authRoute");
const quesRoute = require("./quesRoute");
// Make sure your routes come after the session middleware

const mountRoutes = (app) => {
  app.use("/auth", authRoute);
  app.use("/question", quesRoute);
};

module.exports = mountRoutes;
