import { Component,OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeService } from '../services/employe.service';
import { ProjectService } from '../services/project.service';
import { CommentService } from '../services/comment.service';
@Component({
  selector: 'app-dashboardadmin',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './dashboardadmin.component.html',
  styleUrl: './dashboardadmin.component.scss'
})
export class DashboardadminComponent {
  k!:number;v!:number;pr!:number;pec!:number;pa!:number;c!:number;
constructor(public authServ:AuthService,public emps:EmployeService,public proserv:ProjectService,public com:CommentService){ 

}
ngOnInit(): void {
 

  console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
  // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
  this.emps.fetchUsers()
  this.com.fetchcom(0)
  this.com.tabcom$.subscribe((users) => {
    this.c = users.filter(f =>f.auteur==(localStorage.getItem('user')!)).length;
  });
  // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
  this.emps.tabEmp$.subscribe((users) => {
    this.k = users.length;
  });
  this.proserv.fetchpro();

  // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
  this.proserv.tabpro$.subscribe((users) => {
    let bo = users;
    
    if(!this.authServ.testerAdmin()){
      
      bo=bo.filter(f =>
        f.auteurp==this.authServ.userCourant|| f.membres.includes(this.authServ.userCourant)) 
      }
      this.v=bo.length
      let tpr=bo.filter(f =>
        f.etat=="Réalisé");this.pr=tpr.length;
        let tpec=bo.filter(f =>
          f.etat=="En cours");this.pec=tpec.length;
          let tpa=bo.filter(f =>
            f.etat=="Annulé");this.pa=tpa.length;
  });
  
}
}
