const mongoose = require("mongoose");
const MONGO_URI = process.env.MONGO_URI;

try {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("connected to DB");
    })
    .catch((err) => {
      console.log("Error connectiong to DB");
      console.log(err?.message);
    });
} catch (error) {
  console.log("Error connectiong to DB");
  console.log(error.message);
}
