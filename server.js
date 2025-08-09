require('dotenv').config();
const express = require('express');
const cors = require('cors')
const path = require("path")
const db = require('./utils/db');
const cpuMonitor = require('./utils/cpuMonitor');
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./assets/swagger-output.json");



const uploadRouter = require('./routes/upload');
const policyRouter = require('./routes/policy');
const scheduleRouter = require('./routes/schedule');
const schemaRouter = require('./routes/schema');

const app = express();
app.use(express.json());
app.use(cors())

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use('/policy', policyRouter);
app.use('/schedule', scheduleRouter);
app.use('/schema', schemaRouter);
app.use('/upload', uploadRouter);

const PORT = process.env.PORT || 3000;

db.connect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
}).catch(err => {
    console.error('Failed to connect to DB', err);
    process.exit(1);
});

// start CPU monitor
cpuMonitor.startMonitor(70);
