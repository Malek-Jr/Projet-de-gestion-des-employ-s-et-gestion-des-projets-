import { Component } from '@angular/core';
import { employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeComponent } from '../employe/employe.component';
import { AuthService } from '../services/auth.service';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { TunisiaService } from '../services/tunisia.service';
@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.scss'
})
export class AddEmployeeComponent {
  newemp=new employe();
  his=new historic()



constructor(public ttt:TunisiaService,public empServ : EmployeService,private rout:Router,private auth:AuthService,private hisserv:HistoricService ) {  }
afficherMessage() {
  // Si le message est défini, le montre pendant 5 secondes
  setTimeout(() => {
    this.empServ.message2 = '';  // Vide le message après 5 secondes
  }, 5000);  // 5000ms = 5 secondes
}
isCINValid(): boolean {
  return /^\d{8}$/.test(this.newemp.identi);  // Vérifie si la chaîne contient exactement 8 chiffres
}


ajouteremp() {
  this.newemp.datecre=this.ttt.getDateTunisie()
  
  this.his.dateh=new Date();
  this.his.emp=this.auth.userCourant
  this.his.typeh="Ajout d'un employé"
  this.his.descr=this.auth.userCourant+" a ajouté un employé "+this.newemp.identi
this.hisserv.addhis(this.his)
  this.newemp.auteur=this.auth.userCourant;
  console.log(this.empServ.viewemp(this.newemp.identi))
if(this.empServ.viewemp(this.newemp.identi)==0){
  this.empServ.addemp(this.newemp);
  this.empServ.message1="Employé ajouté avec succès!"
 this.rout.navigate(['employe']);
}else{
  this.empServ.message2="Employé existant!";
  this.afficherMessage()
  

}


}}

