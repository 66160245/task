const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Import routes 
const taskRoutes = require("./routes/tasks");



const app = express();