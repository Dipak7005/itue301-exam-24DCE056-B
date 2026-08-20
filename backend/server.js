require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./db');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const appointmentsRouter = require('./routes/appointments');
const doctorsRouter = require('./routes/doctors');
const dbRoutes = require('./routes/dbRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB at startup
connectDB();

// Enable CORS and JSON body parsing
app.use(cors());
app.use(express.json());

// Global request logger middleware (must be registered before routes)
app.use(requestLogger);

// Mount API routes
app.use('/api/v1/appointments', appointmentsRouter);
app.use('/api/v1/doctors', doctorsRouter);
app.use('/api/v1/db', dbRoutes);

// Global error handler middleware (must be registered after all routes)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
