import {Router} from 'express';import {z} from 'zod';import {prisma} from '../db.js';
export const tasksRouter=Router();
const schema=z.object({title:z.string().min(1),done:z.boolean().optional(),projectId:z.string().optional()});
tasksRouter.get('/',async(_req,res)=>res.json(await prisma.task.findMany({orderBy:{createdAt:'desc'}})));
tasksRouter.post('/',async(req,res)=>{const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({error:p.error.flatten()});res.status(201).json(await prisma.task.create({data:p.data}))});
tasksRouter.patch('/:id',async(req,res)=>res.json(await prisma.task.update({where:{id:req.params.id},data:req.body})));
tasksRouter.delete('/:id',async(req,res)=>{await prisma.task.delete({where:{id:req.params.id}});res.status(204).end()});
