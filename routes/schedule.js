const express = require('express');
const cron = require('node-cron');
const Message = require('../models/Message');
const { getCpuPercent } = require('../utils/cpuMonitor');
const router = express.Router();

router.post('/messages', async (req, res) => {
    try {
        const { message, day, time } = req.body;

        if (!message || day === undefined || !time) {
            return res.status(400).json({ error: 'message, day, and time are required' });
        }
        const now = new Date();
        const scheduledAt = new Date(
            now.getFullYear(),
            now.getMonth(),
            day, // set the date
            parseInt(time.split(':')[0], 10), // hours
            parseInt(time.split(':')[1], 10)  // minutes
        );

        const newMessage = new Message({
            message,
            day,
            time,
            scheduledAt
        });

        await newMessage.save();

        res.status(201).json(newMessage);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});


router.get('/monitor', async (req, res) => {
  try {
    const cpuPercent = await getCpuPercent(); // assuming async, else remove await
    res.status(200).json({
      message: `${new Date().toISOString()} CPU estimate: ${cpuPercent.toFixed(2)}%`
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get CPU usage' });
  }
});

module.exports = router;
