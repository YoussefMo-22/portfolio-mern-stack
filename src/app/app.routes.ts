import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { About } from './layout/about/about';
import { Projects } from './layout/projects/projects';
import { Skills } from './layout/skills/skills';
import { Contact } from './layout/contact/contact';
import { Dashboard } from './dashboard/dashboard';
import { Home as HomeDashboard } from './dashboard/home/home';
import { About as AboutDashboard} from './dashboard/about/about';
import { Projects as ProjectsDashboard} from './dashboard/projects/projects';
import { Skills as SkillsDashboard} from './dashboard/skills/skills';
import { Contact as ContactDashboard} from './dashboard/contact/contact';

export const routes: Routes = [
    {path: '',component: Layout,children:[
        {path: '',redirectTo:'home',pathMatch:'full'},
        {path: 'home', component: Home},
        {path: 'about', component: About},
        {path: 'projects', component: Projects},
        {path: 'skills', component: Skills},
        {path: 'contact', component: Contact},
    ]},
    {path: 'dashboard',component:Dashboard,children:[
        {path: '',redirectTo:'home',pathMatch:'full'},
        {path: 'home', component: HomeDashboard},
        {path: 'about', component: AboutDashboard},
        {path: 'projects', component: ProjectsDashboard},
        {path: 'skills', component: SkillsDashboard},
        {path: 'contact', component: ContactDashboard},
    ]}
];
