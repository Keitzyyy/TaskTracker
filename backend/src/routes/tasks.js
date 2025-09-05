const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const TaskController = require('../controllers/taskController');

router.get('/', auth, TaskController.listTasks);
router.get('/:id', auth, TaskController.getTaskById);
router.post('/', auth, TaskController.createTask);
router.put('/:id', auth, TaskController.updateTask);
router.delete('/:id', auth, TaskController.deleteTask);
router.get('/stats/summary', auth, TaskController.getTaskStats);

module.exports = router;


