const Job = require('../models/Job');
const {StatusCodes} = require('http-status-codes')
const {BadRequestError, NotFoundError}  = require('../errors');

const getAllJobs = async (req,res)=>{

const id = req.user.userid;
const jobs = await Job.find({createdBy: id}).sort('createdAt');
return res.status(StatusCodes.OK).json({jobs});


}

const getJob = async (req,res)=>{

const jobid  = req.params.id;
const loggedid = req.user.userid;
const job = await Job.findOne({
    _id: jobid, 
    createdBy:loggedid
});

if(!job){
    throw new NotFoundError('No job with the id');

}

res.status(StatusCodes.OK).json({job});

}


const createJob = async (req,res)=>{
req.body.createdBy = req.user.userid;
const job = await Job.create(req.body);
res.status(StatusCodes.CREATED).json({job});
}
const updateJob = async (req,res)=>{

const jobid = req.params.id;
const userid  = req.user.userid;

const {company, position}  = req.body;
if(!company || !position){
    throw new BadRequestError('Please provide both the company and the position');
}

const updates = {company, position};
if (Object.prototype.hasOwnProperty.call(req.body, 'status')) {
    updates.status = req.body.status;
}

const updatedJob = await Job.findOneAndUpdate({
    _id: jobid,
    createdBy:userid
},updates,
{
    new: true,
    runValidators:true
});

if(!updatedJob){
    throw new NotFoundError('No job with the id ');
}
return res.status(StatusCodes.OK).json({updatedJob});





}
const deleteJob = async (req,res)=>{


const jobid = req.params.id;
const userid  = req.user.userid;


const deletejob =await Job.findOneAndDelete({
    _id : jobid,
    createdBy:userid
});


if(!deletejob){
    throw new NotFoundError('No job with the id ');
}
return res.status(StatusCodes.OK).json({deletejob});





}

module.exports = {
    getAllJobs, createJob,updateJob,deleteJob,getJob
}
