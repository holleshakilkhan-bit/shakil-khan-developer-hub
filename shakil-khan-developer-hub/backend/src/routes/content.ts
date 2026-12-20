import {Router} from 'express';import {prisma} from '../db.js';
export const contentRouter=Router();
for(const [path,model] of [['notes','note'],['prompts','prompt'],['snippets','snippet']] as const){
 contentRouter.get('/'+path,async(_req,res)=>res.json(await (prisma as any)[model].findMany({orderBy:{createdAt:'desc'}})));
 contentRouter.post('/'+path,async(req,res)=>res.status(201).json(await (prisma as any)[model].create({data:req.body})));
 contentRouter.delete('/'+path+'/:id',async(req,res)=>{await (prisma as any)[model].delete({where:{id:req.params.id}});res.status(204).end()});
}
