const express=require('express');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const {z}=require('zod');
const pool=require('../config/db');
const {requireAuth}=require('../middleware/auth');
const router=express.Router();
const registerSchema=z.object({fullName:z.string().trim().min(2).max(120),email:z.string().trim().email().max(190),phone:z.string().trim().max(30).optional().or(z.literal('')),password:z.string().min(10).max(128)});
const loginSchema=z.object({email:z.string().trim().email().max(190),password:z.string().min(1).max(128)});
function publicUser(u){return {id:u.id,fullName:u.full_name,email:u.email,phone:u.phone,role:u.role};}
function setSession(res,u){const token=jwt.sign({sub:u.id,role:u.role,email:u.email},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d',issuer:'gsia-togo-assistant'});res.cookie('gsia_session',token,{httpOnly:true,secure:process.env.COOKIE_SECURE==='true',sameSite:'lax',path:'/',maxAge:7*24*60*60*1000});}
router.post('/register',async(req,res,next)=>{try{const p=registerSchema.safeParse(req.body);if(!p.success)return res.status(400).json({error:'Informations invalides. Mot de passe : 10 caractères minimum.'});const d=p.data;const hash=await bcrypt.hash(d.password,12);const r=await pool.query('INSERT INTO users(full_name,email,phone,password_hash) VALUES($1,$2,$3,$4) RETURNING id,full_name,email,phone,role',[d.fullName,d.email.toLowerCase(),d.phone||null,hash]);setSession(res,r.rows[0]);res.status(201).json({user:publicUser(r.rows[0])});}catch(e){if(e.code==='23505')return res.status(409).json({error:'Cette adresse e-mail est déjà utilisée.'});next(e);}});
router.post('/login',async(req,res,next)=>{try{const p=loginSchema.safeParse(req.body);if(!p.success)return res.status(400).json({error:'Adresse e-mail ou mot de passe invalide.'});const r=await pool.query('SELECT id,full_name,email,phone,role,password_hash FROM users WHERE email=$1',[p.data.email.toLowerCase()]);const u=r.rows[0];if(!u||!(await bcrypt.compare(p.data.password,u.password_hash)))return res.status(401).json({error:'Adresse e-mail ou mot de passe incorrect.'});setSession(res,u);res.json({user:publicUser(u)});}catch(e){next(e);}});
router.get('/me',requireAuth,async(req,res,next)=>{try{const r=await pool.query('SELECT id,full_name,email,phone,role FROM users WHERE id=$1',[req.user.sub]);if(!r.rows[0])return res.status(401).json({error:'Compte introuvable.'});res.json({user:publicUser(r.rows[0])});}catch(e){next(e);}});
router.post('/logout',(req,res)=>{res.clearCookie('gsia_session',{httpOnly:true,secure:process.env.COOKIE_SECURE==='true',sameSite:'lax',path:'/'});res.json({ok:true});});
module.exports=router;
