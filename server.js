const express = require('express');
const connectDB = require('./db');
const dotenv = require('dotenv');
require('dotenv').config();
const routes=require('./routes');



const app = express();
app.use(express.json()); // Parse JSON bodies

// Connect to MongoDB
connectDB();

app.use("/",routes)

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});

