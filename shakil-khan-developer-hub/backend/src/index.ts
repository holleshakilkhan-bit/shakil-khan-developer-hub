import express from 'express';import cors from 'cors';
import {projectsRouter} from './routes/projects.js';import {tasksRouter} from './routes/tasks.js';import {contentRouter} from './routes/content.js';
const app=express();app.use(cors());app.use(express.json());
app.get('/health',(_req,res)=>res.json({ok:true,service:'SHAKIL KHAN DEVELOPER HUB'}));
app.use('/api/projects',projectsRouter);app.use('/api/tasks',tasksRouter);app.use('/api',contentRouter);
app.use((err:any,_req:any,res:any,_next:any)=>res.status(err.status||500).json({error:err.message||'Server error'}));
app.listen(process.env.PORT||4000,()=>console.log('API running'));
