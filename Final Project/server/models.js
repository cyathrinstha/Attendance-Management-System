import mongoose from 'mongoose';
const {Schema,model}=mongoose;
const text={type:String,trim:true,required:true};
const code={...text,uppercase:true};
const assignment=new Schema({classCode:code,subjectCode:code},{_id:false});
const userSchema=new Schema({code:{...code,unique:true},name:text,email:{...text,lowercase:true,unique:true},passwordHash:{...text,select:false},role:{type:String,enum:['student','teacher','admin'],required:true},active:{type:Boolean,default:true},approved:{type:Boolean,default:true},classCode:{type:String,default:''},assignments:{type:[assignment],default:[]}},{timestamps:true});
export const User=model('User',userSchema);
export const ClassRoom=model('ClassRoom',new Schema({code:{...code,unique:true},name:text,section:text,course:text,subjects:[String]},{timestamps:true}));
export const Subject=model('Subject',new Schema({code:{...code,unique:true},name:text},{timestamps:true}));
export const Attendance=model('Attendance',new Schema({classCode:code,subjectCode:code,date:text,teacherCode:code,records:[new Schema({studentCode:code,studentName:text,status:{type:String,enum:['Present','Absent','Late'],required:true}},{_id:false})]},{timestamps:true}).index({classCode:1,subjectCode:1,date:1},{unique:true}));
export const Session=model('Session',new Schema({tokenHash:{...text,unique:true},userId:{type:Schema.Types.ObjectId,ref:'User',required:true},expiresAt:{type:Date,required:true,expires:0}}));
export async function connect(){await mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/amsdb');await Promise.all([User.init(),ClassRoom.init(),Subject.init(),Attendance.init(),Session.init()]);}
