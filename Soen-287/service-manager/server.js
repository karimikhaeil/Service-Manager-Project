const express = require("express");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const requestServiceRoutes = require("./routes/requestServiceRoutes");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5500",
  })
);

app.use(bodyParser.json());
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/requests", requestServiceRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found." });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
