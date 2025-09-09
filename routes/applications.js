const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { validateRequest, applicationSchemas } = require('../middleware/validation');

/**
 * @swagger
 * components:
 *   schemas:
 *     Application:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         registrationType:
 *           type: string
 *           enum: [KWIGA_IMYUGA, GUSHAKIRWA_AKAZI]
 *         firstName:
 *           type: string
 *         lastName:
 *           type: string
 *         nationalId:
 *           type: string
 *         gender:
 *           type: string
 *           enum: [GABO, GORE]
 *         status:
 *           type: string
 *           enum: [PENDING, ACCEPTED, REJECTED, CANCELLED]
 */

/**
 * @swagger
 * /api/applications:
 *   post:
 *     summary: Create a new application
 *     tags: [Applications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Application'
 *     responses:
 *       201:
 *         description: Application created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', validateRequest(applicationSchemas.create), applicationController.createApplication);

/**
 * @swagger
 * /api/applications:
 *   get:
 *     summary: Get all applications (Admin only)
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, ACCEPTED, REJECTED, CANCELLED]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Applications retrieved successfully
 */
router.get('/', authenticateToken, requireRole(['ADMIN']), applicationController.getAllApplications);

/**
 * @swagger
 * /api/applications/{id}:
 *   get:
 *     summary: Get application by ID
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Application retrieved successfully
 *       404:
 *         description: Application not found
 */
router.get('/:id', authenticateToken, requireRole(['ADMIN']), applicationController.getApplicationById);

/**
 * @swagger
 * /api/applications/{id}/status:
 *   patch:
 *     summary: Update application status (Admin only)
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [PENDING, ACCEPTED, REJECTED, CANCELLED]
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Application status updated successfully
 */
router.patch('/:id/status', authenticateToken, requireRole(['ADMIN']), validateRequest(applicationSchemas.updateStatus), applicationController.updateApplicationStatus);

module.exports = router;
