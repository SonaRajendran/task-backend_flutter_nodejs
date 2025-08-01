const express = require('express');
const router = express.Router();
const { Task } = require('../models/Task');
const authMiddleware = require('../middlewares/auth');
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });

router.get('/', authMiddleware, async (req, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
});

router.post('/', authMiddleware, upload.single('file'), async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    fileUrl: req.file ? req.file.path : null,
    userId: req.user.id,
  });
  res.json(task);
});

module.exports = router;
