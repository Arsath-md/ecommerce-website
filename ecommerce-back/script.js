const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const routers = require("./route/router");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "https://ecommerce-s74m.onrender.com",
    credentials: true,
  })
);

mongoose
  .connect(process.env.MONGO)
  .then(() => console.log("connected mongo db"))
  .catch((err) => console.error("there is an error in the mongo db ...." + err));

// 1) API routes first
app.use("/", routers);

// 2) Then the frontend build
app.use(express.static(path.join(__dirname, "dist")));

// 3) Catch-all last (works on Express 4 and 5)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});