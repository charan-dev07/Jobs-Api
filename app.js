require('dotenv').config();
require('express-async-errors');
const express = require('express');
const app = express();
const authRouter  = require('./routes/auth');
const jobsRouter = require('./routes/jobs');
const connectDB = require('./db/connect');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');


const helmet = require('helmet');
const cors = require('cors');

const {rateLimit} = require('express-rate-limit');
app.set('trust proxy', 1);
app.use(express.json());
app.use(helmet());
app.use(cors());


const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    limit: 100,               
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        msg: 'Too many requests, please try again later'
    }
});
app.use(rateLimiter);


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Jobs API Documentation'
}));



const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
const authenticationMiddleware = require('./middleware/authentication');





app.use('/api/v1/auth',authRouter);
app.use('/api/v1/jobs',authenticationMiddleware,jobsRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();
