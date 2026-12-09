const express = require ('express');
const router = express.Router();
const {getAllJobs,getJob,createJob,updateJob,deleteJob} = require('../controllers/jobs');

/**
 * @openapi
 * /api/v1/jobs:
 *   get:
 *     tags: [Jobs]
 *     summary: Get the authenticated user's jobs
 *     description: Returns jobs whose createdBy matches the user id in the JWT, sorted by createdAt in ascending order. An account with no jobs receives an empty array.
 *     operationId: getAllJobs
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: The authenticated user's jobs.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/JobsResponse'
 *             example:
 *               jobs:
 *                 - _id: 665f1b2c3d4e5f60718293a1
 *                   company: Atlassian
 *                   position: Software Engineer
 *                   status: pending
 *                   createdBy: 665f1b2c3d4e5f60718293a4
 *                   createdAt: '2026-12-09T10:30:00.000Z'
 *                   updatedAt: '2026-12-09T10:30:00.000Z'
 *                   __v: 0
 *       '401':
 *         description: JWT is missing, malformed, invalid, or expired.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missingToken:
 *                 value:
 *                   msg: No token authentication is provided
 *               invalidToken:
 *                 value:
 *                   msg: Verification failed
 *       '429':
 *         description: More than 100 requests from this IP within 15 minutes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Too many requests, please try again later
 *       '500':
 *         description: Unexpected server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Something went wrong, please try again later
 *   post:
 *     tags: [Jobs]
 *     summary: Create a job
 *     description: Creates a job for the authenticated user. createdBy is assigned from the JWT and any supplied createdBy value is overwritten. status defaults to pending.
 *     operationId: createJob
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/JobCreateInput'
 *           examples:
 *             pendingJob:
 *               summary: Create a job with the default pending status
 *               value:
 *                 company: Atlassian
 *                 position: Software Engineer
 *             interviewJob:
 *               summary: Set an application status
 *               value:
 *                 company: Shopify
 *                 position: Backend Developer
 *                 status: interview
 *     responses:
 *       '201':
 *         description: Job created for the authenticated user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/JobResponse'
 *             example:
 *               job:
 *                 _id: 665f1b2c3d4e5f60718293a1
 *                 company: Atlassian
 *                 position: Software Engineer
 *                 status: pending
 *                 createdBy: 665f1b2c3d4e5f60718293a4
 *                 createdAt: '2026-12-09T10:30:00.000Z'
 *                 updatedAt: '2026-12-09T10:30:00.000Z'
 *                 __v: 0
 *       '400':
 *         description: Required job fields are missing or a field fails Mongoose validation.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missingCompany:
 *                 value:
 *                   msg: please provide the company name
 *               invalidStatus:
 *                 value:
 *                   msg: status is not a valid enum value for path status
 *       '401':
 *         description: JWT is missing, malformed, invalid, or expired.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: No token authentication is provided
 *       '429':
 *         description: More than 100 requests from this IP within 15 minutes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Too many requests, please try again later
 *       '500':
 *         description: Unexpected server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Something went wrong, please try again later
 */
router.route('/').get(getAllJobs).post(createJob);

/**
 * @openapi
 * /api/v1/jobs/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: MongoDB ObjectId of the job.
 *       schema:
 *         type: string
 *         pattern: '^[0-9a-fA-F]{24}$'
 *       example: 665f1b2c3d4e5f60718293a1
 *   get:
 *     tags: [Jobs]
 *     summary: Get one of the authenticated user's jobs
 *     description: Retrieves a job only when its id and createdBy match the request and authenticated user. A job owned by someone else is reported as not found.
 *     operationId: getJob
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Job retrieved.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/JobResponse'
 *             example:
 *               job:
 *                 _id: 665f1b2c3d4e5f60718293a1
 *                 company: Atlassian
 *                 position: Software Engineer
 *                 status: interview
 *                 createdBy: 665f1b2c3d4e5f60718293a4
 *                 createdAt: '2026-12-09T10:30:00.000Z'
 *                 updatedAt: '2026-12-10T08:15:00.000Z'
 *                 __v: 0
 *       '401':
 *         description: JWT is missing, malformed, invalid, or expired.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Verification failed
 *       '404':
 *         description: Job id is invalid, does not exist, or is not owned by this user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               notFound:
 *                 value:
 *                   msg: No job with the id
 *               invalidId:
 *                 value:
 *                   msg: "No item found with id : invalid-id"
 *       '429':
 *         description: More than 100 requests from this IP within 15 minutes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Too many requests, please try again later
 *       '500':
 *         description: Unexpected server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Something went wrong, please try again later
 *   patch:
 *     tags: [Jobs]
 *     summary: Update one of the authenticated user's jobs
 *     description: Updates a job whose current id and createdBy match the request and authenticated user. Both company and position are required, even when changing only status. Only company, position, and status are updateable; createdBy is never changed by this endpoint.
 *     operationId: updateJob
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/JobUpdateInput'
 *           example:
 *             company: Atlassian
 *             position: Senior Software Engineer
 *             status: interview
 *     responses:
 *       '200':
 *         description: Job updated.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdatedJobResponse'
 *             example:
 *               updatedJob:
 *                 _id: 665f1b2c3d4e5f60718293a1
 *                 company: Atlassian
 *                 position: Senior Software Engineer
 *                 status: interview
 *                 createdBy: 665f1b2c3d4e5f60718293a4
 *                 createdAt: '2026-12-09T10:30:00.000Z'
 *                 updatedAt: '2026-12-10T08:15:00.000Z'
 *                 __v: 0
 *       '400':
 *         description: company or position is missing, or a value fails Mongoose validation.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missingFields:
 *                 value:
 *                   msg: Please provide both the company and the position
 *               invalidStatus:
 *                 value:
 *                   msg: status is not a valid enum value for path status
 *       '401':
 *         description: JWT is missing, malformed, invalid, or expired.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: No token authentication is provided
 *       '404':
 *         description: Job id is invalid, does not exist, or is not owned by this user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: No job with the id
 *       '429':
 *         description: More than 100 requests from this IP within 15 minutes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Too many requests, please try again later
 *       '500':
 *         description: Unexpected server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Something went wrong, please try again later
 *   delete:
 *     tags: [Jobs]
 *     summary: Delete one of the authenticated user's jobs
 *     description: Deletes a job only when its id and createdBy match the request and authenticated user. A job owned by someone else is reported as not found.
 *     operationId: deleteJob
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Job deleted; the deleted document is returned under deletejob.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeletedJobResponse'
 *             example:
 *               deletejob:
 *                 _id: 665f1b2c3d4e5f60718293a1
 *                 company: Atlassian
 *                 position: Senior Software Engineer
 *                 status: interview
 *                 createdBy: 665f1b2c3d4e5f60718293a4
 *                 createdAt: '2026-12-09T10:30:00.000Z'
 *                 updatedAt: '2026-12-10T08:15:00.000Z'
 *                 __v: 0
 *       '401':
 *         description: JWT is missing, malformed, invalid, or expired.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Verification failed
 *       '404':
 *         description: Job id is invalid, does not exist, or is not owned by this user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: No job with the id
 *       '429':
 *         description: More than 100 requests from this IP within 15 minutes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Too many requests, please try again later
 *       '500':
 *         description: Unexpected server error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Something went wrong, please try again later
 */
router.route('/:id').get(getJob).patch(updateJob).delete(deleteJob);

module.exports  = router;
