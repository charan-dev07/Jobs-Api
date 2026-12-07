const {UnauthenticatedError} = require('../errors');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const authenticationMiddleware = async(req,res,next)=>{

    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        throw new UnauthenticatedError('No token authentication is provided');
    }


   const token  = authHeader.split(' ')[1];
   try{
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const {userid, username} = decoded;
  req.user = {userid,username};
   next();

   }

   catch(error){
throw new UnauthenticatedError('Verification failed');
   }















}

module.exports = authenticationMiddleware;