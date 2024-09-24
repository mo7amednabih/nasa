const authRoute = require("./authRoute");
const quesRoute = require("./quesRoute");
const userRoute = require("./userRoute");
// Make sure your routes come after the session middleware

const mountRoutes = (app) => {
  app.use("/auth", authRoute);
  app.use("/question", quesRoute);
  app.use("/user", userRoute);
};

module.exports = mountRoutes;
