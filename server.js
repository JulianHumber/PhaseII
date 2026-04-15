require('dotenv').config();
const express = require("express");
const cors = require("cors");
const session = require('express-session'); 
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const insuranceRoutes = require("./routes/insuranceRoutes");


const { keycloak, memoryStore } = require('./middleware/keycloakMiddleware');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'humber_secret_key',
  resave: false,
  saveUninitialized: true,
  store: memoryStore 
}));


app.use(keycloak.middleware());

app.use("/api/auth", authRoutes);            
app.use("/api/insurance", insuranceRoutes);  

app.get("/", (req, res) => {
  res.send("The Platform API is now up and running...");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: 'Something did go wrong in the server!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`The Server is running on port ${PORT}`);
  console.log('The MongoDB connection status: is now Pending...');
});