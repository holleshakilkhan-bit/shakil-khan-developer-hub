import {useState} from 'react';import {Layout} from './components/Layout';
import {Dashboard} from './pages/Dashboard';import {Workspace} from './pages/Workspace';import {Studio} from './pages/Studio';
import {AiLab} from './pages/AiLab';import {Database} from './pages/Database';import {DevOps} from './pages/DevOps';import {Learning} from './pages/Learning';
const PAGES:Record<string,JSX.Element>={Dashboard:<Dashboard/>,Workspace:<Workspace/>,Studio:<Studio/>,'AI Lab':<AiLab/>,Database:<Database/>,DevOps:<DevOps/>,Learning:<Learning/>};
export default function App(){const [page,setPage]=useState('Dashboard');return <Layout page={page} setPage={setPage}>{PAGES[page]}</Layout>}
