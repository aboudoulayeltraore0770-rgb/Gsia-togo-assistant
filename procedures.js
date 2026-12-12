const express=require('express');const pool=require('../config/db');const router=express.Router();
router.get('/',async(req,res,next)=>{try{const r=await pool.query("SELECT id,slug,title,category,short_description FROM procedures WHERE status='published' ORDER BY category,title");res.json({procedures:r.rows});}catch(e){next(e);}});
module.exports=router;
