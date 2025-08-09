const express = require('express');
const multer = require('multer');
const path = require('path');
const { Worker } = require('worker_threads');

const upload = express.Router();
const uploadsDir = path.join(__dirname, '..', 'uploads');
const fs = require('fs');

if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        const unique = Date.now() + '-' + file.originalname;
        cb(null, unique);
    }
});
const uploadMiddleware = multer({ storage });

upload.post('/', uploadMiddleware.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'file required' });
    const worker = new Worker(path.join(__dirname, '..', 'workers', 'uploadWorker.js'), {
        workerData: { filePath: req.file.path }
    });
    worker.on('message', msg => {
        res.json(msg);
    });
    worker.on('error', err => {
        res.status(500).json({ error: err.message });
    });
});

module.exports = upload;
