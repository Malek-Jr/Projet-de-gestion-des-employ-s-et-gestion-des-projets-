import { Component ,OnInit} from '@angular/core';
import { ProjectService } from '../services/project.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { KanbanBoardComponentComponent } from '../kanban-board-component/kanban-board-component.component';
import { AuthService } from '../services/auth.service';
import { project } from '../model/project.model';
import { employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { TunisiaService } from '../services/tunisia.service';
import { Task } from '../model/task.model';
import { TaskServiceService } from '../services/task-service.service';
@Component({
  selector: 'app-addtask',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './addtask.component.html',
  styleUrl: './addtask.component.scss'
})
export class AddtaskComponent implements OnInit {
  tab:any[]=[]
proc=new project()
 isDateValid: boolean = true;
  his=new historic()
  filteredMembers: any[]=[]
  searchTerm: string = '';
  newtask=new Task();
  tab_emp!:employe[]
  selectedMembres: string[] = [];
idd!:number
constructor(public actRoute:ActivatedRoute  ,private proserv2 : ProjectService,public tt :TunisiaService,private proserv : TaskServiceService,private rout:Router,private auth:AuthService,public emp:EmployeService,private hisserv:HistoricService ) {this.newtask.descriptionn=''
  this.newtask.priority="Basse" ;this.newtask.statuss="A faire"
 }
ngOnInit(): void {
  const id = +this.actRoute.snapshot.params['id'];
  this.idd=+this.actRoute.snapshot.params['id'];
  this.proc= this.proserv2.pro;

  console.log("laalalalalalal",this.proc)
  // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
  this.emp.fetchUsers();

  // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
  this.emp.tabEmp$.subscribe((users) => {
    this.tab_emp = users;
    this.tab_emp.sort((a, b) => a.nom.localeCompare(b.nom));
    this.filteredMembers = this.tab_emp;
    
  });
  if(!this.proc)this.ngOnInit();
  this.tab=this.proc.membres.split(',');
  
}
filterMembers() {
  this.filteredMembers = this.tab.filter((m) =>
    m.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

// Gérer la sélection des membres
onCheckboxChange(event: any, member: string) {
  if (event.target.checked) {
    // Ajouter le membre sélectionné
    if (!this.selectedMembres.includes(member)) {
      this.selectedMembres.push(member);
    }
  } else {
    // Retirer le membre désélectionné
    this.removeMember(member);
  }
  this.selectedMembres.sort((a, b) => a.localeCompare(b));
}
removeMember(member: string) {
  this.selectedMembres = this.selectedMembres.filter((m) => m !== member);
}
ajouterpro() {
  let z:string='';
  this.newtask.datecre=this.tt.getDateTunisie()
  this.newtask.auteur=this.auth.userCourant
  
  this.newtask.idp=this.proc.idp;
  this.his.emp=this.auth.userCourant
  this.his.dateh=new Date();
  this.his.typeh="Ajout d'une tache"
  this.his.descr=this.auth.userCourant+" a ajouté la tache "+this.newtask.title+" dans "+this.proc.nomp;
this.hisserv.addhis(this.his)
  
  if(this.selectedMembres.length!=0){
  for(let i=0;i<this.selectedMembres.length-1;i++){
    z+=this.selectedMembres[i]+',';
  }
  z+=this.selectedMembres[this.selectedMembres.length-1]
 
  this.newtask.membres=z}
console.log(this.newtask.membres)
  this.proserv.addtask(this.newtask);
  this.proserv.message="tache ajouté avec succès!"
 this.rout.navigate(['project/detailsproject/kan/'+this.idd]);



}
validateDates(): void {
  if (this.newtask.deadline) {
    const startDate = new Date();
    const endDate = new Date(this.newtask.deadline);
    this.isDateValid = endDate >= startDate;
  } else {
    this.isDateValid = true; // Pas de validation si une des deux dates est vide
  }
}}




