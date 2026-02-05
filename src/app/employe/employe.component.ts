import { Component,OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { employe } from '../model/employe.model';
import { CommonModule } from '@angular/common';
import { EmployeService } from '../services/employe.service';
import { RouterLink } from '@angular/router';
import { historic } from '../model/historic.model';
import { HistoricService } from '../services/historic.service';
import { ChangeDetectorRef } from '@angular/core';
import { CommentService } from '../services/comment.service';
import { ProjectService } from '../services/project.service';
@Component({
  selector: 'app-employe',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './employe.component.html',
  styleUrl: './employe.component.scss'
})
export class EmployeComponent implements OnInit {
  
  his=new historic()
  tab_emp: employe[] = [];
  allEmp: employe[] = [];
  allall: employe[] = [];
  v!:number
  isAsc: boolean = false;
  page: number = 1; // Page courante
  pageSize: number = 7; // Nombre d'éléments par page
  totalPages: number = 0; 
  constructor(public comm:CommentService,public proj:ProjectService, private cdr: ChangeDetectorRef,public empserv: EmployeService,private auth:AuthService,private hisserv:HistoricService) {this.afficherMessage();this.ngOnInit()}
  afficherMessage() {
    // Si le message est défini, le montre pendant 5 secondes
    setTimeout(() => {
      this.empserv.message1 = ''; 
      this.empserv.message2 = '';  // Vide le message après 5 secondes
    }, 5000);  // 5000ms = 5 secondes
  }
  
  
  ngOnInit(): void {
    
    // Appelle fetchUsers() dans le service pour récupérer les utilisateurs dès le début
    this.empserv.fetchUsers();

    // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
    this.empserv.tabEmp$.subscribe((users) => {
      this.tab_emp = users;
      this.allEmp = users;
      this.allall = users;
      this.totalPages = Math.ceil(this.allEmp.length / this.pageSize); // Calcul du nombre total de pages
      this.updateTabEmp();
      this.tab_emp.sort((a, b) => new Date(b.datecre).getTime() - new Date(a.datecre).getTime());
      this.allEmp.sort((a, b) => new Date(b.datecre).getTime() - new Date(a.datecre).getTime()); 
      this.allall.sort((a, b) => new Date(b.datecre).getTime() - new Date(a.datecre).getTime()); 
    });
    for(let i=0;i<this.allall.length;i++){
      
      this.empserv.ajjacti(this.allall[i].identi)
    }
    this.empserv.getano()
  }

  updateTabEmp(): void {
    const startIndex = (this.page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    
    this.tab_emp = this.allEmp.slice(startIndex, endIndex);
  }
 
  changePage(pageNumber: number): void {
    if (pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.page = pageNumber;
      this.updateTabEmp();
     
    }}
  suppemp(f:employe){
    this.comm.fetchcom(0)
    this.comm.tabcom$.subscribe((users) => {
        this.v=  users.filter(g =>g.auteur==f.nom+" "+f.prenom).length;
    });
    this.proj.fetchpro();

  // S'abonne à l'Observable pour récupérer les utilisateurs au fur et à mesure qu'ils sont chargés
  this.proj.tabpro$.subscribe((users) => {
    this.v += users.filter(g =>g.membres.includes(f.nom+" "+f.prenom)||g.auteurp==f.nom+" "+f.prenom).length;});

  if(this.v!=0){this.empserv.message1="Lemployé est déja dans un projet!"}
else{
    let rep=confirm("etes vous sur de vouloir supprimer cet employé ?");
    if (rep){
      this.his.emp=this.auth.userCourant
      this.his.dateh=new Date();
      this.his.typeh="Suppresion d'un employé"
      this.his.descr=this.auth.userCourant+" a supprimé l'employé "+f.identi
    this.hisserv.addhis(this.his)
      this.empserv.message1="Employé supprimé avec succès!"
    this.empserv.delemp(f.id);
    console.log("suppression avec succes:"+f.nom);}}
    this.afficherMessage()
    // Recalculer le nombre de pages
    

    // Mettre à jour les éléments à afficher sur la page
    

    
  
    }
    getTypeAnomalie(id_employe: string): string {
      // Trouver l'anomalie correspondant à cet employé
      const anomaly = this.empserv.anomalies.find(anom => anom.employe_id == id_employe);
      return anomaly ? anomaly.type_anomalie : 'Aucune anomalie'; // Retourner le type d'anomalie ou 'Aucune anomalie'
    }
  
  trier()
  {
    this.isAsc = !this.isAsc;
    if(this.isAsc==true)
    this.tab_emp.sort((a, b) => a.nom.localeCompare(b.nom));
  else{this.tab_emp.sort((a, b) => new Date(b.datecre).getTime() - new Date(a.datecre).getTime());}
  }
  chercher(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    console.log('Recherche:', searchTerm);
  
    if (searchTerm === '') {
      this.ngOnInit();
    } else {
      this.allEmp=this.allall
      this.tab_emp = this.allEmp.filter(f =>
        f.nom.toLowerCase().includes(searchTerm) ||
        f.prenom.toLowerCase().includes(searchTerm) ||
        f.fonction.toLowerCase().includes(searchTerm) ||
        f.identi.toString().includes(searchTerm)
      );
      this.allEmp = this.allEmp.filter(f =>
        f.nom.toLowerCase().includes(searchTerm) ||
        f.prenom.toLowerCase().includes(searchTerm) ||
        f.fonction.toLowerCase().includes(searchTerm) ||
        f.identi.toString().includes(searchTerm)
      );
     
      
    }
  
    console.log('Filtrage terminé, tab_emp:', this.tab_emp);
  
    // Recalcul du nombre de pages
    this.totalPages = Math.ceil(this.tab_emp.length / this.pageSize);
    if (this.page > this.totalPages) {
      this.page = 1;
    }
  
    this.updateTabEmp();
    
  }
}  