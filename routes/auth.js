const express = require ('express');
const router = express.Router();


const {login,register} = require ('../controllers/auth');
/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     tags: [Authentication]
 *     summary: Register a user
 *     description: Creates a user account and returns a JWT. Email addresses must be unique. Passwords must be at least 6 characters and are hashed before storage.
 *     operationId: registerUser
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *           example:
 *             name: Charan Kumar
 *             email: charan@example.com
 *             password: secret123
 *     responses:
 *       '201':
 *         description: User registered; the returned user contains only the name.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               user:
 *                 name: Charan Kumar
 *               token: <JWT returned by the API>
 *       '400':
 *         description: Mongoose validation failed or the email address is already registered.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               validation:
 *                 value:
 *                   msg: Please provide valid emailid
 *               duplicateEmail:
 *                 value:
 *                   msg: Duplicate value entered for email field, please choose another value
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
router.route('/register').post(register);

/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags: [Authentication]
 *     summary: Log in
 *     description: Verifies the email and password and returns the user's name and a JWT.
 *     operationId: loginUser
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLogin'
 *           example:
 *             email: charan@example.com
 *             password: secret123
 *     responses:
 *       '200':
 *         description: Credentials accepted; the JWT expires after 30 days.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *             example:
 *               user:
 *                 name: Charan Kumar
 *               token: <JWT returned by the API>
 *       '400':
 *         description: Email or password was omitted.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: please provide email and password
 *       '401':
 *         description: Email or password is invalid.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               msg: Invalid Credentials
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
router.route('/login').post(login);

module.exports= router;
