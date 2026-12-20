import jwt from 'jsonwebtoken';
export function requireAuth(req:any,res:any,next:any){const h=req.headers.authorization||'';const token=h.replace('Bearer ','');
if(!token)return res.status(401).json({error:'Login required'});
try{req.user=jwt.verify(token,process.env.JWT_SECRET||'');next()}catch{res.status(401).json({error:'Invalid token'})}}
