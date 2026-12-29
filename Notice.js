const mongoose=require('mongoose');
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},category:{type:String,default:'Public Notice'},body:{type:String,required:true,trim:true},published:{type:Boolean,default:true},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
module.exports=mongoose.model('Notice',schema);
