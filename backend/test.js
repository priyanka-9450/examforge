require("dotenv").config();
require("dotenv").config();
const dns = require("dns");

// Force Node.js to use Google Public DNS for SRV lookup
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");
console.log("Connecting to MongoDB Atlas...",process.env.NEW_MONGO_URI);

mongoose
  .connect(process.env.NEW_MONGO_URI)
  .then(() => {
    console.log("Connected Successfully");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });