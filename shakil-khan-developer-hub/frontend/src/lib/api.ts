const API=import.meta.env.VITE_API_URL||'http://localhost:4000';
export async function api(path:string,init?:RequestInit){const r=await fetch(API+path,{headers:{'Content-Type':'application/json'},...init});if(!r.ok)throw new Error(await r.text());return r.status===204?null:r.json()}
