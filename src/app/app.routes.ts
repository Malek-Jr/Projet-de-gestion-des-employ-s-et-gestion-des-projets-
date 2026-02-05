import { Routes } from '@angular/router';
import { DetailsempComponent } from './detailsemp/detailsemp.component';
import { EmployeComponent } from './employe/employe.component';
import { UpdateempComponent } from './updateemp/updateemp.component';
import { DashboardadminComponent } from './dashboardadmin/dashboardadmin.component';
import { ConnectComponent } from './connect/connect.component';
import { AddEmployeeComponent } from './add-employee/add-employee.component';
import { ProjectComponent } from './project/project.component';
import { AddProjectComponent } from './add-project/add-project.component';
import { UpdateprojectComponent } from './updateproject/updateproject.component';
import { DetailsprojectComponent } from './detailsproject/detailsproject.component';
import { HistoricComponent } from './historic/historic.component';
import { probGuard } from './guard/prob.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { projectGuard } from './guard/project.guard';
import { authGuard } from './guard/auth.guard';
import { IntrouvableComponent } from './introuvable/introuvable.component';
import { MdpComponent } from './mdp/mdp.component';
import { RenitialiserComponent } from './renitialiser/renitialiser.component';
import { decGuard } from './guard/dec.guard';
import { AddtaskComponent } from './addtask/addtask.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { UpdatetaskComponent } from './updatetask/updatetask.component';
import { KanbanBoardComponentComponent } from './kanban-board-component/kanban-board-component.component';
export const routes: Routes = [{path: '', pathMatch: 'full', redirectTo: 'connect'},{path:"employe", title:"Liste des employés", component:EmployeComponent,canActivate: [projectGuard]},{path:"employe/updateemp/:id", title:"Modifier les employés", component:UpdateempComponent,canActivate: [projectGuard]},{path:'dashboardadmin', title:"Dashboard", component:DashboardadminComponent,canActivate: [authGuard]},{path:'connect', title:"Connecter", component:ConnectComponent,canActivate: [decGuard]},{path:"employe/addemploye", title:"Ajouter employés", component:AddEmployeeComponent,canActivate: [projectGuard]}
    ,{path:"employe/detailsemp/:id", title:"détails d'un employé",component:DetailsempComponent,canActivate: [projectGuard]},{path:"project", title:"Liste des projets",component:ProjectComponent,canActivate: [authGuard]},{path:"project/addproject", title:"Ajouter projets", component:AddProjectComponent,canActivate: [authGuard]},
    {path:"project/updateproject/:id", title:"Modifier les projets", component:UpdateprojectComponent,canActivate: [authGuard]},{path:"project/detailsproject/:id", title:"details des projets", component:DetailsprojectComponent,canActivate: [authGuard]}
    ,{path:"historic", title:"Liste d'historique", component:HistoricComponent,canActivate: [projectGuard]},
    {path:"forbidden", title:"forbidden", component:ForbiddenComponent},{path:'mdp',title:"mot de passe",component:MdpComponent },{path:'project/detailsproject/kan/:id',title:"kanban",component:KanbanBoardComponentComponent },{path:'project/detailsproject/kan/:idp/task/:id',title:"task",component:TaskDetailComponent },{path:'project/detailsproject/kan/addtask/:id',title:"addtask",component:AddtaskComponent },{path:'project/detailsproject/kan/updatetask/:id',title:"addtask",component:UpdatetaskComponent },
    {path:"renitialiser/:email", title:"Reinitialiser le mot de passe", component:RenitialiserComponent},{path:'**',component:IntrouvableComponent }
];
