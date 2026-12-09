const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Jobs API',
      version: '1.0.0',
      description: [
        'REST API for user accounts and job applications.',
        '',
        'Register or log in to receive a JWT. Use the **Authorize** button and enter the token value without the `Bearer ` prefix to try protected job operations. JWTs expire after 30 days.',
        '',
        'Every job operation requires a valid JWT. Job lists and job lookups are scoped to the authenticated user; a job that is not found or is not owned by that user returns 404.'
      ].join('\n')
    },
    servers: [
      {
        url: '/',
        description: 'The host serving this documentation (local or Render)'
      }
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'Public registration and login operations.'
      },
      {
        name: 'Jobs',
        description: 'Job application operations for the authenticated user.'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Paste the raw JWT returned by registration or login. Swagger UI adds the Bearer prefix.'
        }
      },
      schemas: {
        User: {
          type: 'object',
          description: 'Mongoose user fields. Passwords are hashed before storage and are never returned by the API.',
          properties: {
            name: {
              type: 'string',
              minLength: 3,
              maxLength: 50,
              example: 'Charan Kumar'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'charan@example.com'
            },
            password: {
              type: 'string',
              format: 'password',
              minLength: 6,
              writeOnly: true,
              example: 'secret123'
            }
          },
          required: ['name', 'email', 'password']
        },
        UserLogin: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'charan@example.com'
            },
            password: {
              type: 'string',
              format: 'password',
              minLength: 1,
              writeOnly: true,
              example: 'secret123'
            }
          },
          required: ['email', 'password']
        },
        UserSummary: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              example: 'Charan Kumar'
            }
          },
          required: ['name']
        },
        AuthResponse: {
          type: 'object',
          properties: {
            user: {
              $ref: '#/components/schemas/UserSummary'
            },
            token: {
              type: 'string',
              description: 'JWT containing userid and username claims; expires after 30 days.',
              example: '<JWT returned by the API>'
            }
          },
          required: ['user', 'token']
        },
        JobCreateInput: {
          type: 'object',
          description: 'The authenticated user is assigned to createdBy by the API. status is optional and defaults to pending.',
          properties: {
            company: {
              type: 'string',
              maxLength: 50,
              example: 'Atlassian'
            },
            position: {
              type: 'string',
              maxLength: 100,
              example: 'Software Engineer'
            },
            status: {
              type: 'string',
              enum: ['pending', 'interview', 'declined'],
              default: 'pending',
              example: 'pending'
            }
          },
          required: ['company', 'position'],
          additionalProperties: false
        },
        JobUpdateInput: {
          type: 'object',
          description: 'Both company and position are required by the controller for every PATCH request, including status-only changes. Only company, position, and status can be updated.',
          properties: {
            company: {
              type: 'string',
              maxLength: 50,
              example: 'Atlassian'
            },
            position: {
              type: 'string',
              maxLength: 100,
              example: 'Senior Software Engineer'
            },
            status: {
              type: 'string',
              enum: ['pending', 'interview', 'declined'],
              example: 'interview'
            }
          },
          required: ['company', 'position'],
          additionalProperties: false
        },
        Job: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              pattern: '^[0-9a-fA-F]{24}$',
              example: '665f1b2c3d4e5f60718293a1'
            },
            company: {
              type: 'string',
              maxLength: 50,
              example: 'Atlassian'
            },
            position: {
              type: 'string',
              maxLength: 100,
              example: 'Software Engineer'
            },
            status: {
              type: 'string',
              enum: ['pending', 'interview', 'declined'],
              example: 'pending'
            },
            createdBy: {
              type: 'string',
              pattern: '^[0-9a-fA-F]{24}$',
              description: 'ObjectId of the user associated with this job.',
              example: '665f1b2c3d4e5f60718293a4'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              example: '2026-12-09T10:30:00.000Z'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              example: '2026-12-09T10:30:00.000Z'
            },
            __v: {
              type: 'integer',
              example: 0
            }
          },
          required: ['_id', 'company', 'position', 'status', 'createdBy', 'createdAt', 'updatedAt', '__v']
        },
        JobsResponse: {
          type: 'object',
          properties: {
            jobs: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Job'
              }
            }
          },
          required: ['jobs']
        },
        JobResponse: {
          type: 'object',
          properties: {
            job: {
              $ref: '#/components/schemas/Job'
            }
          },
          required: ['job']
        },
        UpdatedJobResponse: {
          type: 'object',
          properties: {
            updatedJob: {
              $ref: '#/components/schemas/Job'
            }
          },
          required: ['updatedJob']
        },
        DeletedJobResponse: {
          type: 'object',
          properties: {
            deletejob: {
              $ref: '#/components/schemas/Job'
            }
          },
          required: ['deletejob']
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            msg: {
              type: 'string',
              example: 'Please provide both the company and the position'
            }
          },
          required: ['msg']
        }
      }
    }
  },
  // swagger-jsdoc's glob parser expects forward slashes on Windows.
  apis: [path.join(__dirname, '..', 'routes', '*.js').replace(/\\/g, '/')],
  failOnErrors: true
};

module.exports = swaggerJsdoc(options);
