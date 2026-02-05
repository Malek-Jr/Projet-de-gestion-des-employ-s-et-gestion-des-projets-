import { Component,OnInit } from '@angular/core';
import { ProjectService } from '../services/project.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProjectComponent } from '../project/project.component';
import { AuthService } from '../services/auth.service';
import { project } from '../model/project.model';
import { employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { TunisiaService } from '../services/tunisia.service';
@Component({
  selector: 'app-add-project',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.scss'
})
export class AddProjectComponent  {
  isDateValid: boolean = true;
  his=new historic()
  filteredMembers: any[]=[]
  searchTerm: string = '';
  newpro=new project();
  tab_emp!:employe[]
  selectedMembres: string[] = [];

constructor(public tt :TunisiaService,private proserv : ProjectService,private rout:Router,private auth:AuthService,public emp:EmployeService,private hisserv:HistoricService ) {this.newpro.descr='' }
ngOnInit(): void {
  // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
  this.emp.fetchUsers();

  // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
  this.emp.tabEmp$.subscribe((users) => {
    this.tab_emp = users;
    this.tab_emp.sort((a, b) => a.nom.localeCompare(b.nom));
    this.filteredMembers = this.tab_emp;
    
  });
}
filterMembers() {
  this.filteredMembers = this.tab_emp.filter((m) =>
    (m.nom + ' ' + m.prenom).toLowerCase().includes(this.searchTerm.toLowerCase())&&(m.nom + ' ' + m.prenom)!=localStorage.getItem('user')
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
  this.newpro.datecrep=this.tt.getDateTunisie()
  this.newpro.auteurp=this.auth.userCourant
  this.newpro.etat="En cours"
  this.his.emp=this.auth.userCourant
  this.his.dateh=new Date();
  this.his.typeh="Ajout d'un projet"
  this.his.descr=this.auth.userCourant+" a ajouté un projet "+this.newpro.nomp
this.hisserv.addhis(this.his)
  this.newpro.membres=localStorage.getItem('user')||""
  if(this.selectedMembres.length!=0){
  for(let i=0;i<this.selectedMembres.length-1;i++){
    z+=this.selectedMembres[i]+',';
  }
  z+=this.selectedMembres[this.selectedMembres.length-1]
  this.newpro.membres+=','
  this.newpro.membres+=z}
console.log(this.newpro.membres)
  this.proserv.addpro(this.newpro);
  this.proserv.message="projet ajouté avec succès!"
 this.rout.navigate(['project']);



}
validateDates(): void {
  if (this.newpro.dated && this.newpro.datef) {
    const startDate = new Date(this.newpro.dated);
    const endDate = new Date(this.newpro.datef);
    this.isDateValid = endDate >= startDate;
  } else {
    this.isDateValid = true; // Pas de validation si une des deux dates est vide
  }
}}



