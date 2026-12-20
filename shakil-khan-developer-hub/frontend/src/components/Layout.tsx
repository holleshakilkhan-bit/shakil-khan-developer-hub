import {ReactNode,useState} from 'react';
export const MODULES=['Dashboard','Workspace','Studio','AI Lab','Database','DevOps','Learning'];
export function Layout({page,setPage,children}:{page:string,setPage:(p:string)=>void,children:ReactNode}){
const [dark,setDark]=useState(true);
return <div className={dark?'dark':''}><div className="min-h-screen bg-slate-100 dark:bg-[#070b24] text-slate-900 dark:text-white">
<header className="p-4 flex justify-between"><h1 className="font-extrabold">SHAKIL KHAN <span className="text-sky-400">DEVELOPER HUB</span></h1><button onClick={()=>setDark(!dark)}>Theme</button></header>
<div className="flex"><aside className="hidden md:flex flex-col gap-2 p-4 w-56">{MODULES.map(m=><button key={m} onClick={()=>setPage(m)} className={page===m?'bg-violet-600 text-white rounded-xl p-3 text-left':'p-3 text-left'}>{m}</button>)}</aside>
<main className="flex-1 p-4 pb-24 md:pb-6">{children}</main></div>
<nav className="md:hidden fixed bottom-0 inset-x-0 flex overflow-x-auto bg-white dark:bg-[#10163a] border-t">{MODULES.map(m=><button key={m} onClick={()=>setPage(m)} className="flex-1 p-3 text-xs">{m}</button>)}</nav>
</div></div>}
