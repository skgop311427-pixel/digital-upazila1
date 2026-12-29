const router=require('express').Router();const Notice=require('../models/Notice');
router.get('/',async(req,res,next)=>{try{res.json(await Notice.find({published:true}).sort({createdAt:-1}).limit(30).select('title category body createdAt'))}catch(e){next(e)}});
module.exports=router;
