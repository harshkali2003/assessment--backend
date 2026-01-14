const express = require("express")
const router = express.Router()

const tasks = require("./admin.controller")
const {verifyAdmin , verifyToken} = require("../middleware/jwtmidlleware")

/**
 * @swagger
 * /admin/all:
 *   get:
 *     summary: Get all tasks (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all tasks
 */
router.get("/all", verifyToken, verifyAdmin, tasks.getAllTask);

/**
 * @swagger
 * /admin/{id}:
 *   delete:
 *     summary: Delete a task (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete("/:id", verifyToken, verifyAdmin, tasks.deleteTask);

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */
router.get("/", verifyToken, verifyAdmin, tasks.allUser);

/**
 * @swagger
 * /admin/{id}:
 *   get:
 *     summary: Get user by ID (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 */
router.get("/:id", verifyToken, verifyAdmin, tasks.getUserById);

/**
 * @swagger
 * /admin/user/{id}:
 *   delete:
 *     summary: Delete a user (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete("/user/:id", verifyToken, verifyAdmin, tasks.deleteUser);

module.exports = router