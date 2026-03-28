const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./db");
const incidentRoutes = require("./routes/incidentRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* Database */

connectDB();

/* Serve Frontend */

app.use(express.static(path.join(__dirname, "../Frontend")));

/* Routes */

app.use("/api/incidents", incidentRoutes);
app.use("/api/admin", adminRoutes);

/* Server */

const PORT = 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
console.log("http://localhost:5000");
});