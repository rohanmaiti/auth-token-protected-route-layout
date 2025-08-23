const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.route");
require("./lib/db");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

const PORT = process.env.PORT || 8080;
app.listen(PORT, (err) => {
  if (err) console.log(err.message);
  else {
    console.log("server started at " + PORT);
  }
});

app.use("/api/auth", authRoutes); // have to hit auth/api/v1/login
