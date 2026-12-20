import {Router} from 'express';import {z} from 'zod';import {prisma} from '../db.js';
export const projectsRouter=Router();
const schema=z.object({name:z.string().min(1),status:z.string().optional(),progress:z.number().min(0).max(100).optional()});
projectsRouter.get('/',async(_req,res)=>res.json(await prisma.project.findMany({orderBy:{createdAt:'desc'}})));
projectsRouter.post('/',async(req,res)=>{const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({error:p.error.flatten()});res.status(201).json(await prisma.project.create({data:p.data}))});
projectsRouter.patch('/:id',async(req,res)=>res.json(await prisma.project.update({where:{id:req.params.id},data:req.body})));
projectsRouter.delete('/:id',async(req,res)=>{await prisma.project.delete({where:{id:req.params.id}});res.status(204).end()});
